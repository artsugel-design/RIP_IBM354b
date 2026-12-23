import { getDisciplines, getDiscipline } from './subject-api.mjs';
import { subjectView } from './subject-view.mjs';
import { renderCatalog, renderHighlights, renderSubjectResults } from './pages/catalog.mjs';
import { renderSubject } from './pages/subject.mjs';
import { renderSubjectForm } from './pages/subject-form.mjs';

const subjectApp = document.querySelector('#subject-app');
const filters = { title: '', faculty: '', limit: 6 };
let currentSubjectXhr;
let currentDisciplines = [];

function subjectError(error) {
  if (error?.status === 404) return 'Дисциплина не найдена.';
  if (error?.timeout) return 'API не ответил вовремя. Повторите запрос.';
  if (error?.status === 0) return 'Не удалось прочитать ответ API. Проверьте запуск ЛР № 4 и настройки CORS.';
  return error?.status >= 400 ? `API вернул ошибку HTTP ${error.status}.` : 'API вернул неожиданные данные.';
}

function disposeHighlights() {
  const highlights = document.querySelector('#featured');
  if (highlights) window.bootstrap?.Carousel.getInstance(highlights)?.dispose();
}

function showDisciplines() {
  document.querySelector('#subject-results').innerHTML = renderSubjectResults(currentDisciplines, filters.limit);
}

function requestDisciplines() {
  currentSubjectXhr?.abort();
  currentDisciplines = [];
  const target = document.querySelector('#subject-results');
  const highlights = document.querySelector('#subject-highlights');
  disposeHighlights();
  highlights.innerHTML = '';
  target.textContent = 'Загрузка дисциплин…';
  target.dataset.state = 'loading';
  currentSubjectXhr = getDisciplines(filters, (error, disciplines) => {
    if (error || !Array.isArray(disciplines)) {
      target.textContent = subjectError(error);
      target.dataset.state = 'error';
      return;
    }
    currentDisciplines = disciplines;
    highlights.innerHTML = renderHighlights(disciplines);
    showDisciplines();
    target.dataset.state = 'ready';
  });
}

function updateTitle(pageTitle) {
  document.title = pageTitle + ' · МГТУ им. Н. Э. Баумана';
}

function routeDiscipline() {
  currentSubjectXhr?.abort();
  disposeHighlights();
  const hash = location.hash || '#/';
  if (hash === '#/') {
    updateTitle('Каталог дисциплин');
    subjectApp.innerHTML = renderCatalog(filters);
    requestDisciplines();
    return;
  }
  if (hash === '#/new') {
    updateTitle('Добавить дисциплину');
    subjectApp.innerHTML = renderSubjectForm();
    return;
  }
  const route = hash.match(/^#\/(subject|edit)\/([^/]+)$/);
  let subjectId;
  try { subjectId = route && decodeURIComponent(route[2]); } catch { subjectId = null; }
  if (!subjectId) {
    updateTitle('Страница не найдена');
    subjectApp.innerHTML = '<p class="empty">Страница не найдена. <a href="#/">В каталог</a></p>';
    return;
  }
  subjectApp.innerHTML = '<a href="#/" class="back">‹ В каталог</a><p role="status">Загрузка дисциплины…</p>';
  currentSubjectXhr = getDiscipline(subjectId, (error, discipline) => {
    if (error || !discipline || typeof discipline.id !== 'string') {
      subjectApp.querySelector('p').textContent = subjectError(error);
      return;
    }
    updateTitle(route[1] === 'edit' ? 'Редактировать дисциплину' : discipline.title);
    subjectApp.innerHTML = route[1] === 'edit' ? renderSubjectForm(discipline) : renderSubject(subjectView(discipline));
  });
}

subjectApp.addEventListener('submit', event => {
  event.preventDefault();
  if (event.target.id !== 'subject-search') return;
  filters.title = document.querySelector('#subject-title').value;
  filters.faculty = document.querySelector('#subject-faculty').value;
  requestDisciplines();
});

subjectApp.addEventListener('change', event => {
  if (event.target.id === 'subject-faculty') document.querySelector('#subject-search').requestSubmit();
});
subjectApp.addEventListener('input', event => {
  if (event.target.id !== 'subject-limit' || !event.target.value || !event.target.validity.valid) return;
  filters.limit = event.target.valueAsNumber;
  if (document.querySelector('#subject-results').dataset.state === 'ready') showDisciplines();
});
window.addEventListener('hashchange', () => { routeDiscipline(); window.scrollTo(0, 0); });
routeDiscipline();
