// Глубокое сравнение учебных данных, включая циклические ссылки.
export function isEqual(left, right, pairs = new WeakMap()) {
  if (Object.is(left, right)) return true;
  if (!left || !right || typeof left !== 'object' || typeof right !== 'object') return false;
  if (Object.getPrototypeOf(left) !== Object.getPrototypeOf(right)) return false;
  if (left instanceof Date) return Object.is(left.getTime(), right.getTime());
  if (left instanceof RegExp) return left.source === right.source && left.flags === right.flags;
  if (Array.isArray(left) && left.length !== right.length) return false;
  if (pairs.has(left)) return pairs.get(left) === right;
  pairs.set(left, right);
  const keys = Reflect.ownKeys(left);
  const same = keys.length === Reflect.ownKeys(right).length && keys.every(key =>
    Object.hasOwn(right, key) && isEqual(left[key], right[key], pairs));
  pairs.delete(left);
  return same;
}

// Стек итераторов позволяет обходить модули любой глубины без рекурсии.
export function flatten(subjectModules) {
  const topics = [];
  const iterators = [subjectModules.values()];
  while (iterators.length) {
    const next = iterators.at(-1).next();
    if (next.done) iterators.pop();
    else if (Array.isArray(next.value)) iterators.push(next.value.values());
    else topics.push(next.value);
  }
  return topics;
}

export function subjectWorkshop(subject, catalog) {
  const keywords = subject.keywords.split(/,| и /).map(word => word.trim());
  const modules = [subject.title, [keywords, ['Практическое задание']]];
  const options = catalog.subjects.map(item => {
    const option = document.createElement('option');
    option.value = item.id;
    option.textContent = item.title + (item.copy ? ' · копия' : '');
    return option;
  });
  const panel = document.createElement('section');
  panel.className = 'workshop';
  panel.innerHTML = `<h2>Учебная программа</h2><p>Разделы, темы и практика</p>
    <pre class="module-tree"></pre><button class="action flatten">Развернуть в список</button>
    <ol></ol><h2>Сравнение программ</h2><label>Вторая дисциплина <select></select></label>
    <button class="action compare">Сравнить</button><p role="status"></p>`;
  panel.querySelector('pre').textContent = JSON.stringify(modules, null, 2);
  panel.querySelector('select').append(...options);
  panel.querySelector('.flatten').onclick = () => {
    panel.querySelector('ol').replaceChildren(...flatten(modules).map(topic => {
      const row = document.createElement('li');
      row.textContent = topic;
      return row;
    }));
  };
  const program = item => ({faculty:item.faculty, title:item.title, lessons:[item.keywords, {practice:item.practice, answer:item.answer}]});
  panel.querySelector('.compare').onclick = () => {
    const other = catalog.subjects.find(item => item.id === panel.querySelector('select').value);
    panel.querySelector('[role=status]').textContent = isEqual(program(subject),program(other))
      ? 'Программы совпадают' : 'Программы различаются';
  };
  return panel;
}
