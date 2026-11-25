const QUESTIONS_BANK = {
    
    easy: [
        {
            id: 'e1',
            type: 'radio',
            text: 'Яке ключове слово використовується для оголошення константи в JavaScript?',
            options: ['const', 'let', 'var', 'static'],
            correct: 'const',
            points: 1
        },
        {
            id: 'e2',
            type: 'radio',
            text: 'Який метод DOM повертає елемент за його унікальним атрибутом id?',
            options: ['document.getElementById()', 'document.getElementsByClassName()', 'document.getElementsByTagName()', 'document.querySelectorAll()'],
            correct: 'document.getElementById()',
            points: 1
        },
        {
            id: 'e3',
            type: 'radio',
            text: 'Що таке DOM у веб-розробці?',
            options: [
                'Об’єктна модель документа у вигляді дерева вузлів',
                'Мова стилів для оформлення сторінок',
                'Серверна база даних браузера',
                'Протокол передачі даних'
            ],
            correct: 'Об’єктна модель документа у вигляді дерева вузлів',
            points: 1
        },
        {
            id: 'e4',
            type: 'checkbox',
            text: 'Оберіть примітивні типи даних у JavaScript:',
            options: ['string', 'number', 'boolean', 'Array'],
            correct: ['string', 'number', 'boolean'],
            points: 2
        },
        {
            id: 'e5',
            type: 'checkbox',
            text: 'Які події належать до подій миші?',
            options: ['click', 'mouseover', 'keydown', 'dblclick'],
            correct: ['click', 'mouseover', 'dblclick'],
            points: 2
        },
        {
            id: 'e6',
            type: 'select',
            text: 'Яка властивість змінює лише текстовий вміст елемента (без розбору HTML-тегів)?',
            options: ['textContent', 'innerHTML', 'outerHTML', 'value'],
            correct: 'textContent',
            points: 1
        },
        {
            id: 'e7',
            type: 'select',
            text: 'Який HTML5-атрибут робить поле форми обов’язковим для заповнення?',
            options: ['required', 'readonly', 'placeholder', 'pattern'],
            correct: 'required',
            points: 1
        },
        {
            id: 'e8',
            type: 'blank',
            text: 'Заповніть пропуск, щоб додати клас "active" до елемента:',
            codeTemplate: 'element.classList.___("active");',
            correct: 'add',
            points: 1
        },
        {
            id: 'e9',
            type: 'blank',
            text: 'Заповніть пропуск, щоб створити новий елемент <div> у DOM:',
            codeTemplate: 'const box = document.___("div");',
            correct: 'createElement',
            points: 1
        },
        {
            id: 'e10',
            type: 'debug',
            text: 'Виправте помилку в коді оголошення змінної, значення якої змінюється:',
            buggyCode: 'const count = 0; count = 5;',
            correct: 'let count = 0; count = 5;',
            points: 2
        },
        {
            id: 'e11',
            type: 'debug',
            text: 'Виправте помилку в назві методу для пошуку елемента за id:',
            buggyCode: 'const el = document.getElementByID("header");',
            correct: 'const el = document.getElementById("header");',
            points: 2
        },
        {
            id: 'e12',
            type: 'code',
            text: 'Напишіть рядок коду JS, який оголошує об’єкт user з властивістю name.',
            expectedKeywords: ['user', 'name', '{', '}'],
            points: 2
        },
        {
            id: 'e13',
            type: 'code',
            text: 'Напишіть рядок коду JS, який вибирає перший елемент з класом .btn за допомогою querySelector.',
            expectedKeywords: ['document.querySelector', '.btn'],
            points: 2
        },
        {
            id: 'e14',
            type: 'dnd',
            text: 'Встановіть відповідність між методами classList та їхньою дією:',
            pairs: {
                'classList.add()': 'Додає клас до елемента',
                'classList.remove()': 'Видаляє клас з елемента',
                'classList.toggle()': 'Перемикає наявність класу'
            },
            points: 3
        },
        {
            id: 'e15',
            type: 'dnd',
            text: 'Встановіть відповідність між типом елемента форми та властивістю для отримання значення:',
            pairs: {
                'input type="text"': 'input.value',
                'input type="checkbox"': 'checkbox.checked',
                'select': 'select.selectedIndex'
            },
            points: 3
        }
    ],

    medium: [
        {
            id: 'm1',
            type: 'radio',
            text: 'Який метод скасовує стандартну дію браузера (наприклад, перезавантаження сторінки при submit форми)?',
            options: ['event.preventDefault()', 'event.stopPropagation()', 'event.cancel()', 'return true'],
            correct: 'event.preventDefault()',
            points: 1
        },
        {
            id: 'm2',
            type: 'radio',
            text: 'Що повертає метод document.querySelectorAll()?',
            options: ['Статичний NodeList', 'Живу HTMLCollection', 'Звичайний масив Array', 'Один DOM-елемент'],
            correct: 'Статичний NodeList',
            points: 1
        },
        {
            id: 'm3',
            type: 'radio',
            text: 'Який метод масиву створює новий масив, застосовуючи функцію до кожного елемента?',
            options: ['map()', 'forEach()', 'find()', 'push()'],
            correct: 'map()',
            points: 1
        },
        {
            id: 'm4',
            type: 'checkbox',
            text: 'Які методи використовуються для роботи з localStorage?',
            options: ['setItem()', 'getItem()', 'removeItem()', 'saveObject()'],
            correct: ['setItem()', 'getItem()', 'removeItem()'],
            points: 2
        },
        {
            id: 'm5',
            type: 'checkbox',
            text: 'Які властивості використовуються для навігації по елементах DOM (ігноруючи текстові вузли)?',
            options: ['parentElement', 'children', 'nextElementSibling', 'childNodes'],
            correct: ['parentElement', 'children', 'nextElementSibling'],
            points: 2
        },
        {
            id: 'm6',
            type: 'select',
            text: 'Як правильно зберегти JavaScript-об’єкт у localStorage?',
            options: ['Через JSON.stringify()', 'Через JSON.parse()', 'Напряму без перетворення', 'Через Object.keys()'],
            correct: 'Через JSON.stringify()',
            points: 1
        },
        {
            id: 'm7',
            type: 'select',
            text: 'Яка подія обов’язково потребує event.preventDefault(), щоб дозволити скидання елемента (drop)?',
            options: ['dragover', 'dragstart', 'dragleave', 'dragend'],
            correct: 'dragover',
            points: 1
        },
        {
            id: 'm8',
            type: 'blank',
            text: 'Заповніть пропуск для деструктуризації властивості age з об’єкта person:',
            codeTemplate: 'const { name, ___ } = person;',
            correct: 'age',
            points: 1
        },
        {
            id: 'm9',
            type: 'blank',
            text: 'Заповніть пропуск, щоб додати обробник події click на кнопку:',
            codeTemplate: 'btn.___("click", handleClick);',
            correct: 'addEventListener',
            points: 1
        },
        {
            id: 'm10',
            type: 'debug',
            text: 'Виправте помилку у зверненні до CSS-властивості background-color через JS:',
            buggyCode: 'box.style.background-color = "blue";',
            correct: 'box.style.backgroundColor = "blue";',
            points: 2
        },
        {
            id: 'm11',
            type: 'debug',
            text: 'Виправте помилку в отриманні даних з localStorage (потрібно перетворити рядок назад в об’єкт):',
            buggyCode: 'const data = JSON.stringify(localStorage.getItem("results"));',
            correct: 'const data = JSON.parse(localStorage.getItem("results"));',
            points: 2
        },
        {
            id: 'm12',
            type: 'code',
            text: 'Напишіть стрілкову функцію sum, яка приймає параметри a та b і повертає їх суму.',
            expectedKeywords: ['sum', '=>', 'a', 'b', '+'],
            points: 2
        },
        {
            id: 'm13',
            type: 'code',
            text: 'Напишіть обробник події submit для змінної form, який скасовує стандартну відправку.',
            expectedKeywords: ['form.addEventListener', 'submit', 'preventDefault()'],
            points: 2
        },
        {
            id: 'm14',
            type: 'dnd',
            text: 'Встановіть відповідність між методами Object та результатом їх роботи:',
            pairs: {
                'Object.keys(obj)': 'Повертає масив ключів об’єкта',
                'Object.values(obj)': 'Повертає масив значень об’єкта',
                'Object.entries(obj)': 'Повертає масив пар [ключ, значення]'
            },
            points: 3
        },
        {
            id: 'm15',
            type: 'dnd',
            text: 'Встановіть відповідність між подіями Drag & Drop та моментом їх спрацювання:',
            pairs: {
                'dragstart': 'Початок перетягування елемента',
                'dragover': 'Елемент знаходиться над зоною скидання',
                'drop': 'Елемент скинуто у цільову зону'
            },
            points: 3
        }
    ],

    hard: [
        {
            id: 'h1',
            type: 'radio',
            text: 'У чому полягає принцип делегування подій (Event Delegation)?',
            options: [
                'Призначення одного обробника на батьківський елемент для обробки подій дочірніх елементів',
                'Заборона спливання подій на всіх елементах сторінки',
                'Виконання подій лише після повного завантаження зображень',
                'Передача події з одного браузера в інший'
            ],
            correct: 'Призначення одного обробника на батьківський елемент для обробки подій дочірніх елементів',
            points: 1
        },
        {
            id: 'h2',
            type: 'radio',
            text: 'Яка різниця між event.target та event.currentTarget?',
            options: [
                'target — елемент, де сталася подія; currentTarget — елемент, на якому висить обробник',
                'target — батьківський елемент; currentTarget — завжди document',
                'Між ними немає жодної різниці',
                'currentTarget працює тільки для форм'
            ],
            correct: 'target — елемент, де сталася подія; currentTarget — елемент, на якому висить обробник',
            points: 1
        },
        {
            id: 'h3',
            type: 'radio',
            text: 'Як викликається статичний метод класу в ES6+?',
            options: [
                'Безпосередньо на самому класі (ClassName.method())',
                'Тільки через екземпляр класу (new ClassName().method())',
                'Тільки всередині constructor()',
                'Через ключове слово super'
            ],
            correct: 'Безпосередньо на самому класі (ClassName.method())',
            points: 1
        },
        {
            id: 'h4',
            type: 'checkbox',
            text: 'Які властивості є частиною Constraint Validation API (input.validity)?',
            options: ['valueMissing', 'typeMismatch', 'patternMismatch', 'isFormValid'],
            correct: ['valueMissing', 'typeMismatch', 'patternMismatch'],
            points: 2
        },
        {
            id: 'h5',
            type: 'checkbox',
            text: 'Які твердження правильні щодо наслідування класів (extends) у JS?',
            options: [
                'super() викликає конструктор батьківського класу',
                'Дочірній клас може перевизначати методи батьківського',
                'super() потрібно викликати до використання this у конструкторі нащадка',
                'Клас може одночасно наслідувати три інші класи через кому'
            ],
            correct: [
                'super() викликає конструктор батьківського класу',
                'Дочірній клас може перевизначати методи батьківського',
                'super() потрібно викликати до використання this у конструкторі нащадка'
            ],
            points: 2
        },
        {
            id: 'h6',
            type: 'select',
            text: 'Який метод зупиняє спливання події (Event Bubbling) вгору по DOM-дереву?',
            options: ['event.stopPropagation()', 'event.preventDefault()', 'event.stopBubbling()', 'event.break()'],
            correct: 'event.stopPropagation()',
            points: 1
        },
        {
            id: 'h7',
            type: 'select',
            text: 'Який об’єкт використовується у Drag & Drop API для передачі даних між dragstart і drop?',
            options: ['e.dataTransfer', 'e.dragData', 'localStorage', 'FormData'],
            correct: 'e.dataTransfer',
            points: 1
        },
        {
            id: 'h8',
            type: 'blank',
            text: 'Заповніть пропуск, щоб клас Student наслідував клас Person:',
            codeTemplate: 'class Student ___ Person { }',
            correct: 'extends',
            points: 1
        },
        {
            id: 'h9',
            type: 'blank',
            text: 'Заповніть пропуск, щоб перетворити FormData у звичайний JS-об’єкт:',
            codeTemplate: 'const data = Object.___(new FormData(form));',
            correct: 'fromEntries',
            points: 1
        },
        {
            id: 'h10',
            type: 'debug',
            text: 'Виправте помилку в конструкторі дочірнього класу (порушено порядок виклику super):',
            buggyCode: 'constructor(name, group) { this.group = group; super(name); }',
            correct: 'constructor(name, group) { super(name); this.group = group; }',
            points: 2
        },
        {
            id: 'h11',
            type: 'debug',
            text: 'Виправте помилку в методі reduce для підрахунку суми чисел масиву arr:',
            buggyCode: 'const total = arr.reduce((acc, num) => acc + num);',
            correct: 'const total = arr.reduce((acc, num) => acc + num, 0);',
            points: 2
        },
        {
            id: 'h12',
            type: 'code',
            text: 'Напишіть метод filter для масиву nums, який залишить лише парні числа.',
            expectedKeywords: ['nums.filter', '% 2 === 0'],
            points: 2
        },
        {
            id: 'h13',
            type: 'code',
            text: 'Напишіть оголошення класу Car з конструктором, який приймає model і записує у this.model.',
            expectedKeywords: ['class Car', 'constructor', 'this.model'],
            points: 2
        },
        {
            id: 'h14',
            type: 'dnd',
            text: 'Встановіть відповідність між методами масивів та їх призначенням:',
            pairs: {
                'filter()': 'Повертає новий масив елементів, що пройшли перевірку',
                'reduce()': 'Зводить масив до одного підсумкового значення',
                'find()': 'Повертає перший елемент, що відповідає умові'
            },
            points: 3
        },
        {
            id: 'h15',
            type: 'dnd',
            text: 'Встановіть відповідність між методами валідації форми та їх дією:',
            pairs: {
                'input.checkValidity()': 'Повертає true або false для поля',
                'input.setCustomValidity()': 'Встановлює власне повідомлення про помилку',
                'input.validity.valid': 'Булева властивість загальної валідності поля'
            },
            points: 3
        }
    ]
};