import { Router } from 'express';
import { listSubjects, addSubject, changeSubject, validate } from './model.js';

export const subjectsRouter = Router();
const missing = res => res.status(404).json({error: 'Дисциплина не найдена'});
const invalid = res => res.status(400).json({error: 'Проверьте поля title, faculty, summary. Значения должны быть непустыми строками.'});

subjectsRouter.get('/', (req, res) => {
  const {title = '', faculty = ''} = req.query;
  if (typeof title !== 'string' || typeof faculty !== 'string') return invalid(res);
  res.json(listSubjects().filter(subject =>
    subject.title.toLowerCase().includes(title.trim().toLowerCase()) &&
    (!faculty.trim() || subject.faculty.toLowerCase() === faculty.trim().toLowerCase())
  ));
});
subjectsRouter.get('/:id', (req, res) => {
  const subject = listSubjects().find(item => item.id === req.params.id);
  return subject ? res.json(subject) : missing(res);
});
subjectsRouter.post('/', (req, res) => {
  if (!validate(req.body)) return invalid(res);
  const subject = addSubject(req.body);
  res.location('/api/subjects/' + subject.id).status(201).json(subject);
});
subjectsRouter.patch('/:id', (req, res) => {
  if (!validate(req.body, true)) return invalid(res);
  const subject = changeSubject(req.params.id, req.body);
  return subject ? res.json(subject) : missing(res);
});
subjectsRouter.delete('/:id', (req, res) => {
  return changeSubject(req.params.id) ? res.status(204).end() : missing(res);
});
