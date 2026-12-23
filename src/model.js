import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { randomUUID } from 'node:crypto';

const file = new URL('../data/subjects.json', import.meta.url);
const pending = new URL('../data/subjects.tmp', import.meta.url);
const fields = ['title', 'faculty', 'summary'];
export function listSubjects() {
  return JSON.parse(readFileSync(file, 'utf8'));
}
function save(subjects) {
  writeFileSync(pending, JSON.stringify(subjects, null, 2) + '\n');
  renameSync(pending, file);
}
export function validate(body, partial = false) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return false;
  const keys = Object.keys(body);
  return keys.length > 0 && (partial || fields.every(key => keys.includes(key))) &&
    keys.every(key => fields.includes(key) && typeof body[key] === 'string' && body[key].trim());
}
function clean(body) {
  return Object.fromEntries(Object.entries(body).map(([key, value]) => [key, value.trim()]));
}
export function addSubject(body) {
  const subjects = listSubjects();
  const subject = { id: randomUUID(), ...clean(body) };
  subjects.push(subject);
  save(subjects);
  return subject;
}
export function changeSubject(id, patch) {
  const subjects = listSubjects();
  const index = subjects.findIndex(subject => subject.id === id);
  if (index < 0) return null;
  const subject = subjects[index];
  if (patch) Object.assign(subject, clean(patch));
  else subjects.splice(index, 1);
  save(subjects);
  return subject;
}
