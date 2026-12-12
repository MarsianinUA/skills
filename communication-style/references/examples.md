# Before and after

The pairs come from the owner's edits and from reviews of texts written for them. Inside each pair, facts and numbers change only where the pair's rule says so.

## Russian

1. A number stands next to its subject, and a total nobody asked for is cut.
   - Было: «Bitquery и DeBank стоят около $303 в месяц: $99 и около $204.»
   - Стало: «Bitquery стоит $99 в месяц, DeBank около $204.»
2. Each sentence holds one fact and names the actor and the party.
   - Было: «Цену Arkham назовёт его предложение, тарифы начинаются от $100 в месяц.»
   - Стало: «Цену Arkham Woof узнает из его предложения. Тарифы начинаются от $100 в месяц.»
3. Three reasons become a list.
   - Было: «...рассмотрели и не выбрали. Причины: это своя индексация, а бриф её исключает; работа сверх 7 недель; нет рынка Institutional USDC.»
   - Стало: «...рассмотрели и не выбрали, потому что:» and three items: «это своя индексация, а бриф её исключает», «работа не входит в 7 недель», «в нём нет рынка Institutional USDC».
4. A table intro drops the «Строка:» formula.
   - Было: «Поэтому каждый вид данных берём у своего источника. Строка: вид данных и откуда он приходит.»
   - Стало: «Поэтому каждый вид данных Woof берёт у своего источника:», then the table «Данные | Источник | Проверка».
5. Each column holds one fact. Cells have no colons, and the count over an internal list is cut.
   - Было: «DeBank не проверен: пробного доступа пока нет | 11 из 55 пунктов, если проверка не пройдёт: запасного источника нет»
   - Стало: «DeBank не проверен, пробного доступа пока нет | Если проверка не пройдёт, запасного источника нет»
6. A term is explained at its first use.
   - Было: «API протокола не документирован для сторонних и без SLA»
   - Стало: «У API протокола нет SLA (гарантии доступности) и документации для сторонних команд»
7. The lead-in reads with each item.
   - Было: «Четыре решения задают закупку и график, у каждого свой срок.» and the item «Оплатить первый месяц Bitquery, $99, для проверки подписки. Срок: 24 декабря 2026, конец пробного доступа.»
   - Стало: «Четыре решения задают закупку и график. Нужно:» and the item «до 24 декабря, конца пробного доступа, оплатить первый месяц Bitquery, $99, чтобы проверить подписку.»
8. Officialese becomes a verb.
   - Было: «Сборщик является единственным компонентом, осуществляющим сбор данных»
   - Стало: «Только сборщик собирает данные»
9. An adjective becomes a mechanism.
   - Было: «Надёжная доставка алертов», «Гибкая настройка порогов»
   - Стало: «после сбоя бот читает алерты дальше с `last_id`», «admin меняет порог через `update_alert_rule`, без выпуска новой версии»
10. A dash becomes a full condition.
    - Было: «Сохранили до поста, получили пропуск» (with a dash in place of the comma)
    - Стало: «Если бот сохранит `last_id` до поста, при сбое он пропустит алерт»
11. «Только» covers the right part.
    - Было: «В обоих режимах не выполнен только пункт о других протоколах кредитования (4.2)»
    - Стало: «Пункт о других протоколах кредитования не выполнен ни в одном режиме (4.2).»
12. A vague state verb becomes the actor and the mechanism.
    - Было: «Она ждёт бота 7 дней.»
    - Стало: «Бот получает её через `fetch_new_alerts`, пока она моложе 7 дней.»
13. A sentence implied an option that does not exist.
    - Было: «Без публичного адреса бот узнаёт о новых алертах только опросом сервера по таймеру.»
    - Стало: «Без публичного адреса бот не узнаёт о новых алертах. Опрос сервера по таймеру не предусмотрен.»
14. A candor marker is cut.
    - Было: «Честно скажем, у базового уровня есть риск.»
    - Стало: «У базового уровня есть риск. Любой участник чата или чужой текст в данных может заставить LLM действовать от имени admin.»
15. A justification becomes the rule it implies.
    - Было: «Push быстрее опроса.»
    - Стало: «Где провайдер даёт push, Woof берёт push.»
16. A trade-off becomes what the reader should do.
    - Было: «Если `last_id` сохранён после поста, при сбое пост повторится; если до поста, алерт пропадёт.»
    - Стало: «Сохраняйте `last_id` после поста. Тогда при сбое возможен дубль, но не пропуск.»
17. Two sentences repeat one fact in other words.
    - Было: «К 18 декабря Woof готовит тестовую версию. Она только для проверки. Отдавать её в работу нельзя.»
    - Стало: «К 18 декабря будет тестовая версия, отдавать её в работу нельзя.»
18. Shortening keeps the qualifier.
    - Было: «О каждом изменении»
    - Стало: «О каждом применённом изменении»
19. A demo preview opens with what will exist and where.
    - Было: «Пользователь пишет вопрос боту»
    - Стало: «Для демо в Slack будет отдельный канал с тестовым ботом»

## English

1. A plan keeps only what was chosen.
   - Before: "We gave up provider B because of its price; data comes from A."
   - After: "Data comes from A."
2. A feeling becomes a mechanism.
   - Before: "the database stays close at hand", "types that follow your schema"
   - After: "`.toSQL()` returns the exact string sent to the database", "a column rename fails the build"
3. The passive names its actor.
   - Before: "queries are validated", "the file is parsed by the loader"
   - After: "the compiler validates queries", "the loader parses the file"
4. An opening phrase with a colon is cut.
   - Before: "If you're coming from traditional automation: instead of registering event handlers, you describe conditions."
   - After: "Instead of registering event handlers, you describe conditions."
