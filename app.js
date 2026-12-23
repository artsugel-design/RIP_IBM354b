'use strict';
(()=>{
const subjectData = [
  {
    "id": "calculus",
    "track": "ФН",
    "faculty": "Фундаментальные науки",
    "title": "Математический анализ",
    "summary": "Производная измеряет изменение функции в точке. Геометрически это угловой коэффициент касательной к графику.",
    "keywords": "Пределы и производные",
    "practice": "Для функции f(x) = x² составьте уравнение касательной в точке x = 2.",
    "answer": "Производная равна 2x. При x = 2 наклон равен 4, а точка касания имеет координаты (2, 4). Ответ: y = 4x − 4.",
    "art": "calculus"
  },
  {
    "id": "algorithms",
    "track": "ИУ",
    "faculty": "Информатика и системы управления",
    "title": "Алгоритмы и структуры данных",
    "summary": "Выбор структуры данных влияет на скорость поиска. Сравните последовательный просмотр и двоичный поиск в упорядоченном массиве.",
    "keywords": "Массивы и двоичный поиск",
    "practice": "Найдите 19 в массиве [2, 5, 8, 11, 14, 19, 23] двоичным поиском.",
    "answer": "Первое сравнение с 11 оставляет правую часть. Её средний элемент — 19. Получилось два сравнения.",
    "art": "algorithms"
  },
  {
    "id": "stats",
    "track": "ИБМ",
    "faculty": "Инженерный бизнес и менеджмент",
    "title": "Прикладная статистика",
    "summary": "Как одно большое наблюдение влияет на среднее и медиану? Разберите небольшой набор измерений и сравните две оценки центра.",
    "keywords": "Среднее и медиана",
    "practice": "Время выполнения заказов в минутах: 8, 9, 10, 11, 22. Найдите среднее и медиану.",
    "answer": "Среднее равно 60 / 5 = 12 минут. Медиана — третье значение упорядоченного ряда, 10 минут.",
    "art": "stats"
  },
  {
    "id": "physics",
    "track": "ФН",
    "faculty": "Фундаментальные науки",
    "title": "Физика колебаний",
    "summary": "Гармоническое колебание описывают амплитудой, частотой и фазой. По графику движения можно определить период.",
    "keywords": "Период и частота",
    "practice": "Тело совершило 20 полных колебаний за 5 секунд. Чему равны частота и период?",
    "answer": "Частота равна 20 / 5 = 4 Гц. Период равен 1 / 4 = 0,25 секунды.",
    "art": "physics"
  },
  {
    "id": "databases",
    "track": "ИУ",
    "faculty": "Информатика и системы управления",
    "title": "Базы данных",
    "summary": "В реляционной модели записи связаны ключами. Разберитесь, как представить студентов, дисциплины и результаты экзамена.",
    "keywords": "Таблицы и внешние ключи",
    "practice": "Студент изучает несколько дисциплин. Каждую посещает много студентов. Как представить эту связь?",
    "answer": "Нужна промежуточная таблица с внешними ключами студента и дисциплины. Их пара может служить составным первичным ключом.",
    "art": "databases"
  },
  {
    "id": "process",
    "track": "ИБМ",
    "faculty": "Инженерный бизнес и менеджмент",
    "title": "Моделирование бизнес-процессов",
    "summary": "Схема процесса показывает последовательность операций и точки принятия решений. Рассмотрите согласование заявки.",
    "keywords": "Операции и ветвления",
    "practice": "Согласованная заявка уходит в работу, отклонённая возвращается автору. Как показать выбор пути?",
    "answer": "После проверки поставьте исключающий шлюз с двумя исходами: «согласована» и «на доработку».",
    "art": "process"
  }
];
class SubjectCatalog {
 constructor(){this.subjects=subjectData.map(subject=>({...subject}));this.nextId=1;}
 duplicateFirst(){const first=this.subjects[0];if(!first)return;this.subjects.push({...first,id:'copy-'+this.nextId++,copy:true});}
 remove(id){this.subjects=this.subjects.filter(subject=>subject.id!==id);}
 reset(){this.subjects=subjectData.map(subject=>({...subject}));}
}

function subjectCard(discipline){
 return `<article class="discipline"><a class="poster" href="#/subject/${discipline.id}" aria-label="Открыть: ${discipline.title}"><img src="assets/${discipline.art}.png" alt=""></a>
 <div class="card-body-inner"><div class="meta"><span>${discipline.track}</span><span>Дисциплина</span></div><h3><a href="#/subject/${discipline.id}">${discipline.title}${discipline.copy?' · копия':''}</a></h3><p>${discipline.faculty}</p><div class="card-end"><a href="#/subject/${discipline.id}">Подробнее</a><button data-remove="${discipline.id}" aria-label="Удалить карточку: ${discipline.title}">Удалить</button></div></div></article>`;
}

function subjectCarousel(subjects){
 const highlights=subjects.slice(0,3);
 if(!highlights.length)return '';
 return `<section class="carousel slide" id="featured" aria-label="Карусель дисциплин"><div class="carousel-inner">${highlights.map((s,i)=>`<div class="carousel-item ${i===0?'active':''}"><div class="hero"><div class="hero-text"><span class="kicker">УЧЕБНАЯ ДИСЦИПЛИНА &nbsp; / &nbsp; ${s.track.toUpperCase()}</span><h2>${s.title}</h2><p>${s.summary}</p><a class="hero-link" href="#/subject/${s.id}">О дисциплине</a></div><img src="assets/${s.art}.png" alt=""></div></div>`).join('')}</div>${highlights.length>1?`<div class="slide-nav"><button data-bs-target="#featured" data-bs-slide="prev" aria-label="Предыдущая дисциплина">‹</button><button data-bs-target="#featured" data-bs-slide="next" aria-label="Следующая дисциплина">›</button></div>`:''}</section>`;
}



function renderCatalog(catalog,track){
 const subjects=catalog.subjects.filter(s=>track==='Все'||s.track===track);
 return `<section class="university"><p class="kicker">Образование</p><h1>Дисциплины Бауманки</h1><p>Выберите факультет, изучите дисциплину и проверьте себя на практическом примере.</p></section>${subjectCarousel(catalog.subjects)}<section class="program"><div class="section-head"><div><p class="kicker">УЧЕБНЫЕ ПРЕДМЕТЫ</p><h2>Каталог дисциплин</h2></div><button class="action" id="duplicate" ${catalog.subjects.length?'':'disabled'}>＋ Копировать первую карточку</button></div><div class="filters" aria-label="Факультеты">${['Все','ФН','ИУ','ИБМ'].map(t=>`<button data-track="${t}" aria-pressed="${t===track}">${t}</button>`).join('')}<span>Показано: ${subjects.length}</span></div><div class="grid">${subjects.map(subjectCard).join('')}</div>${subjects.length?'':`<div class="empty"><h3>Дисциплины не найдены</h3>${catalog.subjects.length?'<button data-track="Все">Все факультеты</button>':'<button id="restore">Восстановить учебные данные</button>'}</div>`}</section>`;
}

function renderSubject(s){
 return `<a href="#/" class="back">‹ В каталог</a><article class="detail"><div class="detail-art"><img src="assets/${s.art}.png" alt=""></div><div class="detail-content"><span class="kicker">УЧЕБНАЯ ДИСЦИПЛИНА &nbsp; / &nbsp; ${s.track.toUpperCase()}</span><h1>${s.title}${s.copy?' · копия':''}</h1><p class="intro">${s.summary}</p><dl><div><dt>Факультет</dt><dd>${s.faculty}</dd></div><div><dt>Темы</dt><dd>${s.keywords}</dd></div></dl><h2>Проверь себя</h2><p>${s.practice}</p><details><summary>Показать разбор</summary><p>${s.answer}</p></details></div></article>`;
}




const catalog=new SubjectCatalog();
const subjectApp=document.querySelector('#subject-app');
let activeTrack='Все';
function showSubjects(){
 const oldCarousel=document.querySelector('#featured');
 if(oldCarousel)bootstrap.Carousel.getInstance(oldCarousel)?.dispose();
 const id=location.hash.match(/^#\/subject\/([\w-]+)$/)?.[1];
 const discipline=catalog.subjects.find(item=>item.id===id);
 subjectApp.innerHTML=discipline?renderSubject(discipline):renderCatalog(catalog,activeTrack);
 document.title=(discipline?discipline.title:'Каталог дисциплин')+' — МГТУ им. Н. Э. Баумана';
}
subjectApp.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button)return;
 let message='';
 if(button.dataset.track)activeTrack=button.dataset.track;
 else if(button.id==='duplicate'){catalog.duplicateFirst();activeTrack='Все';message='Копия первой карточки добавлена в конец каталога';}
 else if(button.dataset.remove){catalog.remove(button.dataset.remove);message='Карточка удалена';}
 else if(button.id==='restore'){catalog.reset();activeTrack='Все';}
 else return;
 showSubjects();
 document.querySelector('#notice').textContent=message;
});
window.addEventListener('hashchange',()=>{showSubjects();window.scrollTo(0,0);});
showSubjects();

})();
