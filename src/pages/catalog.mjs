import { subjectCard } from '../components/subject-card.mjs';
import { subjectCarousel } from '../components/subject-carousel.mjs';
import { escapeSubjectText, subjectTracks, subjectView } from '../subject-view.mjs';

export function renderCatalog(filters) {
  return `<section class="university"><p class="kicker">Образование</p><h1>Дисциплины Бауманки</h1>
    <p>Каталог учебных дисциплин МГТУ им. Н. Э. Баумана.</p></section>
    <div id="subject-highlights"></div>
    <section class="program"><div class="section-head"><div><p class="kicker">УЧЕБНЫЕ ПРЕДМЕТЫ</p><h2>Каталог дисциплин</h2></div>
    <a class="action" href="#/new">＋ Добавить дисциплину</a></div>
    <form id="subject-search" class="subject-filters">
      <label>Название дисциплины<input class="form-control" id="subject-title" name="title" type="search" value="${escapeSubjectText(filters.title)}" placeholder="Например, статистика"></label>
      <label>Факультет<select class="form-select" id="subject-faculty" name="faculty">
      <option value="">Все факультеты</option>${[...subjectTracks].map(([track, faculty]) =>
        `<option value="${faculty}" ${filters.faculty === faculty ? 'selected' : ''}>${track} · ${faculty}</option>`).join('')}</select></label>
      <label>Карточек на странице<input class="form-control" id="subject-limit" type="number" min="1" max="100" step="1" value="${filters.limit}"></label>
      <button class="btn btn-primary" type="submit">Найти</button>
    </form>
    <div id="subject-results" aria-live="polite"></div></section>`;
}

export function renderSubjectResults(disciplines, limit) {
  const visible = disciplines.slice(0, limit).map(subjectView);
  return `<p class="subject-count">Показано: ${visible.length} из ${disciplines.length}</p>
    ${visible.length ? `<div class="grid">${visible.map(subjectCard).join('')}</div>` :
      '<div class="empty"><h3>Дисциплины не найдены</h3></div>'}`;
}

export function renderHighlights(disciplines) {
  return subjectCarousel(disciplines.map(subjectView));
}
