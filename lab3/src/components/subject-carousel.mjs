export function subjectCarousel(subjects){
 const highlights=subjects.slice(0,3);
 if(!highlights.length)return '';
 return `<section class="carousel slide" id="featured" aria-label="Карусель дисциплин"><div class="carousel-inner">${highlights.map((s,i)=>`<div class="carousel-item ${i===0?'active':''}"><div class="hero"><div class="hero-text"><span class="kicker">УЧЕБНАЯ ДИСЦИПЛИНА &nbsp; / &nbsp; ${s.track.toUpperCase()}</span><h2>${s.title}</h2><p>${s.summary}</p><a class="hero-link" href="#/subject/${s.id}">О дисциплине</a></div><img src="assets/${s.art}.png" alt=""></div></div>`).join('')}</div>${highlights.length>1?`<div class="slide-nav"><button data-bs-target="#featured" data-bs-slide="prev" aria-label="Предыдущая дисциплина">‹</button><button data-bs-target="#featured" data-bs-slide="next" aria-label="Следующая дисциплина">›</button></div>`:''}</section>`;
}
