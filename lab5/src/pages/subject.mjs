export function renderSubject(s) {
  return `<a href="#/" class="back">‹ В каталог</a><article class="detail">
    <div class="detail-art"><img src="${s.art}" alt=""></div>
    <div class="detail-content"><span class="kicker">УЧЕБНАЯ ДИСЦИПЛИНА / ${s.track}</span>
    <h1>${s.title}</h1><p class="intro">${s.summary}</p>
    <dl><div><dt>Факультет</dt><dd>${s.faculty}</dd></div>${s.keywords ?
      `<div><dt>Темы</dt><dd>${s.keywords}</dd></div>` : ''}</dl>
    ${s.practice ? `<h2>Проверь себя</h2><p>${s.practice}</p><details><summary>Показать разбор</summary><p>${s.answer}</p></details>` : ''}
    <p><a class="btn btn-outline-primary" href="#/edit/${s.id}">Редактировать</a></p>
    </div></article>`;
}
