// Этот обработчик ждет, пока весь HTML загрузится на экран, прежде чем запускать скрипты
document.addEventListener('DOMContentLoaded', () => {
    
    // === ТРЕБОВАНИЕ: минимум 1 переменная ===
    let timerInterval; // Переменная для хранения "номера" таймера, чтобы его можно было остановить
    let timeLeft = 60; // Переменная: сколько секунд осталось (Работа со временем)
    const correctAnswers = ['b', 'b', 'b']; // Массив с правильными вариантами ответов

    // === ТРЕБОВАНИЕ: минимум 1 объект ===
    const student = {
        name: "Пользователь", // Свойство: Имя
        score: 0,             // Свойство: Количество баллов (переменная для подсчета)
        level: "",            // Свойство: Текстовый результат уровня
        
        // === ТРЕБОВАНИЕ: минимум 1 функция/метод ===
        // Метод объекта, который анализирует баллы и присваивает текстовый уровень
        determineLevel: function() {
            
            // === ТРЕБОВАНИЕ: минимум 1 условие (if/else) ===
            if (this.score === 3) {
                // Если все 3 ответа верны
                this.level = "Отлично! Ваш уровень примерно Pre-Intermediate (A2) или выше.";
            } else if (this.score === 2) {
                // Если 2 ответа верны
                this.level = "Хорошо! Вы на пути к Elementary (A1).";
            } else {
                // Если 1 или 0 верных
                this.level = "Вам стоит повторить основы (Beginner).";
            }
        }
    };

    // НАХОДИМ ЭЛЕМЕНТЫ НА СТРАНИЦЕ (Связь HTML и JS)
    const startBtn = document.getElementById('start-btn');       // Кнопка "Начать"
    const testSection = document.getElementById('test-section'); // Блок с самим тестом
    const timeDisplay = document.getElementById('time-display'); // Цифры таймера на экране
    const testForm = document.getElementById('english-test');    // Форма с вопросами
    const resultSection = document.getElementById('result-section'); // Блок с результатом
    const resultText = document.getElementById('result-text');   // Текст результата
    const restartBtn = document.getElementById('restart-btn');   // Кнопка "Начать заново"

    // Защита от ошибок: если мы находимся на странице "О преподавателе", 
    // кнопки "Начать" там нет. Если её нет — просто прекращаем работу скрипта.
    if (!startBtn) return;

    // === ТРЕБОВАНИЕ: отклик на действие пользователя (клик мыши) ===
    // Когда пользователь кликает на кнопку "Начать тест"
    startBtn.addEventListener('click', () => {
        // Скрываем начальный экран (добавляем класс hidden)
        startBtn.parentElement.classList.add('hidden'); 
        // Показываем блок с тестом (убираем класс hidden)
        testSection.classList.remove('hidden'); 
        
        startTimer(); // Вызов функции запуска таймера
    });

    // === ТРЕБОВАНИЕ: работа со временем ===
    // Функция работы таймера
    function startTimer() {
        // setInterval — встроенная функция браузера, которая повторяет действие каждые X миллисекунд
        // 1000 мс = 1 секунда
        timerInterval = setInterval(() => {
            timeLeft--; // Уменьшаем время на 1
            timeDisplay.textContent = timeLeft; // Обновляем цифру на экране

            // Проверяем, не закончилось ли время
            if (timeLeft <= 0) {
                clearInterval(timerInterval); // Останавливаем таймер
                finishTest(); // Автоматически завершаем тест
            }
        }, 1000);
    }

    // Обработка клика по кнопке "Узнать результат" (отправка формы)
    testForm.addEventListener('submit', (event) => {
        // event.preventDefault() предотвращает стандартное поведение браузера
        // (иначе браузер перезагрузил бы страницу при отправке формы)
        event.preventDefault(); 
        finishTest(); // Вызов функции проверки результатов
    });

    // Функция завершения и проверки теста
    function finishTest() {
        clearInterval(timerInterval); // На всякий случай останавливаем таймер, если время еще оставалось
        student.score = 0; // Сбрасываем баллы до 0 (полезно, если тест проходят повторно)

        // Собираем то, что выбрал пользователь (значения value у radio кнопок)
        const userAnswers = [
            testForm.elements['q1'].value,
            testForm.elements['q2'].value,
            testForm.elements['q3'].value
        ];

        // === ТРЕБОВАНИЕ: минимум 1 цикл ===
        // Цикл for проходит по массиву правильных ответов и сравнивает их с ответами пользователя
        for (let i = 0; i < correctAnswers.length; i++) {
            // Если ответ пользователя совпадает с правильным ответом под тем же номером (индексом)
            if (userAnswers[i] === correctAnswers[i]) {
                student.score++; // Добавляем 1 балл студенту
            }
        }

        // Вызываем метод объекта для определения уровня по набранным баллам
        student.determineLevel(); 

        // Скрываем форму с тестом и показываем блок с результатами
        testSection.classList.add('hidden');
        resultSection.classList.remove('hidden');
        
        // Выводим финальный текст на экран
        resultText.innerHTML = `<strong>${student.name}</strong>, вы набрали ${student.score} из 3 баллов.<br><br>${student.level}`;
    }

    // Интерактив: кнопка "Пройти заново"
    restartBtn.addEventListener('click', () => {
        // Сбрасываем все значения на начальные
        timeLeft = 60;
        timeDisplay.textContent = timeLeft;
        testForm.reset(); // Очищаем радио-кнопки от выборов пользователя
        
        // Меняем видимость секций
        resultSection.classList.add('hidden');
        testSection.classList.remove('hidden');
        
        // Снова запускаем таймер
        startTimer();
    });
});