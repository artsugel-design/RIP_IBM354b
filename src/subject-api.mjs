const subjectApiPath = '/api/subjects';
const resourcePath = id => subjectApiPath + '/' + encodeURIComponent(id);

export class SubjectRequestError extends Error {
  constructor(status, message) {
    super(message || 'Ошибка API');
    this.status = status;
  }
}

async function requestSubjectJson(subjectPath, { method = 'GET', signal, discipline } = {}) {
  const options = { method, signal, headers: { Accept: 'application/json' } };
  if (discipline !== undefined) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(discipline);
  }
  const response = await fetch(subjectPath, options);
  if (!response.ok) {
    const details = await response.json().catch(() => null);
    throw new SubjectRequestError(response.status, details?.error);
  }
  if (response.status === 204) return null;
  return response.json();
}

export function getDisciplines({ title, faculty }, signal) {
  const params = new URLSearchParams();
  if (title.trim()) params.set('title', title.trim());
  if (faculty) params.set('faculty', faculty);
  const query = params.toString();
  return requestSubjectJson(subjectApiPath + (query ? '?' + query : ''), { signal });
}

export const getDiscipline = (id, signal) => requestSubjectJson(resourcePath(id), { signal });
export const addDiscipline = discipline => requestSubjectJson(subjectApiPath, { method: 'POST', discipline });
export const editDiscipline = (id, discipline) => requestSubjectJson(resourcePath(id), { method: 'PATCH', discipline });
export const removeDiscipline = id => requestSubjectJson(resourcePath(id), { method: 'DELETE' });
