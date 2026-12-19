// Compares ways to do one thing: node [flags] compare.mjs <case.mjs> [--seconds=60]
// The limit covers all sizes and variants together. Node flags also reach the child processes.
// Runs started at the same time would spoil each other, so they take turns.
//
// A case file exports:
//   sizes      [20, 1000]                  usual and largest, one number each: derive other dimensions from it
//   makeInput  (size) => input             invented data in the real shape, the same for the same size
//   variants   { now: fn, other: fn }      fn(input) => finished plain data, sync or async; the first one is today's code;
//                                          take random ids and times out of the result, or nothing will be equal
// and, when needed:
//   checks     [() => input]               more inputs for the equality check: empty, missing, extreme
//   baselines  { 'empty process': fn }     timed, but not checked for equality
//   freshInput true                        each call gets a new input: a variant changes it or remembers it
//   hold       (input, result) => kept     what production still holds after the call; default: the result
//   live       1                           how many latest calls stay held at the same time
//   done       () => void                  closes what the case opened, such as a live process
import { deepStrictEqual } from 'node:assert';
import { spawnSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync, writeFileSync, writeSync } from 'node:fs';
import { cpus, tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { types } from 'node:util';
import { GCProfiler } from 'node:v8';

const ROUNDS = 5, MIN_ROUNDS = 3, CHILD_MS = 700, SAMPLES = 15, SAMPLE_MS = 10, WARMUP_MS = 400;
const DIFFERS = 0.05, SAME = 0.1, ANSWER_PIPE = 3;
const [caseFile, mode = '', name, ...numbers] = process.argv.slice(2);
const [childSize, childBudget] = numbers.map(Number);
const spec = await import(pathToFileURL(caseFile).href);
const loadMs = performance.now(); // since the process start: Node itself and the imports of the case
const { hold = (_input, result) => result, live = 1, baselines = {}, checks = [] } = spec;
const all = { ...spec.variants, ...baselines };
const today = Object.keys(all)[0];
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const median = (xs) => xs.toSorted((a, b) => a - b)[xs.length >> 1];

// In a child process: one variant, one size.

const heap = () => { const { heapUsed, external } = process.memoryUsage(); return heapUsed + external; }; // external: Buffers
const collect = () => { globalThis.gc(); globalThis.gc(); };
const cpuMs = (since) => { const { user, system } = process.cpuUsage(since); return (user + system) / 1000; };

/** Waits for what a variant left behind: promises, short timers, other threads. */
async function quiet(deadline) {
  for (let busy = true; busy && performance.now() < deadline;) {
    const since = process.cpuUsage();
    await sleep(2);
    busy = cpuMs(since) > 0.5;
  }
}

async function measure(fn, size) {
  const deadline = Math.max(childBudget * 0.8, performance.now() + 100);
  const warmEnd = Math.min(performance.now() + WARMUP_MS, (performance.now() + deadline) / 2);
  const shared = spec.freshInput ? undefined : spec.makeInput(size);
  let held = new Array(live); // results escape here: V8 cannot drop the work, and every variant keeps the same things
  const batch = async (calls) => {
    let ms = 0;
    for (let i = 0; i < calls; i++) {
      const input = shared ?? spec.makeInput(size);
      const start = performance.now();
      let result = fn(input);
      if (types.isPromise(result)) result = await result;
      ms += performance.now() - start;
      held[i % live] = hold(input, result);
    }
    return ms;
  };

  const firstMs = await batch(1);
  let calls = 1;
  do {
    const start = performance.now();
    const ms = await batch(calls);
    await quiet(deadline);
    const wanted = Math.min(SAMPLE_MS / ms, deadline / SAMPLES / (performance.now() - start));
    calls = Math.min(10_000, Math.max(1, Math.ceil(calls * wanted)));
  } while (performance.now() < warmEnd);
  collect();

  const gc = new GCProfiler(), since = process.cpuUsage(), times = [];
  gc.start();
  do times.push(await batch(calls)); while (times.length < SAMPLES && performance.now() < deadline);
  await quiet(deadline + 100);
  const total = calls * times.length;
  const gcMs = sum(gc.stop().statistics.map((one) => one.cost)) / 1000;
  const result = { 'ms per call': sum(times) / total, 'cpu ms': cpuMs(since) / total, 'gc ms': gcMs / total, 'first call ms': firstMs };
  held = undefined;
  await memory(fn, size); // the first time also counts what V8 keeps about the code
  return { ...result, ...await memory(fn, size) };
}

/** One call with its own input, which nobody else holds: a result that points into the input keeps it alive. */
async function memory(fn, size) {
  collect();
  const empty = heap();
  const used = ({ heapStatistics }) => heapStatistics.usedHeapSize + heapStatistics.externalMemory;
  const { held, created, peak } = await (async () => {
    const input = spec.makeInput(size);
    collect();
    const gc = new GCProfiler(), start = heap();
    gc.start();
    const kept = hold(input, await fn(input));
    const end = heap();
    const steps = gc.stop().statistics.map(({ beforeGC, afterGC }) => ({ before: used(beforeGC), after: used(afterGC) }));
    const rises = [...steps.map((one) => one.before), end].map((top, i) => top - (steps[i - 1]?.after ?? start));
    return { held: [kept], created: sum(rises), peak: Math.max(end, ...steps.map((one) => one.before)) - start };
  })();
  await sleep(2);
  collect();
  const kept = heap() - empty;
  held.pop(); // until here the result was alive
  return { 'created KB': created / 1024, 'peak KB': peak / 1024, 'kept KB': kept / 1024 };
}

async function verify(label, size) {
  for (const [index, make] of [...checks, () => spec.makeInput(size)].entries()) {
    const input = make();
    const result = await all[label](input);
    if (types.isProxy(result) || typeof result?.next === 'function') throw new Error('it returns unfinished work, a Proxy or an iterator');
    deepStrictEqual(result, await all[today](make()), `another result than today's code on input ${index}`);
    if (!spec.freshInput) deepStrictEqual(input, make(), 'it changes its input, or makeInput is not repeatable: set freshInput = true');
  }
  return { loadMs };
}

// In the parent: turns, limits and the table.

function child(timeout, ...args) {
  if (timeout < 50) return { error: 'no time left' };
  const argv = [...process.execArgv, '--expose-gc', fileURLToPath(import.meta.url), caseFile, ...args];
  const { output, error } = spawnSync(process.execPath, argv, {
    encoding: 'utf8', stdio: ['ignore', 'ignore', 'pipe', 'pipe'], timeout: Math.ceil(timeout), killSignal: 'SIGKILL', maxBuffer: Infinity,
  });
  if (output?.[ANSWER_PIPE]) return JSON.parse(output[ANSWER_PIPE]); // an own pipe, so the case may print
  return { error: error?.code === 'ETIMEDOUT' ? `ran out of time after ${Math.round(timeout)} ms` : output?.[2].trim().slice(-800) || String(error) };
}

function compare(size, end) {
  const left = () => end - performance.now();
  const leaveOut = (label, error) => console.log(`\nsize ${size}: "${label}" left out: ${error}`);
  let load = 0;
  const labels = Object.keys(all).filter((label) => {
    if (label in baselines) return true;
    const answer = child(left() / 2, '--verify', label, size);
    if (answer.error) leaveOut(label, answer.error);
    load = Math.max(load, answer.loadMs ?? 0);
    return !answer.error;
  });
  if (labels[0] !== today) return console.log('nothing to compare with: give more --seconds, a smaller size or a working case');

  const again = `${today} (again)`; // the same code twice shows the noise of this machine
  let rows = [today, again, ...labels.slice(1)];
  const rounds = Math.min(ROUNDS, Math.max(MIN_ROUNDS, Math.floor(left() / rows.length / Math.max(CHILD_MS, load * 2.2) - 0.5)));
  const childMs = left() / rows.length / (rounds + 0.5);
  if (childMs < load * 2) {
    const enough = Math.ceil((load * 2.5 * rows.length * (MIN_ROUNDS + 0.5) * spec.sizes.length) / 1000) + 5;
    return console.log(`\nsize ${size}: not measured, loading the case takes ${Math.round(load)} ms in each process: give about --seconds=${enough}, or fewer variants`);
  }
  const runs = Object.fromEntries(rows.map((label) => [label, []]));
  for (let round = 0; round < rounds && left() > 50; round++) {
    for (const label of round % 2 ? rows.toReversed() : rows) {
      const answer = child(Math.min(left(), childMs * 3), '--measure', label === again ? today : label, size, childMs);
      if (!answer.error) runs[label].push(answer);
      else if (left() > 50) {
        leaveOut(label, answer.error);
        if (label === today || label === again) return;
        rows = rows.filter((row) => row !== label);
      }
    }
  }
  const full = Math.min(...rows.map((label) => runs[label].length));
  console.log(`\nsize ${size}, ${full} processes per row`);
  if (full < MIN_ROUNDS) return console.log('not enough for a verdict: give more --seconds, fewer variants or fewer sizes');

  /** Against today's code of the same round. A difference must lie outside of what the same code shows. */
  const ratios = (label, key) => runs[label].slice(0, full).map((run, round) => {
    const reference = label === again ? runs[today][round][key] : (runs[today][round][key] + runs[again][round][key]) / 2;
    return run[key] / reference;
  });
  const verdict = (label, key) => {
    const own = ratios(label, key), noise = label === again ? [1] : [1, ...ratios(again, key)];
    const [low, middle, high] = [Math.min(...own), median(own), Math.max(...own)].map((x) => Number(x.toPrecision(x < 1 ? 2 : 3)));
    if ((low > Math.max(...noise) && middle > 1 + DIFFERS) || (high < Math.min(...noise) && middle < 1 - DIFFERS)) return `x${middle} (${low}..${high})`;
    return low > 1 - SAME && high < 1 + SAME ? 'same' : `unclear (${low}..${high})`;
  };
  console.table(Object.fromEntries(rows.map((label) => {
    const columns = Object.keys(runs[label][0]).map((key) => [key, Number(median(runs[label].map((run) => run[key])).toPrecision(3))]);
    return [label, { ...Object.fromEntries(columns), ...(label !== today && { time: verdict(label, 'ms per call'), cpu: spec.freshInput ? 'counts the input too' : verdict(label, 'cpu ms') }) }];
  })));
  if (verdict(again, 'ms per call') !== 'same') console.log('NOISY: the same code differs from itself. Trust only differences far above that, or run again');
}

/** Runs in the order of arrival. A ticket of a dead process does not count. */
function takeTurn() {
  const queue = join(tmpdir(), 'data-cost-compare'), ticket = `${Date.now()}-${process.pid}`;
  const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
  const alive = (one) => { try { return process.kill(Number(one.split('-')[1]), 0); } catch { return false; } };
  mkdirSync(queue, { recursive: true });
  writeFileSync(join(queue, ticket), '');
  process.on('exit', () => rmSync(join(queue, ticket), { force: true }));
  pause(100);
  for (let told = false; ; told = true, pause(300)) {
    const tickets = readdirSync(queue).sort();
    for (const one of tickets) if (!alive(one)) rmSync(join(queue, one), { force: true });
    const before = tickets.filter((one) => one < ticket && alive(one)).length;
    if (before === 0) return;
    if (!told) console.log(`waiting for ${before} other measurement(s)`);
  }
}

if (mode === '--measure' || mode === '--verify') {
  const answer = await (mode === '--verify' ? verify(name, childSize) : measure(all[name], childSize)).catch((error) => ({ error: error.message.slice(0, 300) }));
  writeSync(ANSWER_PIPE, JSON.stringify(answer));
  await spec.done?.();
} else {
  const seconds = mode ? Number(mode.match(/^--seconds=(\d+)$/)?.[1]) : 60;
  if (!seconds) throw new Error(`unknown option ${mode}`);
  takeTurn();
  const started = performance.now();
  console.log(`Node ${process.version}, ${cpus()[0].model}, time limit ${seconds} s`);
  spec.sizes.forEach((size, i) => compare(size, started + (seconds * 1000 * (i + 1)) / spec.sizes.length));
  console.log(`\ntook ${((performance.now() - started) / 1000).toFixed(0)} s`);
}
process.exit(); // a case that forgot to close something must not hang the run
