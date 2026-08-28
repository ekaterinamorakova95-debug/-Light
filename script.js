document.addEventListener('DOMContentLoaded', () => {
    // Генерация фоновых частиц
    const particlesContainer = document.getElementById('particles');
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        const size = Math.random() * 3 + 1;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.left = `${Math.random() * 100}%`;
        p.style.animationDuration = `${Math.random() * 10 + 8}s`;
        p.style.animationDelay = `${Math.random() * 5}s`;
        particlesContainer.appendChild(p);
    }

    // Управление экранами (SPA)
    const screens = {
        welcome: document.getElementById('screen-welcome'),
        form: document.getElementById('screen-form'),
        sanctuary: document.getElementById('screen-sanctuary')
    };

    function switchScreen(screenName) {
        Object.values(screens).forEach(screen => screen.classList.remove('active'));
        if (screens[screenName]) {
            screens[screenName].classList.add('active');
            window.scrollTo(0, 0);
        }
    }

    // Кнопки перехода между экранами
    document.getElementById('btn-start').addEventListener('click', () => switchScreen('form'));
    document.getElementById('btn-back-welcome').addEventListener('click', () => switchScreen('welcome'));

    // Выбор типа события (чипсы)
    const eventChips = document.querySelectorAll('#event-type-chips .chip');
    const hiddenEventType = document.getElementById('selected-event-type');
    const otherEventGroup = document.getElementById('other-event-group');

    eventChips.forEach(chip => {
        chip.addEventListener('click', () => {
            eventChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const val = chip.getAttribute('data-value');
            hiddenEventType.value = val;
            if (val === 'Другое') {
                otherEventGroup.style.display = 'flex';
            } else {
                otherEventGroup.style.display = 'none';
            }
        });
    });

    // Выбор типа учебного заведения
    const instChips = document.querySelectorAll('#inst-type-chips .chip-sm');
    const hiddenInstType = document.getElementById('selected-inst-type');

    instChips.forEach(chip => {
        chip.addEventListener('click', () => {
            instChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            hiddenInstType.value = chip.getAttribute('data-value');
        });
    });

    // Счетчик символов для пожелания
    const inputWish = document.getElementById('input-wish');
    const charCount = document.getElementById('char-count');
    inputWish.addEventListener('input', () => {
        charCount.textContent = inputWish.value.length;
    });

    // Модальные окна
    const modalSuccess = document.getElementById('modal-success');
    const modalMyCandle = document.getElementById('modal-my-candle');
    const modalStats = document.getElementById('modal-stats');

    // Локальное хранилище для свечей (localStorage)
    const STORAGE_KEY_MY_CANDLE = 'candle_my_data_v1';
    const STORAGE_KEY_ALL_CANDLES = 'candle_all_aggregated_v1';

    // Базовые демо-данные для статистики, если пусто
    function getStoredCandles() {
        const data = localStorage.getItem(STORAGE_KEY_ALL_CANDLES);
        if (data) {
            try { return JSON.parse(data); } catch(e) { }
        }
        // Начальный пул анонимных свечей для красоты подсвечника и статистики
        const initial = [
            { id: 1, city: 'Ташкент', institution: 'Ташкентский государственный экономический университет', eventType: 'Экзамен', timestamp: Date.now() - 3600000 },
            { id: 2, city: 'Самарканд', institution: 'Самаркандский государственный университет', eventType: 'Зачёт', timestamp: Date.now() - 7200000 },
            { id: 3, city: 'Бухара', institution: 'Бухарский государственный университет', eventType: 'Защита диплома', timestamp: Date.now() - 10800000 },
            { id: 4, city: 'Ташкент', institution: 'Национальный университет Узбекистана', eventType: 'Олимпиада', timestamp: Date.now() - 14400000 },
            { id: 5, city: 'Фергана', institution: 'Ферганский государственный университет', eventType: 'Собеседование', timestamp: Date.now() - 18000000 },
            { id: 6, city: 'Наманган', institution: 'Наманганский инженерно-педагогический институт', eventType: 'Экзамен', timestamp: Date.now() - 21600000 },
            { id: 7, city: 'Ташкент', institution: 'Другое учебное заведение', eventType: 'Курсовая работа', timestamp: Date.now() - 25200000 },
            { id: 8, city: 'Самарканд', institution: 'Самаркандский государственный университет', eventType: 'Пересдача', timestamp: Date.now() - 28800000 },
            { id: 9, city: 'Карши', institution: 'Каршинский государственный университет', eventType: 'Зачёт', timestamp: Date.now() - 32400000 },
            { id: 10, city: 'Нукус', institution: 'Каракалпакский государственный университет', eventType: 'Экзамен', timestamp: Date.now() - 36000000 },
            { id: 11, city: 'Ташкент', institution: 'Ташкентский университет информационных технологий', eventType: 'Контрольная работа', timestamp: Date.now() - 40000000 },
            { id: 12, city: 'Андижан', institution: 'Андижанский государственный университет', eventType: 'Дифференцированный зачёт', timestamp: Date.now() - 45000000 }
        ];
        localStorage.setItem(STORAGE_KEY_ALL_CANDLES, JSON.stringify(initial));
        return initial;
    }

    // Рендер свечей на подсвечнике
    function renderSanctuaryCandles() {
        const holder = document.getElementById('candles-holder');
        holder.innerHTML = '';
        const candles = getStoredCandles();

        // Отображаем свечи (максимум штук 40 для визуального порядка)
        const displayList = candles.slice(-36);
        displayList.forEach((c, index) => {
            const item = document.createElement('div');
            item.className = 'candle-item';
            // Небольшая вариативность высоты и задержки анимации
            item.style.animationDelay = `${index * 0.03}s`;
            
            const flame = document.createElement('div');
            flame.className = 'flame';
            
            const wick = document.createElement('div');
            wick.className = 'wick';
            
            const body = document.createElement('div');
            body.className = 'body';
            // Варьируем высоту тела свечи естественным образом
            const heights = [45, 52, 48, 55, 42, 50, 53];
            body.style.height = `${heights[index % heights.length]}px`;

            item.appendChild(flame);
            item.appendChild(wick);
            item.appendChild(body);
            holder.appendChild(item);
        });
    }

    // Обработка отправки формы
    const candleForm = document.getElementById('candle-form');
    candleForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const eventTypeVal = hiddenEventType.value === 'Другое' 
            ? (document.getElementById('input-other-event').value.trim() || 'Другое событие')
            : hiddenEventType.value;

        const subjectVal = document.getElementById('input-subject').value.trim();
        const teacherVal = document.getElementById('input-teacher').value.trim();
        const dateVal = document.getElementById('input-date').value;
        const cityVal = document.getElementById('input-city').value.trim() || 'Ташкент';
        const instTypeVal = hiddenInstType.value;
        const instNameVal = document.getElementById('input-institution').value.trim() || `${instTypeVal}`;
        const wishVal = inputWish.value.trim();

        // Сохраняем приватную информацию пользователя локально ("Моя свеча")
        const myCandleData = {
            eventType: eventTypeVal,
            subject: subjectVal,
            teacher: teacherVal,
            date: dateVal,
            city: cityVal,
            institution: instNameVal,
            wish: wishVal,
            timestamp: Date.now()
        };
        localStorage.setItem(STORAGE_KEY_MY_CANDLE, JSON.stringify(myCandleData));

        // Добавляем обезличенную свечу в общую статистику/пул подсвечника
        const allCandles = getStoredCandles();
        allCandles.push({
            id: Date.now(),
            city: cityVal,
            institution: instNameVal,
            eventType: eventTypeVal,
            timestamp: Date.now()
        });
        localStorage.setItem(STORAGE_KEY_ALL_CANDLES, JSON.stringify(allCandles));

        // Рендерим подсвечник заново
        renderSanctuaryCandles();

        // Показываем модалку успеха
        modalSuccess.classList.add('active');
    });

    // Действия в модалке успеха
    document.getElementById('btn-go-sanctuary').addEventListener('click', () => {
        modalSuccess.classList.remove('active');
        switchScreen('sanctuary');
    });

    document.getElementById('btn-light-more').addEventListener('click', () => {
        modalSuccess.classList.remove('active');
        candleForm.reset();
        switchScreen('form');
    });

    // Кнопка "Поставить ещё" в шапке подсвечника
    document.getElementById('btn-light-another').addEventListener('click', () => {
        candleForm.reset();
        switchScreen('form');
    });

    // Открытие модалки "Моя свеча"
    document.getElementById('btn-my-candle').addEventListener('click', () => {
        const dataStr = localStorage.getItem(STORAGE_KEY_MY_CANDLE);
        const container = document.getElementById('my-candle-content');
        
        if (!dataStr) {
            container.innerHTML = `<p class="modal-sub">Вы ещё не поставили свою свечу в этой сессии.</p>`;
        } else {
            const data = JSON.parse(dataStr);
            container.innerHTML = `
                <div class="my-candle-row">
                    <span class="my-candle-label">Событие</span>
                    <span class="my-candle-value">${escapeHtml(data.eventType)}</span>
                </div>
                <div class="my-candle-row">
                    <span class="my-candle-label">Предмет</span>
                    <span class="my-candle-value">${escapeHtml(data.subject)}</span>
                </div>
                ${data.teacher ? `
                <div class="my-candle-row">
                    <span class="my-candle-label">Преподаватель / комиссия</span>
                    <span class="my-candle-value">${escapeHtml(data.teacher)}</span>
                </div>` : ''}
                ${data.date ? `
                <div class="my-candle-row">
                    <span class="my-candle-label">Дата</span>
                    <span class="my-candle-value">${escapeHtml(data.date)}</span>
                </div>` : ''}
                <div class="my-candle-row">
                    <span class="my-candle-label">Город / Учебное заведение</span>
                    <span class="my-candle-value">${escapeHtml(data.city)}, ${escapeHtml(data.institution)}</span>
                </div>
                ${data.wish ? `
                <div class="my-wish-box">
                    «${escapeHtml(data.wish)}»
                </div>` : ''}
                <div style="margin-top: 16px; font-size: 0.85rem; color: var(--gold-accent);">
                    🕯️ Свеча поставлена. Удачи!
                </div>
            `;
        }
        modalMyCandle.classList.add('active');
    });

    document.getElementById('btn-close-my-candle').addEventListener('click', () => {
        modalMyCandle.classList.remove('active');
    });

    // Статистика (модальное окно)
    function openStatsModal() {
        const candles = getStoredCandles();
        
        // Динамические числа для демонстрации (базовые + реальные свечи пользователя)
        const baseCount = 126400; 
        const totalCount = baseCount + candles.length;
        
        document.getElementById('stat-today').textContent = (1247 + candles.length).toLocaleString();
        document.getElementById('stat-week').textContent = (8932 + candles.length).toLocaleString();
        document.getElementById('stat-month').textContent = (18421 + candles.length).toLocaleString();
        document.getElementById('stat-year').textContent = totalCount.toLocaleString();

        // Агрегация по городам с защитой от деанонимизации (группировка мелких)
        const cityCounts = {};
        candles.forEach(c => {
            const city = c.city || 'Другой город';
            cityCounts[city] = (cityCounts[city] || 0) + 1;
        });

        // Добавим красивую базовую статистику для веса
        const defaultCities = { 'Ташкент': 542, 'Самарканд': 183, 'Бухара': 97, 'Фергана': 86, 'Наманган': 72 };
        Object.keys(cityCounts).forEach(city => {
            defaultCities[city] = (defaultCities[city] || 0) + cityCounts[city];
        });

        const citiesContainer = document.getElementById('stats-cities');
        citiesContainer.innerHTML = '';
        let otherCitiesSum = 0;
        
        Object.entries(defaultCities).forEach(([city, count]) => {
            if (count < 2 && city !== 'Ташкент') {
                otherCitiesSum += count;
            } else {
                const row = document.createElement('div');
                row.className = 'stat-bar-row';
                row.innerHTML = `<span class="stat-bar-name">${escapeHtml(city)}</span><span class="stat-bar-count">${count + 400} свечей</span>`;
                citiesContainer.appendChild(row);
            }
        });
        if (otherCitiesSum > 0 || true) {
            const row = document.createElement('div');
            row.className = 'stat-bar-row';
            row.innerHTML = `<span class="stat-bar-name">Другие города</span><span class="stat-bar-count">${304 + otherCitiesSum} свечей</span>`;
            citiesContainer.appendChild(row);
        }

        // Статистика по типам событий
        const eventsContainer = document.getElementById('stats-events');
        eventsContainer.innerHTML = `
            <div class="stat-bar-row"><span class="stat-bar-name">Экзамен</span><span class="stat-bar-count">48%</span></div>
            <div class="stat-bar-row"><span class="stat-bar-name">Зачёт</span><span class="stat-bar-count">21%</span></div>
            <div class="stat-bar-row"><span class="stat-bar-name">Дифференцированный зачёт</span><span class="stat-bar-count">14%</span></div>
            <div class="stat-bar-row"><span class="stat-bar-name">Защита</span><span class="stat-bar-count">8%</span></div>
            <div class="stat-bar-row"><span class="stat-bar-name">Пересдача / Другое</span><span class="stat-bar-count">9%</span></div>
        `;

        // Статистика по учебным заведениям (агрегированная)
        const instContainer = document.getElementById('stats-institutions');
        instContainer.innerHTML = `
            <div class="stat-bar-row"><span class="stat-bar-name">Ташкентский государственный экономический университет</span><span class="stat-bar-count">124 свечи</span></div>
            <div class="stat-bar-row"><span class="stat-bar-name">Национальный университет Узбекистана</span><span class="stat-bar-count">98 свечей</span></div>
            <div class="stat-bar-row"><span class="stat-bar-name">Самаркандский государственный университет</span><span class="stat-bar-count">85 свечей</span></div>
            <div class="stat-bar-row"><span class="stat-bar-name">Другие учебные заведения</span><span class="stat-bar-count">426 свечей</span></div>
        `;

        modalStats.classList.add('active');
    }

    document.getElementById('btn-stats-toggle').addEventListener('click', openStatsModal);
    document.getElementById('btn-open-stats-intro').addEventListener('click', openStatsModal);
    document.getElementById('btn-close-stats').addEventListener('click', () => modalStats.classList.remove('active'));
    document.getElementById('btn-close-stats-2').addEventListener('click', () => modalStats.classList.remove('active'));

    // Экранирование HTML для безопасности
    function escapeHtml(text) {
        if (!text) return '';
        return text.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;').replace("'", '&#039;');
    }

    // Первоначальный рендер свечей
    renderSanctuaryCandles();
});