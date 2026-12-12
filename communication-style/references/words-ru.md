# Russian word list: fixed phrases and tells

The fixed phrases and the scope words come first. From § Filler on, each row is `tell → replacement`. A tell is a word or a construction that marks careless or machine-made text.

Marks open each row:
- `S`, strong: one occurrence is enough reason to fix it.
- `W`, weak: fix it only next to a second tell in the same paragraph.
- `g`: the tells are exact phrases, so a search finds them. A row without `g` is a pattern found by reading.

Fix a match only where it has the row's meaning and meets the row's condition. "Delete" means drop the words and keep the sentence.

The steps for running the list are in references/process.md § Cleanup pass. The rules in § Grammar and typography have no marks and apply everywhere.

## Fixed phrases and templates

The rule files refer to these phrases by their English labels. Angle brackets mark what you fill in.

### Chat

- The acknowledgement is «Окей».
- The plain-restatement marker is «Просто:».
- The confirm-and-correct opener is «Да, верно. Уточню <N> вещи.»
- The no-reason reply is «Чёткого обоснования в документах нет».
- The take and not-take heads are «Берём» and «Не берём / Откладываем».
- The check-explainer labels are «Зачем / Как работает / Уйдёт ли».
- The edit-reply opener is «Поправил:».
- The dialog recommended mark is «(Рекомендуем)».
- The question-dialog template is «<задача>, решение N из M: <тема>. Просто: … Что выбираем?».
- The option-change labels are «Как было / Как будет / Что остаётся как было / Цена».
- The go-ahead question is «→ Делаем?».
- The skeleton question labels are «Суть / Вопрос / Рекомендация».
- The gap template is «Ситуация. Вопрос? Рекомендую: X.»

### Any text

- The inference marker is «мой вывод».
- The example marker is «например».
- The recommended mark is «(рекомендуется)», as in «1. Dune (рекомендуется).».
- The out-of-scope list is titled «не входит».
- The parts table head is «Часть | Кто | Что делает».
- The diagram caption is «Схема N. Название.»
- The solution line is «Решение: …».

### Documents and messages

- The deadline-and-result heading is «Срок и результат».
- The bottom-line heading is «Итог».
- The summary heading is «Суть».
- The deviation template is «Бриф: … / У нас: … / Почему: …».
- The reader's-choice line is «выбор за <сторона>».
- The decision table head is «Рекомендуем | Альтернатива | Чем хуже».
- The duty template is «<сторона> делает X. Иначе Y».
- The duties lead-in is «Что требуется от <сторона>:».
- The reasons lead-in is «X по <N> причинам:».
- The binding line is «Правила в тексте и таблицах обязательны. Примеры показывают один из способов.»
- The field table head is «Поле | Тип | Что несёт».
- The value table head is «Значение | Что значит».
- The example label is «Пример».
- The block intro line is «Так выглядит …:».
- The placeholder line is «Замените:».
- The limits table head is «Что | Лимит | Сверх лимита».
- The unchecked status is «не проверено».
- The review-reply head is «Раздел N, тема».
- The review-reply condition is «Если <сторона> хочет иначе, сначала поправьте бриф».
- The research summary heads are «Ответы на <N> вопроса:» and «Почему он нам не подходит, <N> причины:».
- The ask word is «Прошу».
- The send-back heading is «Что прислать мне:».
- The access-ask lead-in is «Нужна X:».
- The daily status heads are «Вчера, <дата>» and «Сегодня, <дата>», as in «Вчера, 9 декабря».
- The prevailing-version line is «При расхождениях приоритет у английской версии».

### Briefs

- The owner's own brief form is «Что не так.» / «Чего я хочу.» / «Что известно.» with facts by file and line / «Что обсудить со мной до правок.». It ends with «Вопросы задавай по одному. Отвечай коротко, 1-2 абзаца.»

## Scope words

These words claim how much is covered or finished, such as «только», «всегда», «собрано», «готово».

## Filler

- `W g` то есть → delete, or split into two sentences
- `W g` при этом; также; а также в начале фразы → delete
- `W g` таким образом → delete, or the next concrete step
- `S g` в принципе; буквально → delete
- `S g` важно отметить, что; следует подчеркнуть; стоит отметить; необходимо учитывать → delete
- `W g` кроме того; в целом; в свою очередь → delete
- `S g` в этом разделе описано; как отмечено выше; ниже мы объясним; см. выше; то же → delete, or name the item in full
- `S g` а вот, в деловом тексте; значит после «если» → delete

## Officialese and corporate words

- `S g` является; представляет собой; выступает в качестве; служит → «это», or the verb
- `S g` осуществляет; производится; выполняется → the actor and the verb: «сборщик собирает»
- `S g` обеспечивает → the concrete verb: «проверяет», «забирает»
- `S g` позволяет → «X делает Y»
- `W g` реализует → the plain verb
- `S g` обладает; имеется; имеет место → «есть»
- `S g` в рамках → «в»
- `S g` в целях → «чтобы»
- `S g` посредством → «через»
- `W g` на основании → «по»
- `S g` в случае если → «если»
- `S g` в связи с тем что → «потому что»
- `S g` данный → «этот», or the name
- `W g` задействовать; применять → «использовать»
- `S g` способствует → «помогает»
- `S g` многочисленные → «много»
- `S g` на текущий момент → «сейчас»
- `S g` инициировать → «начать»

## AI vocabulary and puffery

Each row is a case of facts, not ratings (references/rules.md § Sentence). Replace a rating word not listed here with the fact too.

- `S g` комплексный, оптимальный, бесшовный, критически важный, всесторонний, целостный → the fact, number or mechanism
- `W g` ключевой, эффективный, надёжный, гибкий, масштабируемый → the fact, number or mechanism
- `S g` экосистема, ландшафт, синергия, широкий спектр, богатый функционал → the concrete word
- `S g` вектор развития, драйвер роста, контур безопасности, закрыть потребность, покрыть кейс → the concrete word
- `S g` знаковый шаг, играет ключевую роль, открывает новые возможности, задаёт новый стандарт, новая эра → what happens
- `S g` уникальное решение, передовая архитектура, мощный инструмент, интуитивно понятный, решение под ключ → a neutral description and a number
- `S g` работает прозрачно; данные всегда под рукой; удобная интеграция; полный контроль → the mechanism or a number
- `W g` значительно, существенно, максимально, крайне, оперативно, своевременно, полностью как усилитель → the number, or a stronger verb

## Hedges and disclaimers

- `S g` эксперты считают, по мнению специалистов, как показывает практика, общепризнано → the named source, or delete
- `S g` несмотря на ряд сложностей; существуют определённые риски, однако; не лишено недостатков → the risk and what is done about it
- `S g` может потенциально; в ряде случаев возможно; в той или иной степени; определённые ограничения → one modal where it is real, else a plain statement
- `W g` как правило; по возможности → one modal where it is real, else a plain statement
- `S g` на момент написания; насколько нам известно; точные данные пока ограничены → the check that settles it, or delete
- `S g` Сейчас подтверждение предварительное, как общая оговорка → the open item by name, or delete
- `S g` если что-то не так, исправим; честно скажем; мы думаем, что лучше; скажите, если…; поправьте нас → delete; state the position
- `S g` мы рекомендовали, рекомендуем, просим, пожалуйста, возьмите, желательно, если возможно, должен, обязан, в тексте с обязанностями → the duty and its consequence

## Chatbot phrases and sycophancy

- `S g` надеюсь, это поможет; если будут вопросы, обращайтесь; конечно!; давайте разберёмся → delete
- `S g` вы совершенно правы; как вы верно отметили; благодарим за отличную идею → the answer itself

## Constructions

- `S g` не просто X, а Y; не только…, но и…; больше чем → state Y. Keep the contrast when both sides state a fact or the reader believes X
- `S` от X до Y без общей шкалы → list the items
- `S g` больше не; заменяет старый; было N, стало M → the current state only
- `S g` a noun with a light verb: провести проверку; принять решение; осуществить верификацию → the verb: «проверить», «решить»
- `S` фиксируем по её итогам, однокоренной повтор → «после неё»
- `S g` не позже чем через минуту, когда изменение действует сразу → «сразу»
- `S g` расхождение доходит до N% → «занижает суммы, максимум на N%»
- `S` выполнены 54 из 55, о том, что ещё не построено → the things themselves, in the present or future tense
- `S g` немного, просто, при сравнении объёмов работы → delete; the amounts speak
- `S g` плюс, о доплате к цене → the price tied to its use
- `S g` потеря данных до 24 ч → «при аварии Woof может потерять данные за последние сутки»
- `S` «берём» and other subjectless verbs that mean «мы», in a text that names the parties → the party as the subject: «Woof берёт»

## Calques

Each row is an English expression translated word for word into Russian.

- `S g` на ежедневной основе → «каждый день»
- `S g` адресовать проблему → «решить проблему»
- `S g` в терминах X → «по X»
- `S g` делать смысл → «иметь смысл»
- `S g` ответы несут X → «в каждом ответе есть X»
- `S` X даёт 403 → «на X сервер отвечает 403»
- `S g` ждёт OAuth → «требует OAuth»
- `S g` контракт, о юридическом документе → «договор»
- `S g` сотрудники с ролью; пишет сущности; делает выпуск токенов → «пользователи с ролью»; «записывает»; «выпускает токены»
- `S` за 72 ч, в значении «в течение» → «в течение 72 ч»

## Words that mislead

- `S g` предложение, об изменении в ожидании → «запрос на изменение», «запрос в ожидании подтверждения»
- `S g` исход → «результат»
- `S g` называет, о боте или ключе → «указывает», «прикрепляет»
- `S g` не меняем, когда добавляется модуль → «не переделываем»
- `S g` человек, сотрудник, о пользователе → «пользователь»
- `S g` сырые логи → «записи блокчейна без расшифровки»
- `S g` production; бета-версия, для бизнес-читателя → «рабочая система»; «тестовая версия»
- `S g` деплой; бэкенд; транспорт, для бизнес-читателя → «выпуск новой версии»; «сервер бота»; «подключение»
- `S g` админка → «режим администратора»
- `S g` закрываем пункт → «выполняем»
- `S g` источник молчит → «не присылает данные дольше N мин»
- `S g` кредиты, о лимите провайдера → «квота»
- `S g` поставщик, о провайдере данных → «провайдер данных»
- `S g` команды, о тексте для LLM → «инструкции»
- `S g` п.п. → «процентный пункт»
- `S g` по умолчанию, о выборе читателя → the options with an inline mark: «1. X (рекомендуется).»
- `S g` мы, наш, заказчик, клиент, они, он, она, вы, ваш, о стороне, в тексте, который уходит из команды → the party's name

## Grammar and typography

- Quotes are «ёлочки» in prose, quoted English phrases included. A nested quote takes „…“. Straight quotes appear only in code and diagrams.
- «X это Y» is fine where it reads naturally. Where it reads like a missing dash, use a verb or «называем».
- Use at most two genitives in a row. Turn a longer chain, or one of verbal nouns, into a verb with its actor.
- A heading of the form «Тема: подтема» («Алерты: курсор») becomes a phrase: «Курсор алертов».
  - A colon that introduces what the section holds stays: «Выбраны: проблемы и решения».
- A comma follows «например».
- Numbers take a decimal comma (8,5) and a space between thousands (1 200). Thresholds stay as in the source ($5M). Token amounts are written in words (8,5 млн USDC).
- Mark an approximate number with «около», the same word throughout.
- Grammatical number and case agree with the context, inside lists too.
- One name keeps one casing; check the official one.
- Items continuing a lead-in start lowercase and end with «;», the last with «.».
- In the owner's dictated words, drop the dictation noise: «короче», «типа», «XHEAD», repeats.
