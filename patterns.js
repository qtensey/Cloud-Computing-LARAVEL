/* =========================================
   ЗАВДАННЯ 3: ПАТЕРН "МОДУЛЬ" (Module)
   Ми створюємо об'єкт 'SecretArchives', який приховує
   приватні дані і відкриває тільки публічні методи.
   ========================================= */

const SecretArchives = (function() {
    let _logs = []; 

    // Приватний метод
    const _formatLog = (text) => {
        const time = new Date().toLocaleTimeString();
        return `[${time}] 📜 ${text}`;
    };

    // Повертаємо публічний API
    return {
        addRecord: function(text) {
            const entry = _formatLog(text);
            _logs.push(entry);
            // Виводимо на екран для наочності
            const output = document.getElementById('archive-output');
            if(output) {
                output.innerHTML += `<div>${entry}</div>`;
            }
        },
        
        getRecordsCount: function() {
            return _logs.length;
        }
    };
})();

// Тест модуля при завантаженні
SecretArchives.addRecord("Архіви ініціалізовано...");


/* =========================================
   ЗАВДАННЯ 2 & 4: ПАТЕРН "ПОВЕДІНКИ" (Strategy) 
   + МОДУЛЬ З ПОВЕРНЕННЯМ ОБ'ЄКТА З IIFE І API
   Ми змінюємо алгоритм розрахунку (поведінку) на льоту.
   ========================================= */

// Це наш Модуль-обчислювач (IIFE + API)
const NumerologyOracle = (function() {
    
    // --- Стратегії (Алгоритми) ---
    
    // Стратегія 1: Західна (сума всіх цифр дати)
    const westernStrategy = (dateString) => {
        let numbers = dateString.replace(/\D/g, ''); // Тільки цифри
        let sum = 0;
        for (let char of numbers) sum += parseInt(char);
        
        // Зводимо до однієї цифри (рекурсивно)
        while (sum > 9) {
            sum = String(sum).split('').reduce((a, b) => parseInt(a) + parseInt(b), 0);
        }
        return `Західна школа каже: Твоє число долі — ${sum}`;
    };

    // Стратегія 2: Ведична (тільки день народження)
    const vedicStrategy = (dateString) => {
        let day = dateString.split('.')[0]; // Беремо тільки день
        let sum = parseInt(day);
        
        if (sum > 9) {
            sum = String(sum).split('').reduce((a, b) => parseInt(a) + parseInt(b), 0);
        }
        return `Ведична школа каже: Число душі — ${sum}`;
    };

    // Поточна стратегія (за замовчуванням Західна)
    let _currentStrategy = westernStrategy;

    // Публічний API
    return {
        setStrategy: function(type) {
            if (type === 'vedic') {
                _currentStrategy = vedicStrategy;
                SecretArchives.addRecord("Змінено стратегію на Ведичну");
            } else {
                _currentStrategy = westernStrategy;
                SecretArchives.addRecord("Змінено стратегію на Західну");
            }
        },

        calculate: function(date) {
            if (!date) return "Введіть дату!";
            SecretArchives.addRecord(`Виконується розрахунок для ${date}`);
            return _currentStrategy(date); // Викликаємо поточну стратегію
        }
    };
})();

// Прив'язка до HTML (Кліки кнопок)
const calcBtn = document.getElementById('calcBtn');
if (calcBtn) {
    calcBtn.addEventListener('click', () => {
        const date = document.getElementById('birthDate').value;
        const type = document.getElementById('strategySelect').value;
        
        // Встановлюємо стратегію
        NumerologyOracle.setStrategy(type);
        
        // Рахуємо
        const result = NumerologyOracle.calculate(date);
        
        // Виводимо
        document.getElementById('numResult').innerText = result;
        document.getElementById('numResult').style.color = "#ffd700";
    });
}


/* =========================================
   ЗАВДАННЯ 5: ПАТЕРН "СПОСТЕРІГАЧ" (Observer)
   Дозволяє об'єктам підписуватись на події і реагувати на них.
   ========================================= */

class RitualSubject {
    constructor() {
        this.observers = []; // Список підписників
    }

    subscribe(observer) {
        this.observers.push(observer);
        SecretArchives.addRecord("Новий адепт приєднався до ритуалу.");
    }

    unsubscribe(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    }

    notify(data) {
        SecretArchives.addRecord(`Ритуал проведено! Енергія: ${data}`);
        // Сповіщаємо кожного підписника
        this.observers.forEach(observer => observer.update(data));
    }
}

// Клас Спостерігача (той, хто реагує)
class AcolyteObserver {
    constructor(elementId) {
        this.element = document.getElementById(elementId);
    }

    update(energyType) {
        // Реакція на подію
        this.element.innerText = `Отримано заряд: ${energyType}`;
        this.element.style.backgroundColor = '#4b0082';
        this.element.style.color = '#fff';
        
        // Анімація блимання
        setTimeout(() => {
            this.element.style.backgroundColor = 'transparent';
        }, 500);
    }
}

// Ініціалізація Спостерігача
const ritualCircle = new RitualSubject();
const sphere1 = new AcolyteObserver('observer1');
const sphere2 = new AcolyteObserver('observer2');

// Підписуємо сфери на ритуал
ritualCircle.subscribe(sphere1);
ritualCircle.subscribe(sphere2);

// Кнопка запуску
const ritualBtn = document.getElementById('ritualBtn');
if (ritualBtn) {
    ritualBtn.addEventListener('click', () => {
        const energies = ["Вогонь 🔥", "Вода 💧", "Ефір ✨", "Земля 🌿"];
        const randomEnergy = energies[Math.floor(Math.random() * energies.length)];
        
        // СПОВІЩАЄМО ВСІХ!
        ritualCircle.notify(randomEnergy);
    });
}