const QUESTIONS_BANK = {
    easy: [
        {
            id: 'e1',
            type: 'radio',
            text: 'Що таке функція зворотного виклику (callback) у JavaScript?',
            options: [
                'Функція, передана як аргумент іншій функції для виклику пізніше',
                'Функція, яка завжди повертає число',
                'Цикл для перебору масивів',
                'Вбудований об’єкт для роботи з DOM'
            ],
            correct: 'Функція, передана як аргумент іншій функції для виклику пізніше',
            points: 1
        },
        {
            id: 'e2',
            type: 'radio',
            text: 'Яка функція виконує код одноразово через задану кількість мілісекунд?',
            options: ['setTimeout()', 'setInterval()', 'clearTimeout()', 'Promise.all()'],
            correct: 'setTimeout()',
            points: 1
        },
        {
            id: 'e3',
            type: 'radio',
            text: 'Скільки станів має об’єкт Promise у JavaScript?',
            options: ['3 (pending, fulfilled, rejected)', '2 (true, false)', '4 (init, run, done, stop)', '1 (active)'],
            correct: '3 (pending, fulfilled, rejected)',
            points: 1
        },
        {
            id: 'e4',
            type: 'checkbox',
            text: 'Оберіть можливі стани Promise:',
            options: ['pending', 'fulfilled', 'rejected', 'paused'],
            correct: ['pending', 'fulfilled', 'rejected'],
            points: 2
        },
        {
            id: 'e5',
            type: 'checkbox',
            text: 'Які функції належать до таймерів у JavaScript?',
            options: ['setTimeout', 'setInterval', 'clearInterval', 'addEventListener'],
            correct: ['setTimeout', 'setInterval', 'clearInterval'],
            points: 2
        },
        {
            id: 'e6',
            type: 'select',
            text: 'Який метод Promise використовується для обробки успішного результату?',
            options: ['.then()', '.catch()', '.finally()', '.reject()'],
            correct: '.then()',
            points: 1
        },
        {
            id: 'e7',
            type: 'select',
            text: 'Який метод Promise використовується для перехоплення помилки?',
            options: ['.catch()', '.then()', '.resolve()', '.map()'],
            correct: '.catch()',
            points: 1
        },
        {
            id: 'e8',
            type: 'blank',
            text: 'Заповніть пропуск, щоб створити новий проміс:',
            codeTemplate: 'const p = new ___((resolve, reject) => { resolve("OK"); });',
            correct: 'Promise',
            points: 1
        },
        {
            id: 'e9',
            type: 'blank',
            text: 'Заповніть пропуск, щоб зупинити інтервал, створений через setInterval:',
            codeTemplate: '___(timerId);',
            correct: 'clearInterval',
            points: 1
        },
        {
            id: 'e10',
            type: 'debug',
            text: 'Виправте помилку в назві функції таймера (затримка 1 секунда):',
            buggyCode: 'setTimeOut(() => console.log("Hi"), 1000);',
            correct: 'setTimeout(() => console.log("Hi"), 1000);',
            points: 2
        },
        {
            id: 'e11',
            type: 'debug',
            text: 'Виправте помилку у виклику методу обробки успішного промісу:',
            buggyCode: 'promise.than(res => console.log(res));',
            correct: 'promise.then(res => console.log(res));',
            points: 2
        },
        {
            id: 'e12',
            type: 'code',
            text: 'Напишіть виклик setTimeout, який виводить "Done" у консоль через 1000 мс.',
            expectedKeywords: ['setTimeout', 'console.log', '1000'],
            points: 2
        },
        {
            id: 'e13',
            type: 'code',
            text: 'Напишіть створення промісу, який одразу виконується успішно через Promise.resolve("OK").',
            expectedKeywords: ['Promise.resolve', 'OK'],
            points: 2
        },
        {
            id: 'e14',
            type: 'dnd',
            text: 'Встановіть відповідність між станами Promise та їх значенням:',
            pairs: {
                'pending': 'Очікування результату',
                'fulfilled': 'Успішно виконано',
                'rejected': 'Виконано з помилкою'
            },
            points: 3
        },
        {
            id: 'e15',
            type: 'dnd',
            text: 'Встановіть відповідність між методами Promise та їх призначенням:',
            pairs: {
                '.then()': 'Обробляє успішний результат',
                '.catch()': 'Обробляє помилку (відхилення)',
                '.finally()': 'Виконується завжди після завершення'
            },
            points: 3
        }
    ],

    medium: [
        {
            id: 'm1',
            type: 'radio',
            text: 'Що таке "Callback Hell" (пекло колбеків)?',
            options: [
                'Глибока вкладеність callback-функцій, яка ускладнює читання та підтримку коду',
                'Помилка синтаксису при оголошенні стрілкової функції',
                'Нескінченний цикл while(true)',
                'Стан, коли проміс не має методу catch'
            ],
            correct: 'Глибока вкладеність callback-функцій, яка ускладнює читання та підтримку коду',
            points: 1
        },
        {
            id: 'm2',
            type: 'radio',
            text: 'Що повертає метод .then() у Promise?',
            options: ['Новий об’єкт Promise', 'Завжди undefined', 'Масив результатів', 'Рядок тексту'],
            correct: 'Новий об’єкт Promise',
            points: 1
        },
        {
            id: 'm3',
            type: 'radio',
            text: 'Яке ключове слово перед оголошенням функції змушує її завжди повертати Promise?',
            options: ['async', 'await', 'defer', 'sync'],
            correct: 'async',
            points: 1
        },
        {
            id: 'm4',
            type: 'checkbox',
            text: 'Які методи є статичними методами класу Promise?',
            options: ['Promise.all()', 'Promise.race()', 'Promise.resolve()', 'Promise.then()'],
            correct: ['Promise.all()', 'Promise.race()', 'Promise.resolve()'],
            points: 2
        },
        {
            id: 'm5',
            type: 'checkbox',
            text: 'Які твердження правильні щодо ключового слова await?',
            options: [
                'Використовується всередині async-функцій',
                'Призупиняє виконання async-функції до завершення Promise',
                'Повертає результат виконаного Promise',
                'Блокує весь потік браузера назавжди'
            ],
            correct: [
                'Використовується всередині async-функцій',
                'Призупиняє виконання async-функції до завершення Promise',
                'Повертає результат виконаного Promise'
            ],
            points: 2
        },
        {
            id: 'm6',
            type: 'select',
            text: 'Який метод чекає виконання ВСІХ промісів і відхиляється, якщо хоча б один впав з помилкою?',
            options: ['Promise.all()', 'Promise.race()', 'Promise.any()', 'Promise.allSettled()'],
            correct: 'Promise.all()',
            points: 1
        },
        {
            id: 'm7',
            type: 'select',
            text: 'Який метод повертає результат першого завершеного промісу (успішного чи з помилкою)?',
            options: ['Promise.race()', 'Promise.all()', 'Promise.allSettled()', 'Promise.resolve()'],
            correct: 'Promise.race()',
            points: 1
        },
        {
            id: 'm8',
            type: 'blank',
            text: 'Заповніть пропуск, щоб дочекатися результату промісу в async-функції:',
            codeTemplate: 'const data = ___ fetchData();',
            correct: 'await',
            points: 1
        },
        {
            id: 'm9',
            type: 'blank',
            text: 'Заповніть пропуск, щоб перехопити помилку в async/await:',
            codeTemplate: 'try { await load(); } ___ (err) { console.error(err); }',
            correct: 'catch',
            points: 1
        },
        {
            id: 'm10',
            type: 'debug',
            text: 'Виправте помилку: пропущено ключове слово для використання await:',
            buggyCode: 'function getData() { const res = await fetch("/api"); }',
            correct: 'async function getData() { const res = await fetch("/api"); }',
            points: 2
        },
        {
            id: 'm11',
            type: 'debug',
            text: 'Виправте помилку: функція-виконавець промісу не викликає resolve:',
            buggyCode: 'const p = new Promise((resolve) => { return 42; });',
            correct: 'const p = new Promise((resolve) => { resolve(42); });',
            points: 2
        },
        {
            id: 'm12',
            type: 'code',
            text: 'Напишіть async-функцію load, яка чекає виконання промісу fetchUser() через await.',
            expectedKeywords: ['async', 'load', 'await', 'fetchUser()'],
            points: 2
        },
        {
            id: 'm13',
            type: 'code',
            text: 'Напишіть ланцюжок для промісу p із методами .then() та .catch().',
            expectedKeywords: ['p.then', '.catch'],
            points: 2
        },
        {
            id: 'm14',
            type: 'dnd',
            text: 'Встановіть відповідність між статичними методами Promise та їх поведінкою:',
            pairs: {
                'Promise.all()': 'Чекає всі проміси, падає при першій помилці',
                'Promise.race()': 'Повертає результат найшвидшого промісу',
                'Promise.allSettled()': 'Чекає всі проміси та повертає статус кожного'
            },
            points: 3
        },
        {
            id: 'm15',
            type: 'dnd',
            text: 'Встановіть відповідність між конструкціями та їх роллю в асинхронному коді:',
            pairs: {
                'async': 'Оголошує асинхронну функцію',
                'await': 'Очікує завершення промісу',
                'try...catch': 'Перехоплює помилки в async/await'
            },
            points: 3
        }
    ],

    hard: [
        {
            id: 'h1',
            type: 'radio',
            text: 'Що виконається першим у Event Loop: колбек із Promise.then() (microtask) чи setTimeout(..., 0) (macrotask)?',
            options: [
                'Promise.then() (черга мікрозадач має вищий пріоритет)',
                'setTimeout(..., 0) (макрозадачі завжди перші)',
                'Вони виконуються одночасно у двох потоках',
                'Порядок визначається випадково'
            ],
            correct: 'Promise.then() (черга мікрозадач має вищий пріоритет)',
            points: 1
        },
        {
            id: 'h2',
            type: 'radio',
            text: 'Що повертає Promise.any(), якщо всі передані проміси були відхилені?',
            options: ['Відхилений проміс з помилкою AggregateError', 'Порожній масив []', 'null', 'undefined'],
            correct: 'Відхилений проміс з помилкою AggregateError',
            points: 1
        },
        {
            id: 'h3',
            type: 'radio',
            text: 'Чи може Promise змінити свій стан після того, як він перейшов у fulfilled?',
            options: [
                'Ні, стан Promise змінюється лише один раз і є незмінним',
                'Так, якщо викликати reject() пізніше',
                'Так, за допомогою методу .reset()',
                'Так, всередині .finally()'
            ],
            correct: 'Ні, стан Promise змінюється лише один раз і є незмінним',
            points: 1
        },
        {
            id: 'h4',
            type: 'checkbox',
            text: 'Що належить до черги мікрозадач (Microtask Queue) в Event Loop?',
            options: ['Promise.then / catch / finally', 'queueMicrotask()', 'setTimeout()', 'setInterval()'],
            correct: ['Promise.then / catch / finally', 'queueMicrotask()'],
            points: 2
        },
        {
            id: 'h5',
            type: 'checkbox',
            text: 'Які властивості має об’єкт результату для кожного елемента в Promise.allSettled()?',
            options: ['status', 'value (для fulfilled)', 'reason (для rejected)', 'errorCode'],
            correct: ['status', 'value (для fulfilled)', 'reason (для rejected)'],
            points: 2
        },
        {
            id: 'h6',
            type: 'select',
            text: 'Який метод чекає перший УСПІШНИЙ проміс, ігноруючи відхилені (поки не впадуть усі)?',
            options: ['Promise.any()', 'Promise.race()', 'Promise.all()', 'Promise.allSettled()'],
            correct: 'Promise.any()',
            points: 1
        },
        {
            id: 'h7',
            type: 'select',
            text: 'Який компонент середовища JS відповідає за перенесення задач із черг у Call Stack, коли стек порожній?',
            options: ['Event Loop', 'Garbage Collector', 'DOM Parser', 'CSSOM'],
            correct: 'Event Loop',
            points: 1
        },
        {
            id: 'h8',
            type: 'blank',
            text: 'Заповніть пропуск, щоб створити одразу відхилений проміс із помилкою:',
            codeTemplate: 'const failed = Promise.___(new Error("Fail"));',
            correct: 'reject',
            points: 1
        },
        {
            id: 'h9',
            type: 'blank',
            text: 'Заповніть пропуск, щоб додати функцію безпосередньо в чергу мікрозадач:',
            codeTemplate: '___(() => console.log("microtask"));',
            correct: 'queueMicrotask',
            points: 1
        },
        {
            id: 'h10',
            type: 'debug',
            text: 'Виправте помилку в ланцюжку промісів (забули повернути значення для наступного then):',
            buggyCode: 'Promise.resolve(2).then(x => { x * 2; }).then(console.log);',
            correct: 'Promise.resolve(2).then(x => { return x * 2; }).then(console.log);',
            points: 2
        },
        {
            id: 'h11',
            type: 'debug',
            text: 'Виправте помилку: Promise.all очікує масив промісів, а не окремі аргументи:',
            buggyCode: 'Promise.all(p1, p2);',
            correct: 'Promise.all([p1, p2]);',
            points: 2
        },
        {
            id: 'h12',
            type: 'code',
            text: 'Напишіть функцію delay(ms), яка повертає Promise і викликає resolve через ms мілісекунд.',
            expectedKeywords: ['new Promise', 'setTimeout', 'resolve', 'ms'],
            points: 2
        },
        {
            id: 'h13',
            type: 'code',
            text: 'Напишіть паралельне очікування двох промісів p1 та p2 за допомогою Promise.all та await.',
            expectedKeywords: ['await', 'Promise.all', '[p1, p2]'],
            points: 2
        },
        {
            id: 'h14',
            type: 'dnd',
            text: 'Встановіть відповідність між елементами Event Loop та їх призначенням:',
            pairs: {
                'Call Stack': 'Стек викликів синхронного коду',
                'Microtask Queue': 'Черга для Promise.then() та queueMicrotask()',
                'Macrotask Queue': 'Черга для setTimeout() та подій UI'
            },
            points: 3
        },
        {
            id: 'h15',
            type: 'dnd',
            text: 'Встановіть відповідність між викликом та порядком виконання (1 — перший, 3 — останній):',
            pairs: {
                'console.log(1)': '1 — виконується синхронно одразу',
                'Promise.resolve().then(() => log(2))': '2 — мікрозадача після синхронного коду',
                'setTimeout(() => log(3), 0)': '3 — макрозадача після мікрозадач'
            },
            points: 3
        }
    ]
};