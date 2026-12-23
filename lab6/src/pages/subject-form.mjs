import { escapeSubjectText } from '../subject-view.mjs';

export function renderSubjectForm(discipline) {
  const value = field => escapeSubjectText(discipline?.[field]);
  return `<a href="${discipline ? '#/subject/' + encodeURIComponent(discipline.id) : '#/'}" class="back">‹ Назад</a>
    <section class="subject-form-panel">
      <p class="kicker">КАТАЛОГ ДИСЦИПЛИН</p>
      <h1>${discipline ? 'Редактировать дисциплину' : 'Добавить дисциплину'}</h1>
      <form id="subject-editor">
        <label for="edit-title">Название</label>
        <input id="edit-title" name="title" class="form-control" maxlength="160" required value="${value('title')}">
        <label for="edit-faculty">Факультет</label>
        <input id="edit-faculty" name="faculty" class="form-control" maxlength="160" required value="${value('faculty')}">
        <label for="edit-summary">Описание</label>
        <textarea id="edit-summary" name="summary" class="form-control" maxlength="2000" rows="5" required>${value('summary')}</textarea>
        <div class="subject-form-actions"><button type="submit" class="btn btn-primary">Сохранить</button>
        <a class="btn btn-outline-secondary" href="${discipline ? '#/subject/' + encodeURIComponent(discipline.id) : '#/'}">Отмена</a></div>
        <p class="subject-feedback" role="status"></p>
      </form>
    </section>`;
}
