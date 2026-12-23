import { subjectExtras } from './subject-extras.mjs';

export const subjectTracks = new Map([
  ['ФН', 'Фундаментальные науки'],
  ['ИУ', 'Информатика и системы управления'],
  ['ИБМ', 'Инженерный бизнес и менеджмент']
]);
const extrasById = new Map(subjectExtras.map(discipline => [discipline.id, discipline]));
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapeSubjectText = value => String(value ?? '').replace(/[&<>"']/g, char => entities[char]);

export function subjectView(discipline) {
  const extra = extrasById.get(discipline.id);
  const knownTrack = [...subjectTracks].find(([, faculty]) => faculty === discipline.faculty);
  return {
    id: encodeURIComponent(discipline.id),
    title: escapeSubjectText(discipline.title),
    faculty: escapeSubjectText(discipline.faculty),
    summary: escapeSubjectText(discipline.summary),
    track: knownTrack?.[0] ?? 'МГТУ',
    art: extra ? `assets/${extra.art}.png` : 'assets/university.jpg',
    keywords: escapeSubjectText(extra?.keywords),
    practice: escapeSubjectText(extra?.practice),
    answer: escapeSubjectText(extra?.answer)
  };
}
