// Lets a case file in the temp directory use a project as if it lay inside it, without a build:
//   PROJECT=<package folder> node --conditions=<source condition of the project> --import <this file> compare.mjs <case.mjs>
// 1. Packages and '#...' imports that Node cannot find from the importing file resolve from the project.
// 2. ESM TypeScript sources run with enums, decorators and parameter properties, which Node alone refuses.
import { readFileSync } from 'node:fs';
import { createRequire, registerHooks } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const inside = pathToFileURL(join(process.env.PROJECT, 'package.json')).href;
const ts = createRequire(inside)('typescript');
const compilerOptions = {
  module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ES2023,
  experimentalDecorators: true,
  emitDecoratorMetadata: true,
  inlineSourceMap: true,
};

registerHooks({
  resolve(specifier, context, next) {
    try {
      return next(specifier, context);
    } catch (error) {
      if (/^(\.|\/|node:|file:|data:)/.test(specifier)) throw error;
      return next(specifier, { ...context, parentURL: inside });
    }
  },
  load(url, context, next) {
    if (!url.startsWith('file:') || !/\.m?ts$/.test(url) || url.includes('/node_modules/')) return next(url, context);
    const fileName = fileURLToPath(url);
    const { outputText } = ts.transpileModule(readFileSync(fileName, 'utf8'), { fileName, compilerOptions });
    return { format: 'module', source: outputText, shortCircuit: true };
  },
});
