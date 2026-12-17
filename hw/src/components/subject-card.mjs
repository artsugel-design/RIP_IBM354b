export function subjectCard(discipline){
 return `<article class="discipline"><a class="poster" href="#/subject/${discipline.id}" aria-label="Открыть: ${discipline.title}"><img src="assets/${discipline.art}.png" alt=""></a>
 <div class="card-body-inner"><div class="meta"><span>${discipline.track}</span><span>Дисциплина</span></div><h3><a href="#/subject/${discipline.id}">${discipline.title}${discipline.copy?' · копия':''}</a></h3><p>${discipline.faculty}</p><div class="card-end"><a href="#/subject/${discipline.id}">Подробнее</a><button data-remove="${discipline.id}" aria-label="Удалить карточку: ${discipline.title}">Удалить</button></div></div></article>`;
}
