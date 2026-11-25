class Question {
    constructor({ id, type, text, points = 1 }) {
        this.id = id;
        this.type = type;
        this.text = text;
        this.points = points;
    }

    render(container) {
        container.innerHTML = `<div class="question-title">${this.text}</div>`;
    }

    checkAnswer() {
        return false;
    }
}

class RadioQuestion extends Question {
    constructor(data) {
        super(data);
        this.options = Quiz.shuffleArray([...data.options]);
        this.correct = data.correct;
    }

    render(container) {
        super.render(container);
        const optionsHtml = this.options.map(opt => `
            <label class="option-label">
                <input type="radio" name="q-radio" value="${opt}">
                <span>${opt}</span>
            </label>
        `).join('');
        container.innerHTML += `<div class="options-group">${optionsHtml}</div>`;
    }

    checkAnswer(container) {
        const selected = container.querySelector('input[name="q-radio"]:checked');
        return selected ? selected.value === this.correct : false;
    }
}

class CheckboxQuestion extends Question {
    constructor(data) {
        super(data);
        this.options = Quiz.shuffleArray([...data.options]);
        this.correct = data.correct;
    }

    render(container) {
        super.render(container);
        const optionsHtml = this.options.map(opt => `
            <label class="option-label">
                <input type="checkbox" name="q-checkbox" value="${opt}">
                <span>${opt}</span>
            </label>
        `).join('');
        container.innerHTML += `<div class="options-group">${optionsHtml}</div>`;
    }

    checkAnswer(container) {
        const checkedValues = Array.from(container.querySelectorAll('input[name="q-checkbox"]:checked'))
            .map(el => el.value)
            .sort();
        const expectedValues = [...this.correct].sort();
        return JSON.stringify(checkedValues) === JSON.stringify(expectedValues);
    }
}

class SelectQuestion extends Question {
    constructor(data) {
        super(data);
        this.options = Quiz.shuffleArray([...data.options]);
        this.correct = data.correct;
    }

    render(container) {
        super.render(container);
        const optionsHtml = this.options.map(opt => `<option value="${opt}">${opt}</option>`).join('');
        container.innerHTML += `
            <select id="q-select">
                <option value="">-- Оберіть правильний варіант --</option>
                ${optionsHtml}
            </select>
        `;
    }

    checkAnswer(container) {
        const select = container.querySelector('#q-select');
        return select ? select.value === this.correct : false;
    }
}

class CodeQuestion extends Question {
    constructor(data) {
        super(data);
        this.expectedKeywords = data.expectedKeywords;
    }

    render(container) {
        super.render(container);
        container.innerHTML += `
            <textarea id="q-code" class="code-input" placeholder="Введіть ваш код тут..."></textarea>
            <small id="code-status" style="color: #666;">Статус: очікування введення...</small>
        `;

        const textarea = container.querySelector('#q-code');
        const statusEl = container.querySelector('#code-status');
        textarea.addEventListener('input', () => {
            const val = textarea.value.trim();
            if (val.length === 0) {
                statusEl.textContent = 'Статус: поле порожнє';
                statusEl.style.color = '#e74c3c';
            } else {
                statusEl.textContent = `Статус: введено символів — ${val.length}`;
                statusEl.style.color = '#2ecc71';
            }
        });
    }

    checkAnswer(container) {
        const userCode = container.querySelector('#q-code').value.replace(/\s+/g, ' ').trim();
        return this.expectedKeywords.every(keyword => userCode.includes(keyword));
    }
}

class FillBlankQuestion extends Question {
    constructor(data) {
        super(data);
        this.codeTemplate = data.codeTemplate;
        this.correct = data.correct;
    }

    render(container) {
        super.render(container);
        container.innerHTML += `
            <div class="code-block">${this.codeTemplate}</div>
            <input type="text" id="q-blank" placeholder="Введіть пропущене слово або вираз">
        `;
    }

    checkAnswer(container) {
        const val = container.querySelector('#q-blank').value.trim();
        return val === this.correct;
    }
}

class DebugQuestion extends Question {
    constructor(data) {
        super(data);
        this.buggyCode = data.buggyCode;
        this.correct = data.correct;
    }

    render(container) {
        super.render(container);
        container.innerHTML += `
            <div class="code-block">${this.buggyCode}</div>
            <label for="q-debug">Введіть виправлений код:</label>
            <textarea id="q-debug" class="code-input">${this.buggyCode}</textarea>
        `;
    }

    checkAnswer(container) {
        const userVal = container.querySelector('#q-debug').value.replace(/\s+/g, ' ').trim();
        const expectedVal = this.correct.replace(/\s+/g, ' ').trim();
        return userVal === expectedVal;
    }
}

class DragDropQuestion extends Question {
    constructor(data) {
        super(data);
        this.pairs = data.pairs;
    }

    render(container) {
        super.render(container);
        const terms = Object.keys(this.pairs);
        const definitions = Quiz.shuffleArray(Object.values(this.pairs));

        const dragItemsHtml = definitions.map((def, idx) => `
            <div class="drag-item" draggable="true" id="drag-${idx}" data-val="${def}">${def}</div>
        `).join('');

        const dropZonesHtml = terms.map(term => `
            <div class="drop-wrapper">
                <strong>${term}</strong>
                <div class="drop-zone" data-term="${term}">Перетягніть відповідь сюди</div>
            </div>
        `).join('');

        container.innerHTML += `
            <div class="dnd-container">
                <div class="dnd-column" id="drag-source">${dragItemsHtml}</div>
                <div class="dnd-column">${dropZonesHtml}</div>
            </div>
        `;

        this.initDragAndDrop(container);
    }

    initDragAndDrop(container) {
        const items = container.querySelectorAll('.drag-item');
        const zones = container.querySelectorAll('.drop-zone');

        items.forEach(item => {
            item.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', e.target.id);
            });
        });

        zones.forEach(zone => {
            zone.addEventListener('dragover', (e) => {
                e.preventDefault(); // Дозволяємо скидання елемента
                zone.classList.add('drag-over');
            });

            zone.addEventListener('dragleave', () => {
                zone.classList.remove('drag-over');
            });

            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.classList.remove('drag-over');
                const draggedId = e.dataTransfer.getData('text/plain');
                const draggedEl = document.getElementById(draggedId);
                if (draggedEl) {
                    zone.innerHTML = '';
                    zone.appendChild(draggedEl);
                }
            });
        });
    }

    checkAnswer(container) {
        const zones = Array.from(container.querySelectorAll('.drop-zone'));
        return zones.every(zone => {
            const term = zone.dataset.term;
            const droppedItem = zone.querySelector('.drag-item');
            return droppedItem && droppedItem.dataset.val === this.pairs[term];
        });
    }
}

class Quiz {
    constructor(user, difficulty, bankQuestions) {
        this.user = user;
        this.difficulty = difficulty;
        const randomTen = Quiz.shuffleArray([...bankQuestions]).slice(0, 10);
        this.questions = randomTen.map(qData => Quiz.createQuestionInstance(qData));
        this.currentIndex = 0;
        this.score = 0;
    }

    static shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    static createQuestionInstance(qData) {
        switch (qData.type) {
            case 'radio': return new RadioQuestion(qData);
            case 'checkbox': return new CheckboxQuestion(qData);
            case 'select': return new SelectQuestion(qData);
            case 'code': return new CodeQuestion(qData);
            case 'blank': return new FillBlankQuestion(qData);
            case 'debug': return new DebugQuestion(qData);
            case 'dnd': return new DragDropQuestion(qData);
            default: return new Question(qData);
        }
    }

    getCurrentQuestion() {
        return this.questions[this.currentIndex];
    }

    submitAnswer(container) {
        const current = this.getCurrentQuestion();
        if (current.checkAnswer(container)) {
            this.score += current.points;
        }
        this.currentIndex++;
        return this.currentIndex < this.questions.length;
    }

    getMaxScore() {
        return this.questions.reduce((total, q) => total + q.points, 0);
    }
}

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const loginForm = document.getElementById('login-form');
const questionContainer = document.getElementById('question-container');
const progressText = document.getElementById('progress-text');
const currentScoreEl = document.getElementById('current-score');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

let activeQuiz = null;

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = loginForm.elements.username;
    const groupInput = loginForm.elements.usergroup;
    const difficulty = loginForm.elements.difficulty.value;

    const nameError = document.getElementById('name-error');
    const groupError = document.getElementById('group-error');
    nameError.textContent = '';
    groupError.textContent = '';

    let isValid = true;

    if (!nameInput.checkValidity()) {
        nameError.textContent = nameInput.validity.valueMissing
            ? "Поле імені є обов'язковим."
            : "Ім'я повинно містити щонайменше 3 символи.";
        isValid = false;
    }

    if (!groupInput.checkValidity()) {
        groupError.textContent = groupInput.validity.valueMissing
            ? "Поле групи є обов'язковим."
            : "Введіть групу у форматі: дві літери, дефіс, дві цифри (напр. ТР-52).";
        isValid = false;
    }

    if (!isValid) return;

    const user = {
        name: nameInput.value.trim(),
        group: groupInput.value.trim().toUpperCase()
    };

    activeQuiz = new Quiz(user, difficulty, QUESTIONS_BANK[difficulty]);

    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    renderCurrentQuestion();
});

questionContainer.addEventListener('change', (e) => {
    if (e.target.matches('input[type="radio"]')) {
        const labels = questionContainer.querySelectorAll('.option-label');
        labels.forEach(lbl => lbl.style.borderColor = '#ccc');
        e.target.closest('.option-label').style.borderColor = '#3498db';
    }
});

function renderCurrentQuestion() {
    const q = activeQuiz.getCurrentQuestion();
    progressText.textContent = `Питання ${activeQuiz.currentIndex + 1} з ${activeQuiz.questions.length}`;
    currentScoreEl.textContent = `Бали: ${activeQuiz.score}`;
    q.render(questionContainer);
}

nextBtn.addEventListener('click', () => {
    const hasNext = activeQuiz.submitAnswer(questionContainer);
    if (hasNext) {
        renderCurrentQuestion();
    } else {
        finishQuiz();
    }
});

function finishQuiz() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    const { name, group } = activeQuiz.user;
    const maxScore = activeQuiz.getMaxScore();
    const percent = Math.round((activeQuiz.score / maxScore) * 100);

    const levelNames = {
        easy: 'Початковий',
        medium: 'Середній',
        hard: 'Складний'
    };

    document.getElementById('result-summary').innerHTML = `
        <p>Студент: <strong>${name} (${group})</strong></p>
        <p>Рівень складності: <strong>${levelNames[activeQuiz.difficulty]}</strong></p>
        <p>Набрано балів: <strong>${activeQuiz.score} з ${maxScore} (${percent}%)</strong></p>
    `;

    saveResultToStorage({
        name,
        group,
        difficulty: levelNames[activeQuiz.difficulty],
        score: `${activeQuiz.score}/${maxScore} (${percent}%)`,
        date: new Date().toLocaleString('uk-UA')
    });

    renderHistory();
}

function saveResultToStorage(record) {
    const history = JSON.parse(localStorage.getItem('js_quiz_history')) || [];
    history.unshift(record); // Додаємо нову спробу на початок
    localStorage.setItem('js_quiz_history', JSON.stringify(history.slice(0, 10)));
}

function renderHistory() {
    const history = JSON.parse(localStorage.getItem('js_quiz_history')) || [];
    const container = document.getElementById('history-container');

    if (history.length === 0) {
        container.innerHTML = '<p>Історія спроб порожня.</p>';
        return;
    }

    container.innerHTML = history.map(item => `
        <div class="history-item">
            <strong>${item.date}</strong> — ${item.name} (${item.group}) | 
            Рівень: <em>${item.difficulty}</em> | Результат: <strong>${item.score}</strong>
        </div>
    `).join('');
}

restartBtn.addEventListener('click', () => {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
});