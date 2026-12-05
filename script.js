// ДАННЫЕ ИГРЫ: ЗАЩИТНИК (25 карточек) 
const DATA_ITEMS = [
    {id:1,text:"Любимая книга",type:"public",explanation:"Хобби — безопасная информация. Не раскрывает личность, местоположение или контакты."},
    {id:2,text:"Фото паспорта",type:"private",explanation:"Паспорт даёт всё для кражи личности: на него оформляют кредиты и доступ к госуслугам."},
    {id:3,text:"Адрес дома",type:"private",explanation:"Точный адрес позволяет найти тебя физически и узнать, когда ты бываешь дома."},
    {id:4,text:"Хобби и увлечения",type:"public",explanation:"Интересы помогают найти единомышленников без риска утечки личных данных."},
    {id:5,text:"Номер банковской карты",type:"private",explanation:"Номера, срока и CVC-кода достаточно, чтобы списать деньги."},
    {id:6, text:"Фото ключей от квартиры", type:"private", explanation:"По фотографии ключа можно сделать дубликат — современные приложения считывают форму по фото. Даже размытое фото может быть опасно."},
    {id:7,text:"Расписание уроков",type:"friends",explanation:"Скинуть в закрытый чат класса или другу — нормально. Но не публикуй на открытой стене: тогда незнакомцы узнают, когда тебя нет дома."},
    {id:8,text:"Любимый фильм",type:"public",explanation:"Вкусы безопасны и не дают доступа к реальной жизни."},
    {id:9,text:"Личные переписки",type:"private",explanation:"Утечка ведёт к шантажу и разрушению дружбы."},
    {id:10,text:"Мнение о политике",type:"friends",explanation:"Спорные темы вызывают агрессию в публичном поле."},
    {id:11,text:"Фото билета на поезд/самолёт",type:"private",explanation:"Штрих-код хранит номер документа и данные пассажира."},
    {id:12,text:"Красивый пейзаж",type:"public",explanation:"Не содержит персональных данных."},
    {id:13,text:"Номер телефона",type:"private",explanation:"Цель для спама, поиска аккаунтов и мошеннических звонков."},
    {id:14,text:"Планы на выходные",type:"friends",explanation:"Сообщает ворам, где тебя не будет."},
    {id:15,text:"Рецепт любимого блюда",type:"public",explanation:"Творческий контент без рисков безопасности."},
    {id:16,text:"Пароль от аккаунта",type:"private",explanation:"Ключ ко всей цифровой жизни."},
    {id:17,text:"Фото в школьной форме",type:"friends",explanation:"Выдаёт школу, маршрут домой и время отсутствия родителей."},
    {id:18,text:"Номер телефона родителей",type:"private",explanation:"Мишень для звонков «родитель в беде»."},
    {id:19,text:"Обзор новой игры",type:"public",explanation:"Открытый контент, не раскрывающий личность."},
    {id:20,text:"Секреты и тайны",type:"friends",explanation:"Секрет в сети перестаёт быть секретом."},
    {id:21,text:"Код из СМС от банка",type:"private",explanation:"Подтверждает перевод — назвав его, отдаёшь деньги."},
    {id:22,text:"Фото питомца",type:"public",explanation:"Безопасно, если на фоне нет адресных табличек."},
    {id:23,text:"Маршрут до школы",type:"private",explanation:"Делает тебя предсказуемой мишенью для слежки."},
    {id:24,text:"Личные проблемы",type:"friends",explanation:"Привлекает хейтеров и манипуляторов."},
    {id:25,text:"Полная дата рождения",type:"friends",explanation:"Дата+ФИО+город позволяют восстановить пароли."}
];

//  ДАННЫЕ ИГРЫ: МОШЕННИК (15 карточек) 
const REVERSE_DATA = [
    {text:"Адрес: ул. Ленина, 15",valuable:true,explanation:"Позволяет найти человека физически."},
    {text:"Любит кошек",valuable:false,explanation:"Безобидное хобби."},
    {text:"Телефон: +7-900-123-45-67",valuable:true,explanation:"Ключ к поиску соцсетей и мошенничеству."},
    {text:"Учится в школе №5",valuable:true,explanation:"Раскрывает возраст и график отсутствия дома."},
    {text:"Любимый цвет: синий",valuable:false,explanation:"Нейтральный факт."},
    {text:"Дата рождения: 15.03.2010",valuable:true,explanation:"Используется для восстановления паролей."},
    {text:"Играет в Minecraft",valuable:false,explanation:"Не раскрывает персональных данных."},
    {text:"Номер карты: 4276...",valuable:true,explanation:"Прямой доступ к финансам."},
    {text:"Любит пиццу",valuable:false,explanation:"Безопасное предпочтение."},
    {text:"Имя: Анна Иванова",valuable:true,explanation:"База для социального инжиниринга."},
    {text:"Любит рисовать",valuable:false,explanation:"Безопасное увлечение."},
    {text:"Пароль: qwerty123",valuable:true,explanation:"Прямой доступ ко всем аккаунтам."},
    {text:"Любит шоколад",valuable:false,explanation:"Нейтральная информация."},
    {text:"Номер паспорта: 4510...",valuable:true,explanation:"Позволяет оформлять кредиты на чужое имя."},
    {text:"Увлекается танцами",valuable:false,explanation:"Безопасное увлечение."}
];
//  КОНФИГУРАЦИЯ РЕЖИМОВ 
const MODES = {
    normal:  {data:DATA_ITEMS, time:120, grid:'cards-grid', bins:'#screen-game .bin', clone:'drag-clone', timer:'timer', progress:'progress-fill', screen:'game', max:250},
    reverse: {data:REVERSE_DATA, time:60, grid:'reverse-cards-grid', bins:'#screen-reverse .bin', clone:'drag-clone-r', timer:'timer-r', progress:'progress-fill-r', screen:'reverse', max:REVERSE_DATA.length*10}
};
// СОСТОЯНИЕ ИГРЫ 
let currentMode='normal', draggedCard=null, timerId=null;
let state={score:0,mistakes:0,correct:0,remaining:0,errors:[],stats:{public:0,friends:0,private:0}};
const $=id=>document.getElementById(id);
const screens=['start','game','reverse','result','profile','review','memo'].reduce((o,n)=>{o[n]=$('screen-'+n);return o;},{});
function showScreen(name){Object.values(screens).forEach(s=>s.classList.remove('active'));screens[name].classList.add('active');}
function binName(t){return {public:'Публично',friends:'Друзья',private:'Приватно',valuable:'Ценная',useless:'Не представляет интереса',timeout:'Время вышло'}[t]||t;}
function shuffle(arr){return [...arr].sort(()=>Math.random()-0.5);}

// Склонение слов (1 карточка, 2 карточки, 5 карточек) 
function getCardWord(num, forms) {
    const n = Math.abs(num) % 100;
    const n1 = n % 10;
    if (n > 10 && n < 20) return forms[2];
    if (n1 > 1 && n1 < 5) return forms[1];
    if (n1 === 1) return forms[0];
    return forms[2];
}
// ЛОГИКА ИГРЫ
function startMode(mode){
    currentMode=mode; const cfg=MODES[mode];
    state={score:0,mistakes:0,correct:0,remaining:cfg.data.length,errors:[],stats:{public:0,friends:0,private:0}};
    $(cfg.grid).innerHTML='';
    document.querySelectorAll(cfg.bins).forEach(b=>{b.querySelector('.bin-counter').textContent='0';b.querySelectorAll('.data-card').forEach(c=>c.remove());});
    shuffle(cfg.data).forEach((item,i)=>{
        const card=document.createElement('div');
        card.className='data-card'; card.textContent=item.text;
        card.dataset.type=mode==='normal'?item.type:(item.valuable?'valuable':'useless');
        card.dataset.item=JSON.stringify(item); card.style.animationDelay=(i*0.04)+'s';
        card.addEventListener('mousedown',e=>dragStart(e,item,card));
        card.addEventListener('touchstart',e=>dragStart(e,item,card),{passive:false});
        $(cfg.grid).appendChild(card);
    });
    updateHUD(); startTimer(cfg); showScreen(cfg.screen);
}
function startTimer(cfg){
    clearInterval(timerId); let t=cfg.time; const el=$(cfg.timer); if(!el)return;
    el.textContent=t; el.classList.remove('urgent');
    timerId=setInterval(()=>{t--;el.textContent=t;if(t<=20)el.classList.add('urgent');if(t<=0){clearInterval(timerId);finish();}},1000);
}
function updateHUD(){
    const cfg=MODES[currentMode];
    if(currentMode==='normal'){$('score').textContent=state.score;$('remaining').textContent=state.remaining;$('mistakes').textContent=state.mistakes;}
    else{$('stolen').textContent=state.correct;$('mistakes-r').textContent=state.mistakes;}
    $(cfg.progress).style.width=((cfg.data.length-state.remaining)/cfg.data.length*100)+'%';
}

// DRAG AND DROP
function dragStart(e,item,card){
    e.preventDefault(); if(card.classList.contains('correct'))return;
    draggedCard={card,item}; const c=e.touches?e.touches[0]:e;
    const ghost=$(MODES[currentMode].clone);
    ghost.textContent=card.textContent; ghost.classList.add('active');
    ghost.style.left=c.clientX+'px'; ghost.style.top=c.clientY+'px';
    card.classList.add('dragging'); card.style.opacity='0.3';
    
    const move=ev=>{ev.preventDefault();const p=ev.touches?ev.touches[0]:ev;ghost.style.left=p.clientX+'px';ghost.style.top=p.clientY+'px';highlight(p.clientX,p.clientY,ghost);};
    const end=ev=>{ev.preventDefault();const p=ev.changedTouches?ev.changedTouches[0]:ev;
        document.removeEventListener('mousemove',move);document.removeEventListener('mouseup',end);
        document.removeEventListener('touchmove',move);document.removeEventListener('touchend',end);
        ghost.classList.remove('active');card.classList.remove('dragging');card.style.opacity='1';
        document.querySelectorAll(MODES[currentMode].bins).forEach(b=>b.classList.remove('highlight','drag-over'));
        ghost.style.display='none';const bin=document.elementFromPoint(p.clientX,p.clientY)?.closest('.bin');ghost.style.display='';
        if(bin)validate(bin,item,card); draggedCard=null;
    };
    document.addEventListener('mousemove',move);document.addEventListener('mouseup',end);
    document.addEventListener('touchmove',move,{passive:false});document.addEventListener('touchend',end);
}

function highlight(x,y,ghost){
    const bins=document.querySelectorAll(MODES[currentMode].bins);bins.forEach(b=>b.classList.remove('highlight','drag-over'));
    ghost.style.display='none';const bin=document.elementFromPoint(x,y)?.closest('.bin');ghost.style.display='';
    if(bin)bin.classList.add('highlight','drag-over');
}

function validate(bin,item,card){
    const binType=bin.dataset.type;
    const isRight=currentMode==='normal'?item.type===binType:(item.valuable?binType==='valuable':binType==='useless');
    if(isRight){
        state.score+=10;state.correct++;state.remaining--;
        if(currentMode==='normal'&&item.type)state.stats[item.type]=(state.stats[item.type]||0)+1;
        card.classList.add('correct');card.style.pointerEvents='none';bin.appendChild(card);
        bin.querySelector('.bin-counter').textContent++; updateHUD();
        if(state.remaining===0){clearInterval(timerId);confetti();setTimeout(finish,400);}
    }else{
        state.mistakes++;state.score=Math.max(0,state.score-5);
        card.classList.add('wrong');setTimeout(()=>card.classList.remove('wrong'),500);
        state.errors.push({item,wrong:binType});updateHUD();
    }
}

// КОНФЕТТИ
function confetti(){
    const colors=['#10b981','#3b82f6','#f59e0b','#ef4444','#8b5cf6'];
    for(let i=0;i<60;i++){const c=document.createElement('div');
        c.style.cssText=`position:fixed;width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;background:${colors[Math.floor(Math.random()*5)]};left:${Math.random()*100}vw;top:-10px;border-radius:${Math.random()>.5?'50%':'2px'};z-index:9999;pointer-events:none;animation:confettiFall ${2+Math.random()*2}s linear forwards`;
        document.body.appendChild(c);setTimeout(()=>c.remove(),4500);}
}
const st=document.createElement('style');st.textContent='@keyframes confettiFall{0%{transform:translateY(0) rotate(0);opacity:1}100%{transform:translateY(100vh) rotate(720deg);opacity:0}}';document.head.appendChild(st);

// ФИНАЛ
function finish(){
    const cfg=MODES[currentMode]; const acc=Math.round(state.correct/(state.correct+state.mistakes)*100)||0;
    $('final-score').textContent=state.score;$('max-score').textContent='/ '+cfg.max;
    $('stat-correct').textContent=state.correct;$('stat-wrong').textContent=state.mistakes;$('stat-acc').textContent=acc+'%';
    let title,msg;
    if(currentMode==='normal'){
        if(acc===100){title='Безупречно!';msg='Ни одной ошибки! Ты идеально разобрался во всех 25 карточках.';}
        else if(acc>=90){title='Отлично!';msg='Ты почти идеален — эксперт по цифровой безопасности.';}
        else if(acc>=70){title='Хорошо!';msg='Ты знаешь основы, но есть куда расти.';}
        else if(acc>=50){title='Неплохо';msg='Прочитай памятку и попробуй ещё раз.';}
        else{title='Нужно учиться';msg='Обязательно прочитай памятку по безопасности!';}
        const best=localStorage.getItem('privacyBestScore')||0;
        if(state.score>best){localStorage.setItem('privacyBestScore',state.score);$('best-score').textContent=state.score;}
    }else{
        if(acc===100){title='Мастер-взломщик!';msg='Ты нашёл ВСЕ ценные данные без единой ошибки.';}
        else if(acc>=90){title='Опасный мошенник!';msg='Ты нашёл почти все ценные данные.';}
        else if(acc>=70){title='Хороший результат';msg='Ты понимаешь, что ценно для мошенников.';}
        else if(acc>=50){title='Неплохо';msg='Но некоторые данные ты недооценил.';}
        else{title='Нужно учиться';msg='Ты не понимаешь, какие данные опасны.';}
    }
    $('result-title').textContent=title;$('result-message').textContent=msg;showScreen('result');
}

// ЭКРАН ПРОФИЛЯ (с правильным склонением и персональными рекомендациями)
$('btn-profile').addEventListener('click', () => {
    const allItems = currentMode === 'normal' ? DATA_ITEMS : REVERSE_DATA;
    
    let totalPublic=0,totalFriends=0,totalPrivate=0,totalValuable=0,totalUseless=0;
    allItems.forEach(item => {
        if(currentMode==='normal'){
            if(item.type==='public')totalPublic++;
            else if(item.type==='friends')totalFriends++;
            else if(item.type==='private')totalPrivate++;
        }else{
            if(item.valuable)totalValuable++;
            else totalUseless++;
        }
    });

    let correctPublic=0,correctFriends=0,correctPrivate=0,correctValuable=0,correctUseless=0;
    document.querySelectorAll('#screen-game .bin[data-type="public"] .data-card.correct').forEach(()=>correctPublic++);
    document.querySelectorAll('#screen-game .bin[data-type="friends"] .data-card.correct').forEach(()=>correctFriends++);
    document.querySelectorAll('#screen-game .bin[data-type="private"] .data-card.correct').forEach(()=>correctPrivate++);
    document.querySelectorAll('#screen-reverse .bin[data-type="valuable"] .data-card.correct').forEach(()=>correctValuable++);
    document.querySelectorAll('#screen-reverse .bin[data-type="useless"] .data-card.correct').forEach(()=>correctUseless++);
    
    const acc=Math.round(state.correct/(state.correct+state.mistakes)*100)||0;
    if(currentMode==='normal'){
        $('profile-public').textContent=`${correctPublic}/${totalPublic}`;
        $('profile-friends').textContent=`${correctFriends}/${totalFriends}`;
        $('profile-private').textContent=`${correctPrivate}/${totalPrivate}`;
    }else{
        $('profile-public').textContent=`${correctValuable}/${totalValuable}`;
        $('profile-friends').textContent=`${correctUseless}/${totalUseless}`;
        $('profile-private').textContent=`${acc}%`;
    }
    
    let badge,summary;
    if(acc===100){badge=currentMode==='normal'?'Хранитель данных':'Мастер-взломщик';summary=currentMode==='normal'?'Твой цифровой след под надёжной защитой.':'Ты нашёл ВСЕ ценные данные.';}
    else if(acc>=90){badge=currentMode==='normal'?'Осознанный пользователь':'Опасный мошенник';summary=currentMode==='normal'?'Ты хорошо понимаешь риски, но иногда недооцениваешь чувствительность данных.':'Ты нашёл почти все ценные данные.';}
    else if(acc>=70){badge=currentMode==='normal'?'Ученик приватности':'Начинающий аналитик';summary=currentMode==='normal'?'Знаешь основы, но стоит внимательнее относиться к геолокации и документам.':'Понимаешь, что ценно для мошенников.';}
    else if(acc>=50){badge='Открытый профиль';summary='Ты слишком легко делишься данными. Прочитай памятку!';}
    else{badge='Начинающий';summary='Твой цифровой профиль уязвим. Изучи памятку и пройди игру снова.';}
    $('profile-badge').textContent=badge;$('profile-summary').textContent=summary;
    
    // ПЕРСОНАЛЬНЫЕ РЕКОМЕНДАЦИИ
    const recs=[];
    const wrongPublic=state.errors.filter(e=>e.wrong==='public').length;
    const wrongFriends=state.errors.filter(e=>e.wrong==='friends').length;
    const wrongPrivate=state.errors.filter(e=>e.wrong==='private').length;
    const wrongValuable=state.errors.filter(e=>e.wrong==='valuable').length;
    const wrongUseless=state.errors.filter(e=>e.wrong==='useless').length;
    
    if(currentMode==='normal'){
        if(wrongPublic>0)recs.push(`Ты опубликовал ${wrongPublic} ${getCardWord(wrongPublic,['приватную карточку','приватные карточки','приватных карточек'])}. Документы и адреса — никогда в сеть.`);
        if(wrongFriends>0)recs.push(`${wrongFriends} ${getCardWord(wrongFriends,['карточка для друзей стала','карточки для друзей стали','карточек для друзей стали'])} публичными. Секреты — только близким.`);
        if(wrongPrivate>0)recs.push(`Ты спрятал ${wrongPrivate} ${getCardWord(wrongPrivate,['безопасную карточку','безопасные карточки','безопасных карточек'])}. Хобби и рецепты можно публиковать.`);
        if(state.errors.length===0)recs.push('Отлично! Продолжай осознанно относиться к своим данным.');
    }else{
        if(wrongValuable>0)recs.push(`Ты пропустил ${wrongValuable} ${getCardWord(wrongValuable,['ценную карточку','ценные карточки','ценных карточек'])}. Мошенник бы их точно нашёл!`);
        if(wrongUseless>0)recs.push(`Ты отметил ${wrongUseless} ${getCardWord(wrongUseless,['безобидный факт как','безобидных факта как','безобидных фактов как'])} ценные.`);
        if(state.errors.length===0)recs.push('Идеально! Ты мыслишь как настоящий мошенник.');
    }
    if(!recs.length)recs.push('Пройди игру ещё раз для персональных рекомендаций.');
    $('profile-recs').innerHTML=recs.map(r=>`<li>${r}</li>`).join('');showScreen('profile');
});

// РАЗБОР ОШИБОК
$('btn-review').addEventListener('click',()=>{
    const list=$('review-list');list.innerHTML='';
    $('mode-badge').textContent=currentMode==='normal'?'Режим: Защитник':'Режим: Мошенник';
    if(!state.errors.length){list.innerHTML='<p style="text-align:center;padding:40px;font-size:20px;color:#fff;font-weight:700;">Ошибок нет! Идеальная игра!</p>';}
    else state.errors.forEach(e=>{
        const d=document.createElement('div');d.className='rev-item';
        const correctBinName=currentMode==='normal'?binName(e.item.type):(e.item.valuable?'Ценная':'Не представляет интереса');
        d.innerHTML=`<div class="rev-text">${e.item.text}</div><div class="rev-wrong">Твой выбор: ${binName(e.wrong)}</div><div class="rev-correct">Правильно: ${correctBinName}</div><div class="rev-exp">Пояснение: ${e.item.explanation}</div>`;
        list.appendChild(d);
    });showScreen('review');
});

// НАВИГАЦИЯ
document.querySelectorAll('.mode-btn').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.mode-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');currentMode=b.dataset.mode;}));
$('btn-start').addEventListener('click',()=>startMode(currentMode));
$('btn-memo-start').addEventListener('click',()=>showScreen('memo'));
$('btn-memo').addEventListener('click',()=>showScreen('memo'));
$('btn-restart').addEventListener('click',()=>startMode(currentMode));
$('btn-back').addEventListener('click',()=>{clearInterval(timerId);if(confirm('Выйти из игры? Прогресс будет потерян.'))showScreen('start');});
$('btn-back-reverse').addEventListener('click',()=>{clearInterval(timerId);if(confirm('Выйти из игры? Прогресс будет потерян.'))showScreen('start');});
$('btn-close-review').addEventListener('click',()=>showScreen('result'));
$('btn-back-res').addEventListener('click',()=>showScreen('result'));
$('btn-close-profile').addEventListener('click',()=>showScreen('result'));
$('btn-back-from-profile').addEventListener('click',()=>showScreen('result'));
$('btn-close-memo').addEventListener('click',()=>showScreen('start'));
$('btn-back-memo').addEventListener('click',()=>showScreen('start'));
window.addEventListener('load',()=>$('best-score').textContent=localStorage.getItem('privacyBestScore')||0);