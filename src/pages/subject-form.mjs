import { escapeSubjectText } from '../subject-view.mjs';

export function renderSubjectForm(discipline) {
  const value = field => escapeSubjectText(discipline?.[field]);
  return `<a href="${discipline ? '#/subject/' + encodeURIComponent(discipline.id) : '#/'}" class="back">‹ Назад</a>
    <section class="subject-form-panel">
      <p class="kicker">КАТАЛОГ ДИСЦИПЛИН</p>
      <h1>${discipline ? 'Редактировать дисциплину' : 'Добавить дисциплину'}</h1>
      <p>Поля доступны для ввода. Сохранение будет добавлено в лабораторной работе № 6.</p>
      <form id="subject-editor">
        <label for="edit-title">Название</label>
        <input id="edit-title" name="title" class="form-control" value="${value('title')}">
        <label for="edit-faculty">Факультет</label>
        <input id="edit-faculty" name="faculty" class="form-control" value="${value('faculty')}">
        <label for="edit-summary">Описание</label>
        <textarea id="edit-summary" name="summary" class="form-control" rows="5">${value('summary')}</textarea>
      </form>
    </section>`;
}
