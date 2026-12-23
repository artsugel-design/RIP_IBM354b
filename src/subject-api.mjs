const subjectApiUrl = 'http://127.0.0.1:3000/api/subjects';

function getSubjectJson(subjectUrl, done) {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', subjectUrl, true);
  xhr.responseType = 'json';
  xhr.timeout = 8000;
  xhr.addEventListener('load', () => {
    if (xhr.status >= 200 && xhr.status < 300 && xhr.response !== null) {
      done(null, xhr.response);
    } else {
      done({ status: xhr.status });
    }
  });
  xhr.addEventListener('error', () => done({ status: 0 }));
  xhr.addEventListener('timeout', () => done({ status: 0, timeout: true }));
  xhr.send();
  return xhr;
}

export function getDisciplines({ title, faculty }, done) {
  const url = new URL(subjectApiUrl);
  if (title.trim()) url.searchParams.set('title', title.trim());
  if (faculty) url.searchParams.set('faculty', faculty);
  return getSubjectJson(url, done);
}

export function getDiscipline(subjectId, done) {
  return getSubjectJson(subjectApiUrl + '/' + encodeURIComponent(subjectId), done);
}
