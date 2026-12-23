import bootstrap from '../vendor/bootstrap.bundle.min.js';
import 'subject-styles';
import { getDisciplines, getDiscipline, addDiscipline, editDiscipline, removeDiscipline } from './subject-api.mjs';
import { subjectView } from './subject-view.mjs';
import { renderCatalog, renderHighlights, renderSubjectResults } from './pages/catalog.mjs';
import { renderSubject } from './pages/subject.mjs';
import { renderSubjectForm } from './pages/subject-form.mjs';

const subjectApp = document.querySelector('#subject-app');
const filters = { title: '', faculty: '', limit: 6 };
let subjectRead;
let currentDisciplines = [];
let routeRevision = 0;
let savedSubjectNotice = '';
let currentRoute = {};

function startSubjectRead() {
  subjectRead?.abort();
  subjectRead = new AbortController();
  return subjectRead;
}

function subjectError(error) {
  if (error?.status === 404) return 'Дисциплина не найдена.';
  if (error?.status === 400) return 'Проверьте название, факультет и описание.';
  if (error?.status) return `API вернул ошибку HTTP ${error.status}.`;
  if (error instanceof SyntaxError) return 'API вернул неожиданные данные.';
  return 'Не удалось прочитать ответ API. Проверьте запуск общего сервера.';
}

function disposeHighlights() {
  const highlights = document.querySelector('#featured');
  if (highlights) bootstrap.Carousel.getInstance(highlights)?.dispose();
}

function showDisciplines() {
  document.querySelector('#subject-results').innerHTML = renderSubjectResults(currentDisciplines, filters.limit);
}

async function loadDisciplines() {
  const controller = startSubjectRead();
  currentDisciplines = [];
  const target = document.querySelector('#subject-results');
  const highlights = document.querySelector('#subject-highlights');
  disposeHighlights();
  highlights.innerHTML = '';
  target.textContent = 'Загрузка дисциплин…';
  target.dataset.state = 'loading';
  try {
    const disciplines = await getDisciplines(filters, controller.signal);
    if (controller.signal.aborted) return;
    if (!Array.isArray(disciplines)) throw new SyntaxError();
    currentDisciplines = disciplines;
    highlights.innerHTML = renderHighlights(disciplines);
    showDisciplines();
    target.dataset.state = 'ready';
  } catch (error) {
    if (controller.signal.aborted) return;
    target.textContent = subjectError(error);
    target.dataset.state = 'error';
  }
}

function updateTitle(pageTitle) {
  document.title = pageTitle + ' · МГТУ им. Н. Э. Баумана';
}

async function routeDiscipline() {
  routeRevision++;
  subjectRead?.abort();
  disposeHighlights();
  currentRoute = {};
  const hash = location.hash || '#/';
  if (hash === '#/') {
    updateTitle('Каталог дисциплин');
    subjectApp.innerHTML = renderCatalog(filters);
    await loadDisciplines();
    return;
  }
  if (hash === '#/new') {
    currentRoute = { mode: 'new' };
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
  const controller = startSubjectRead();
  currentRoute = { mode: route[1], subjectId };
  subjectApp.innerHTML = '<a href="#/" class="back">‹ В каталог</a><p role="status">Загрузка дисциплины…</p>';
  try {
    const discipline = await getDiscipline(subjectId, controller.signal);
    if (controller.signal.aborted) return;
    if (!discipline || typeof discipline.id !== 'string') throw new SyntaxError();
    const editing = route[1] === 'edit';
    updateTitle(editing ? 'Редактировать дисциплину' : discipline.title);
    const notice = savedSubjectNotice === discipline.id ? 'Дисциплина сохранена.' : '';
    savedSubjectNotice = '';
    subjectApp.innerHTML = editing ? renderSubjectForm(discipline) : renderSubject(subjectView(discipline), notice);
  } catch (error) {
    if (controller.signal.aborted) return;
    subjectApp.querySelector('p').textContent = subjectError(error);
  }
}

async function saveSubjectForm(form) {
  const button = form.querySelector('button[type="submit"]');
  if (button.disabled) return;
  const feedback = form.querySelector('.subject-feedback');
  const data = new FormData(form);
  const discipline = Object.fromEntries(['title', 'faculty', 'summary'].map(field => [field, data.get(field).trim()]));
  if (Object.values(discipline).some(value => !value)) {
    feedback.dataset.state = 'error';
    feedback.textContent = 'Заполните все поля, не оставляя только пробелы.';
    return;
  }
  const revision = routeRevision;
  button.disabled = true;
  feedback.dataset.state = 'pending';
  feedback.textContent = 'Сохраняю…';
  try {
    const saved = currentRoute.mode === 'edit'
      ? await editDiscipline(currentRoute.subjectId, discipline)
      : await addDiscipline(discipline);
    if (routeRevision !== revision) return;
    savedSubjectNotice = saved.id;
    location.hash = '#/subject/' + encodeURIComponent(saved.id);
  } catch (error) {
    if (routeRevision !== revision) return;
    button.disabled = false;
    feedback.dataset.state = 'error';
    feedback.textContent = subjectError(error);
  }
}

subjectApp.addEventListener('submit', event => {
  event.preventDefault();
  if (event.target.id === 'subject-editor') {
    void saveSubjectForm(event.target);
  } else if (event.target.id === 'subject-search') {
    filters.title = document.querySelector('#subject-title').value;
    filters.faculty = document.querySelector('#subject-faculty').value;
    void loadDisciplines();
  }
});

subjectApp.addEventListener('click', async event => {
  const button = event.target.closest('#delete-subject');
  if (!button || button.disabled || !window.confirm('Удалить эту дисциплину из каталога?')) return;
  const feedback = subjectApp.querySelector('.subject-feedback');
  const revision = routeRevision;
  button.disabled = true;
  feedback.dataset.state = 'pending';
  feedback.textContent = 'Удаляю…';
  try {
    await removeDiscipline(currentRoute.subjectId);
    if (routeRevision === revision) location.hash = '#/';
  } catch (error) {
    if (routeRevision !== revision) return;
    button.disabled = false;
    feedback.dataset.state = 'error';
    feedback.textContent = subjectError(error);
  }
});
subjectApp.addEventListener('change', event => {
  if (event.target.id === 'subject-faculty') document.querySelector('#subject-search').requestSubmit();
});
subjectApp.addEventListener('input', event => {
  if (event.target.id !== 'subject-limit' || !event.target.value || !event.target.validity.valid) return;
  filters.limit = event.target.valueAsNumber;
  if (document.querySelector('#subject-results').dataset.state === 'ready') showDisciplines();
});
window.addEventListener('hashchange', () => { void routeDiscipline(); window.scrollTo(0, 0); });
void routeDiscipline();
