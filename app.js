const KEY='dbp_2026_v1';
const defaults={age:'5-6',demo:false,done:{},read:{},diary:{},ratings:{},name:''};
let state=load();
function load(){try{return{...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return{...defaults}}}
function save(){localStorage.setItem(KEY,JSON.stringify(state));}
function toast(s){const t=document.querySelector('#toast');t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
function unlocked(day){if(state.demo)return true;const n=new Date(), target=new Date(2026,11,day,23,59,59);return n>=new Date(2026,11,day,0,0,0)}
function bookProgress(b){let n=0;for(let d=b.days[0];d<=b.days[1];d++)if(state.done[d])n++;return Math.round(n/7*100)}
function earned(b){return bookProgress(b)===100&&!!state.read[b.id]}
function overall(){const tasks=Object.values(state.done).filter(Boolean).length;const reads=Object.values(state.read).filter(Boolean).length;return Math.round((tasks+reads)/(31+4)*100)}
function foxSVG(){return `<svg class="fox-svg" viewBox="0 0 720 520" role="img" aria-label="Лисёнок Чит у зимней библиотеки"><rect width="720" height="520" fill="#e9e1d4"/><circle cx="590" cy="90" r="44" fill="#f8f1d8"/><path d="M0 360 Q130 290 260 355T520 340T720 350V520H0Z" fill="#dbe3d6"/><g fill="#344C40"><path d="M65 360l55-150 55 150z"/><path d="M560 360l60-175 60 175z"/></g><g transform="translate(300 170)"><path d="M20 130Q0 55 55 15L85 65 145 18 170 82Q190 155 135 205Q75 245 35 200Z" fill="#b95f38"/><path d="M48 120Q85 100 142 118Q132 180 95 196Q57 178 48 120" fill="#f1d2ad"/><circle cx="72" cy="112" r="5" fill="#493D32"/><circle cx="124" cy="112" r="5" fill="#493D32"/><path d="M92 132q8 8 16 0" fill="none" stroke="#493D32" stroke-width="4" stroke-linecap="round"/><path d="M28 175Q92 150 165 177" fill="none" stroke="#A3B29D" stroke-width="26" stroke-linecap="round"/><path d="M145 180q70 20 85 65" fill="none" stroke="#A3B29D" stroke-width="22" stroke-linecap="round"/><rect x="-65" y="212" width="300" height="115" rx="8" fill="#884954"/><path d="M85 212v115" stroke="#f1dcc0" stroke-width="4"/><path d="M-55 225q65-28 140 0v90q-70-28-140 0zM225 225q-65-28-140 0v90q70-28 140 0z" fill="#f7ead4"/></g><g fill="#C4A16A"><circle cx="140" cy="95" r="4"/><circle cx="205" cy="150" r="3"/><circle cx="520" cy="145" r="4"/></g></svg>`}
function shell(title,body){return `<section class="section"><p class="eyebrow">Семейный книжный адвент · декабрь 2026</p><h2>${title}</h2>${body}</section>`}
function home(){return `<section class="hero"><div><p class="eyebrow">1–31 декабря 2026</p><h1>Волшебная библиотека Чита</h1><p class="lead">31 день, 4 книги и маленькие чудеса вместе с лисёнком Читом.<p>
    До Нового года осталось совсем немного, 
    а лисёнку Читу нужна твоя помощь! 
    Вместе вы будете читать зимние истории, 
    открывать секретные письма, выполнять 
    увлекательные задания, мастерить подарки 
    и наряжать волшебную ёлочку.</p><p>
    Открывай по одному окошку каждый день 
    и наполняй декабрь чудесами!
</p><div class="controls"><a class="btn" href="#calendar">Начать приключение</a><a class="btn ghost" href="#parents">Как это работает</a></div><div class="progress" aria-label="Общий прогресс"><i style="width:${overall()}%"></i></div><p class="small">Общий прогресс: ${overall()}%</p></div><div class="hero-art">
<img src="assets/hero.png"
    alt="Лисёнок Чит в зимней библиотеке"
    style="
        display: block;
        width: 100%;
        height: auto;
        border-radius: 24px;
        object-fit: contain;
    "
>
</div></section>`}

function calendar() {

    const weekdays = [
        'Пн', 'Вт', 'Ср', 'Чт',
        'Пт', 'Сб', 'Вс'
    ];

    let cells = '';

    let completed = 0;

    for (let i = 0; i < 35; i++) {

        const day = i;

        const col = i % 7;
        const row = Math.floor(i / 7);

        const posX = col / 6 * 100;
        const posY = row / 4 * 100;

        const position = `
            background-position:
                ${posX}% ${posY}%;
        `;

        // Декоративные ячейки

        if (day === 0 || day > 31) {

            cells += `
                <div
                    class="puzzle-decoration"
                    style="${position}"
                    aria-hidden="true">
                </div>
            `;

            continue;
        }

        const x = DAYS[day - 1];

        const lock = !unlocked(day);

        const done = !!state.done[day];

        const revealed = done && !lock;

        const today =
            new Date().getFullYear() === 2026 &&
            new Date().getMonth() === 11 &&
            new Date().getDate() === day;

        if (revealed) completed++;

        cells += `
            <button
                class="day puzzle-day
                ${lock ? 'locked' : ''}
                ${revealed ? 'done revealed' : ''}
                ${today ? 'today' : ''}"

                data-day="${day}"

                ${lock ? 'aria-disabled="true"' : ''}

                aria-label="${day} декабря: ${x.title}"

                style="${position}">

                <strong>${day}</strong>

                <small>${x.title}</small>

                ${revealed
                    ? '<span class="puzzle-check">✓</span>'
                    : ''}

            </button>
        `;
    }

    return shell('Календарь приключений', `

        <p>
            Каждый день декабря хранит маленькую тайну.
            Открывай окошки, читай письма Чита,
            выполняй задания и собирай
            волшебную зимнюю картину!
        </p>

        <div class="controls">

            <div class="seg" aria-label="Возраст">

                <button
                    data-age="5-6"
                    class="${state.age === '5-6'
                        ? 'active' : ''}">
                    5–6 лет
                </button>

                <button
                    data-age="7-10"
                    class="${state.age === '7-10'
                        ? 'active' : ''}">
                    7–10 лет
                </button>

            </div>

            <button
                class="btn ghost"
                id="demoBtn">

                ${state.demo
                    ? 'Выключить деморежим'
                    : 'Включить деморежим'}

            </button>

        </div>

        <div class="puzzle-progress">

            <p>
                Собрано фрагментов:
                <strong>${completed} из 31</strong>
            </p>

            <div class="progress">
                <i style="width:${completed / 31 * 100}%">
                </i>
            </div>

        </div>

        <div class="puzzle-weekdays">

            ${weekdays.map(w => `
                <div class="weekday">${w}</div>
            `).join('')}

        </div>

        <div class="calendar puzzle-calendar">

            ${cells}

        </div>

        ${completed === 31 ? `

            <div class="puzzle-congratulations">

                <h3>Волшебная картина собрана!</h3>

                <p>
                    Ты открыл все окошки
                    и помог Читу наполнить
                    декабрь настоящими чудесами!
                </p>

                <img
                    src="assets/calendar-scene.png"
                    alt="Волшебная библиотека Чита"
                    class="complete-scene">

            </div>

        ` : ''}

    `);
}


function books() {
    return shell('Книжная полка', `
        <div class="grid">

            ${BOOKS.map(b => `
                <article class="card">

                    <div class="book-spine"></div>

                    <p class="meta">
                        ${b.days[0]}–${b.days[1]} декабря · ${b.author}
                    </p>

                    <h3>${b.title}</h3>

                    <p>${b.note}</p>

                    <p>
                        <a href="${b.url}"
                           target="_blank"
                           rel="noopener">
                            Страница издательства ↗
                        </a>
                    </p>

                    <label>
                        <input
                            type="checkbox"
                            data-read="${b.id}"
                            ${state.read[b.id] ? 'checked' : ''}
                        >
                        Книга прочитана
                    </label>

                    <div class="progress">
                        <i style="width:${bookProgress(b)}%"></i>
                    </div>

                    <p class="small">
                        Задания выполнены: ${bookProgress(b)}%
                    </p>

                </article>
            `).join('')}

        </div>
    `);
}

function task(day){const x=DAYS[day-1],b=BOOKS.find(z=>z.id===x.bookId);return shell(`${day} декабря · ${x.title}`,`<div class="task-layout"><article class="panel">${b?`<p class="meta">${b.author} · «${b.title}»</p><div class="letter">Письмо от Чита<br><br>
${typeof LETTERS !== 'undefined' ? (LETTERS[day] || '') : ''}<br><br>Твой Чит 🦊
</div>`:`<p class="notice">Финальные дни посвящены итогам всего книжного месяца.</p>`}<h3>Задание</h3><p class="lead">${state.age==='5-6'?x.young:x.older}</p><label><input id="doneBox" type="checkbox" ${state.done[day]?'checked':''}> Мы выполнили задание</label><h3>Семейная заметка</h3><textarea id="dayNote" placeholder="Запишите мысль, смешную фразу ребёнка или впечатление…">${state.diary['d'+day]||''}</textarea></article><aside class="panel"><p class="meta">Сокровище недели</p><h3>${b?b.reward:'✨ Финал'}</h3><p>${b?'Награда откроется, когда выполнены все 7 заданий недели и книга отмечена прочитанной.':'29–31 декабря собираем впечатления и готовим диплом.'}</p><a class="btn ghost" href="#calendar">← К календарю</a></aside></div>`)}
function diary(){return shell('Читательский дневник',`<p>Каждая книга оставляет в нашем сердце маленький след. Сохраняй свои впечатления, любимые моменты и удивительные открытия!</p><div class="grid">${BOOKS.map(b=>`<article class="card"><p class="meta">${b.author}</p><h3>${b.title}</h3><textarea data-diary="${b.id}" placeholder="Что запомнилось? Что хотелось обсудить?">${state.diary['b'+b.id]||''}</textarea><div class="stars" data-stars="${b.id}" aria-label="Оценка книги">${[1,2,3,4,5].map(n=>`<button aria-label="${n} из 5" data-rate="${b.id}:${n}" class="${(state.ratings[b.id]||0)>=n?'on':''}">★</button>`).join('')}</div></article>`).join('')}</div>`)}
function workshop(){return shell('Творческая мастерская',`<div class="grid"><article class="card"><h3>Зимняя закладка</h3><p>Сделайте закладку из плотной бумаги и добавьте символ книги, которую читаете сейчас.</p></article><article class="card"><h3>Банка слов</h3><p>Собирайте красивые, смешные и новые слова из семейного чтения.</p></article><article class="card"><h3>Книжная открытка</h3><p>Нарисуйте впечатление от прочитанного без пересказа сюжета.</p></article><article class="card"><h3>Домашняя выставка</h3><p>Разложите работы декабря рядом с книжной полкой и выберите любимую.</p></article></div>`)}

function rewards() {
    return shell('Коллекция наград', `
        <div class="rewards-grid">

            ${BOOKS.map(b => `
                <article class="reward-card">

                    <img
                        src="${b.icon}"
                        alt="${b.reward}"
                        class="reward-picture
                        ${earned(b) ? 'unlocked' : 'locked'}"
                    >

                    <h3>${b.reward}</h3>

                    <p>
                        ${earned(b)
                            ? 'Награда получена!'
                            : 'Пока спрятано между страницами.'}
                    </p>

                </article>
            `).join('')}

        </div>
    `);
}



function parents(){return shell('Родителям',`<div class="task-layout"><article class="panel"><h3>Как проходит адвент</h3><p>Достаточно 15–25 минут в день. Не превращайте чтение в проверку: вопрос нужен для разговора, а не для «правильного ответа». Для 5–6 лет сайт предлагает устный ответ или рисунок; для 7–10 — короткую письменную рефлексию и аргументацию.</p><p class="notice">Если семья пропустила день, ничего страшного: открытые задания остаются доступными.</p>
<h3>Как работает календарь?</h3>

<p>Каждое окошко адвента открывается автоматически в соответствии с текущей датой на вашем устройстве. Все ранее открытые задания остаются доступными.</p>

<h3>Демонстрационный режим</h3>

<p>Деморежим позволяет заранее познакомиться со всеми 31 заданием независимо от текущей даты. Чтобы сохранить атмосферу ожидания Нового года, рекомендуем открывать по одному окошку каждый день.</p>

<h3>Данные</h3>
<p>Прогресс хранится только в этом браузере через LocalStorage. Его можно экспортировать в JSON и перенести на другое устройство.</p><div class="controls no-print"><button class="btn" id="exportBtn">Экспорт прогресса</button><label class="btn ghost">Импорт JSON<input class="hidden" type="file" id="importFile" accept="application/json"></label><button class="btn danger" id="resetBtn">Сбросить прогресс</button></div>
<div class="donation-card">

    <div class="donation-heart">♡</div>

    <p class="donation-eyebrow">
        Маленький вклад в большую сказку
    </p>

    <h3>Поможем чудесам продолжаться?</h3>

    <p>
        «Волшебная библиотека Чита» —
        небольшой авторский проект,
        созданный с любовью к детям,
        книгам и семейному чтению.
    </p>

    <p>
        Если адвент подарил вашей семье
        тёплые моменты, радость открытий
        и вдохновение, вы можете
        поддержать создание новых
        образовательных материалов.
    </p>

    <a href="https://pay.cloudtips.ru/p/bf92a72b"
       target="_blank"
       rel="noopener noreferrer"
       class="donation-button">

        ♡ Поддержать проект

    </a>

    <div class="donation-qr">

        <a href="https://pay.cloudtips.ru/p/bf92a72b"
           target="_blank"
           rel="noopener noreferrer">

            <img
                src="assets/chit-donation-qr.png"
                alt="QR-код для поддержки проекта"
            >

        </a>

        <p>
            Отсканируйте QR-код камерой телефона
        </p>

    </div>

    <p class="donation-note">
        Поддержка полностью добровольна.
        Все материалы адвента доступны
        бесплатно независимо от вашего решения.
    </p>

    <div class="donation-signature">

        Спасибо, что помогаете
        нашей сказке расти!

        <br>

        С теплом, Чит и Арина.

    </div>

</div>
</article><aside class="panel"><h3>Принципы</h3><p>• совместное чтение<br>• выбор и автономия ребёнка<br>• разговор вместо теста<br>• рисунок как полноценный ответ<br>• короткие регулярные ритуалы</p></aside></div>`)}

function finalPage() {

    const readCount = BOOKS.filter(
        b => state.read[b.id]
    ).length;

    const doneCount = DAYS.filter(
        (x, i) => state.done[i + 1]
    ).length;

    const rewardCount = BOOKS.filter(
        b => earned(b)
    ).length;

    const ready =
        readCount === 4 &&
        doneCount === 31 &&
        rewardCount === 4;

    const safeName = String(state.name || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    return shell('Последняя страница сказки', `

        <div class="final-story">

            <div class="final-stars">
                ✦ ✧ ✦ ✧ ✦
            </div>

            <h2>
                У каждой истории есть продолжение...
            </h2>

            <p>
                Мой дорогой книжный друг!
                Спасибо, что путешествуешь вместе
                со мной, открываешь новые истории
                и помогаешь создавать
                новогодние чудеса.
            </p>

            <p>
                Наш декабрьский адвент подходит
                к концу, но впереди тебя ждёт
                ещё столько удивительных книг!
            </p>

            <p class="final-sign">
                С теплом, твой Чит.
            </p>

        </div>

        <div class="final-statistics">

            <article class="card">
                <span class="stat-icon">📚</span>
                <strong>${readCount} / 4</strong>
                <p>Прочитано книг</p>
            </article>

            <article class="card">
                <span class="stat-icon">✦</span>
                <strong>${doneCount} / 31</strong>
                <p>Выполнено заданий</p>
            </article>

            <article class="card">
                <span class="stat-icon">🎁</span>
                <strong>${rewardCount} / 4</strong>
                <p>Получено наград</p>
            </article>

        </div>

        ${ready ? `

            <div class="final-celebration">
                <h3>Ура! Путешествие завершено!</h3>
                <p>
                    Ты настоящий хранитель
                    книжных чудес!
                </p>
            </div>

            <div class="final-picture">
                <img
                    src="assets/calendar-scene.png"
                    alt="Волшебная библиотека Чита"
                >
            </div>

        ` : `

            <p class="notice">
                Продолжай своё книжное путешествие.
                Впереди тебя ждут новые открытия!
            </p>

        `}

        <div class="certificate-controls no-print">

            <h3>Твой памятный диплом</h3>

            <label for="nameInput">
                Введи имя маленького читателя:
            </label>

            <input
                id="nameInput"
                type="text"
                value="${safeName}"
                placeholder="Имя ребёнка"
            >

        </div>

        <div id="diploma" class="diploma chit-diploma">

            <div class="certificate-ornament">
                ✧ ─── ✦ ─── ✧
            </div>

            <p class="certificate-kicker">
                ВОЛШЕБНАЯ БИБЛИОТЕКА ЧИТА
            </p>

            <h2 class="certificate-title">
                Диплом
            </h2>

            <p class="certificate-subtitle">
                Хранителя книжных чудес
            </p>

            <p class="certificate-award-text">
                награждается
            </p>

            <h3 class="certificate-name">
                ${safeName || '________________'}
            </h3>

            <p class="certificate-main-text">
                За любознательность, любовь
                к книгам, участие в декабрьских
                приключениях и удивительное
                умение находить волшебство
                между страницами.
            </p>

            <p class="certificate-wish">
                Пусть каждая новая книга
                становится началом прекрасного
                путешествия!
            </p>

            <div class="certificate-footer">
<div class="certificate-seal">

    <div class="chit-library-seal">

        <svg viewBox="0 0 320 320"
             xmlns="http://www.w3.org/2000/svg"
             role="img"
             aria-label="Печать библиотеки Чита">

            <defs>
                <path id="sealTop"
                      d="M35 160 A125 125 0 0 1 285 160"/>

                <path id="sealBottom"
                      d="M25 160 A135 135 0 0 0 295 160"/>
            </defs>

            <g fill="none" stroke="currentColor">

                <circle cx="160" cy="160"
                        r="151" stroke-width="3"/>

                <circle cx="160" cy="160"
                        r="144" stroke-width="1"/>

                <circle cx="160" cy="160"
                        r="105" stroke-width="1.5"/>

                <circle cx="160" cy="160"
                        r="100" stroke-width="1"/>

            </g>

            <g fill="currentColor"
               font-family="Georgia, serif"
               font-size="15"
               letter-spacing="1.5">

                <text text-anchor="middle">
                    <textPath href="#sealTop"
                              startOffset="50%">ВОЛШЕБНАЯ БИБЛИОТЕКА</textPath>
                </text>

                <text text-anchor="middle">
                    <textPath href="#sealBottom"
                              startOffset="50%">ХРАНИТЕЛЬ КНИЖНЫХ ЧУДЕС</textPath>
                </text>

                <text x="160" y="168"
                      text-anchor="middle"
                      font-size="88"
                      font-style="italic"
                      letter-spacing="-6">ЛЧ</text>

                <circle cx="36" cy="160" r="3"/>
                <circle cx="284" cy="160" r="3"/>

                <g transform="translate(160 201)">

                    <path d="M-13 9Q-16 2-6-4
                             Q0-13 6-4Q16 2 13 9
                             Q10 15 0 10Q-10 15-13 9Z"/>

                    <ellipse cx="-15" cy="-7"
                             rx="4.8" ry="7"
                             transform="rotate(-28 -15 -7)"/>

                    <ellipse cx="-6" cy="-16"
                             rx="4.5" ry="7"/>

                    <ellipse cx="6" cy="-16"
                             rx="4.5" ry="7"/>

                    <ellipse cx="15" cy="-7"
                             rx="4.8" ry="7"
                             transform="rotate(28 15 -7)"/>

                </g>

                <text x="160" y="243"
                      text-anchor="middle"
                      font-size="13"
                      letter-spacing="3">2026</text>

            </g>

        </svg>

    </div>

</div>


                <div class="certificate-signature-block">

                    <div class="certificate-signature">
                        Лисёнок Чит
                    </div>

                    <div class="signature-line"></div>

                    <p>
                        Хранитель волшебной библиотеки
                    </p>

                </div>

            </div>

            <p class="certificate-date">
                31 декабря 2026 года
            </p>

            <div class="certificate-ornament">
                ✧ ─── ✦ ─── ✧
            </div>

        </div>

        <div class="certificate-actions no-print">

            <button
                id="printBtn"
                class="btn">
                Распечатать / сохранить PDF
            </button>

            <a href="#calendar" class="btn ghost">
                Вернуться к приключениям
            </a>

        </div>

    `);
}

function render(){let h=location.hash||'#home',m=h.match(/^#day-(\d+)$/);let html=m?task(+m[1]):({ '#home':home,'#calendar':calendar,'#books':books,'#diary':diary,'#workshop':workshop,'#rewards':rewards,'#parents':parents,'#final':finalPage}[h]||home)();document.querySelector('#app').innerHTML=html;bind();window.scrollTo(0,0)}
function bind(){document.querySelectorAll('[data-day]').forEach(el=>el.onclick=()=>{let d=+el.dataset.day;if(!unlocked(d)){toast('Это окошко ещё спит ❄');return}location.hash='#day-'+d});document.querySelectorAll('[data-age]').forEach(el=>el.onclick=()=>{state.age=el.dataset.age;save();render()});document.querySelector('#demoBtn')?.addEventListener('click',()=>{state.demo=!state.demo;save();render()});document.querySelector('#doneBox')?.addEventListener('change',e=>{let d=+(location.hash.match(/\d+/)||[])[0];state.done[d]=e.target.checked;save();toast(e.target.checked?'Задание отмечено ✓':'Отметка снята')});document.querySelector('#dayNote')?.addEventListener('input',e=>{let d=+(location.hash.match(/\d+/)||[])[0];state.diary['d'+d]=e.target.value;save()});document.querySelectorAll('[data-read]').forEach(el=>el.onchange=e=>{state.read[el.dataset.read]=e.target.checked;save();render();toast('Книжная полка обновлена')});document.querySelectorAll('[data-diary]').forEach(el=>el.oninput=e=>{state.diary['b'+el.dataset.diary]=e.target.value;save()});document.querySelectorAll('[data-rate]').forEach(el=>el.onclick=()=>{let[id,n]=el.dataset.rate.split(':');state.ratings[id]=+n;save();render()});document.querySelector('#nameInput')?.addEventListener('input',e=>{state.name=e.target.value;save();document.querySelector('#diploma h3').textContent=e.target.value||'________________'});document.querySelector('#printBtn')?.addEventListener('click',()=>window.print());document.querySelector('#exportBtn')?.addEventListener('click',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));a.download='december-progress-2026.json';a.click();URL.revokeObjectURL(a.href)});document.querySelector('#importFile')?.addEventListener('change',async e=>{try{const o=JSON.parse(await e.target.files[0].text());state={...defaults,...o};save();toast('Прогресс импортирован');setTimeout(render,400)}catch{alert('Не удалось прочитать файл прогресса.')}});document.querySelector('#resetBtn')?.addEventListener('click',()=>{if(confirm('Удалить весь прогресс, дневник и оценки на этом устройстве?')){state={...defaults};save();render();toast('Прогресс сброшен')}})}
window.addEventListener('hashchange',render);document.querySelector('#menuBtn').onclick=()=>{const n=document.querySelector('#nav'),b=document.querySelector('#menuBtn'),o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)};document.querySelector('#nav').onclick=()=>document.querySelector('#nav').classList.remove('open');render();
