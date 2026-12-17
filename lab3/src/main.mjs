import {SubjectCatalog} from './subjects.mjs';
import {renderCatalog} from './pages/catalog.mjs';
import {renderSubject} from './pages/subject.mjs';
const catalog=new SubjectCatalog();
const subjectApp=document.querySelector('#subject-app');
let activeTrack='Все';
function showSubjects(){
 const oldCarousel=document.querySelector('#featured');
 if(oldCarousel)bootstrap.Carousel.getInstance(oldCarousel)?.dispose();
 const id=location.hash.match(/^#\/subject\/([\w-]+)$/)?.[1];
 const discipline=catalog.subjects.find(item=>item.id===id);
 subjectApp.innerHTML=discipline?renderSubject(discipline):renderCatalog(catalog,activeTrack);
 document.title=(discipline?discipline.title:'Каталог дисциплин')+' — МГТУ им. Н. Э. Баумана';
}
subjectApp.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button)return;
 let message='';
 if(button.dataset.track)activeTrack=button.dataset.track;
 else if(button.id==='duplicate'){catalog.duplicateFirst();activeTrack='Все';message='Копия первой карточки добавлена в конец каталога';}
 else if(button.dataset.remove){catalog.remove(button.dataset.remove);message='Карточка удалена';}
 else if(button.id==='restore'){catalog.reset();activeTrack='Все';}
 else return;
 showSubjects();
 document.querySelector('#notice').textContent=message;
});
window.addEventListener('hashchange',()=>{showSubjects();window.scrollTo(0,0);});
showSubjects();
