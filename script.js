const mainPanel=document.getElementById('mainPanel');
const sidebar=document.getElementById('sidebar');
const extra=document.getElementById('extraContent');
let added=0;
function addContent(){
  added++;
  const block=document.createElement('section');
  block.className='new-item';
  const h=document.createElement('h3');h.textContent=`Additional content ${added}`;
  const p=document.createElement('p');p.textContent='This section was added using JavaScript. HTML creates its elements, CSS styles them, and JavaScript adds them to the page without reloading.';
  const remove=document.createElement('button');remove.textContent='Remove';remove.addEventListener('click',()=>block.remove());
  block.append(h,p,remove);extra.appendChild(block);block.scrollIntoView({behavior:'smooth',block:'nearest'});
}
document.getElementById('addBtn').addEventListener('click',addContent);
document.getElementById('floatingAdd').addEventListener('click',addContent);
document.getElementById('clearBtn').addEventListener('click',()=>{extra.replaceChildren();added=0});
document.getElementById('collapseBtn').addEventListener('click',()=>document.querySelector('.workspace').classList.toggle('collapsed'));
const english={heading:'HTML, CSS & JavaScript',intro:'The web platform is built on three complementary technologies. Each has a distinct job, and together they form every page you browse.',html:'HTML (HyperText Markup Language) provides the structure of a page: headings, paragraphs, links, images, and forms. It gives the browser a document to render and gives assistive tools something meaningful to read.',css:'CSS (Cascading Style Sheets) controls presentation: layout, color, spacing, typography, and responsiveness. It lets the same HTML adapt to different screen sizes and themes without changing the markup.',js:'JavaScript adds behavior. It runs in the browser to respond to user interaction, update the page without a reload, fetch data from a server, and tie HTML and CSS together into an interactive experience.',togetherTitle:'How they work together',togetherOne:'A browser parses HTML into the DOM, applies CSS rules to determine how each element looks, and runs JavaScript to modify both the DOM and the styles over time. Changing text, hiding an element, or reacting to a click all rely on this pipeline.',togetherTwo:'This separation of concerns — structure, presentation, and behavior — is why the same three technologies still power everything from simple static pages to complex single-page applications today.',add:'Add content',clear:'Clear content',language:'العربية'};
const arabic={heading:'HTML و CSS و JavaScript',intro:'تعتمد صفحات الويب على ثلاث تقنيات متكاملة؛ لكل منها وظيفة مختلفة، وتعمل جميعها معًا لإنشاء الصفحات التي نستخدمها.',html:'تحدد HTML بنية الصفحة مثل العناوين والفقرات والروابط والصور والنماذج، وتوفر محتوى منظمًا للمتصفح.',css:'تتحكم CSS في مظهر الصفحة من ألوان وخطوط ومسافات وتخطيطات، وتساعد على جعلها متجاوبة مع مختلف أحجام الشاشات.',js:'تضيف JavaScript التفاعل والسلوك، مثل الاستجابة للنقرات وتحديث المحتوى دون إعادة تحميل الصفحة.',togetherTitle:'كيف تعمل التقنيات معًا',togetherOne:'يقرأ المتصفح عناصر HTML ثم يطبق أنماط CSS، ويمكن لـ JavaScript تعديل المحتوى والشكل عند تفاعل المستخدم.',togetherTwo:'يساعد الفصل بين البنية والتصميم والسلوك على بناء مواقع بسيطة وتطبيقات ويب متطورة.',add:'إضافة محتوى',clear:'مسح المحتوى',language:'English'};
let isArabic=false;
document.getElementById('languageBtn').addEventListener('click',()=>{isArabic=!isArabic;document.body.classList.toggle('rtl',isArabic);document.documentElement.lang=isArabic?'ar':'en';const dict=isArabic?arabic:english;document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=dict[el.dataset.i18n]);});
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',event=>{document.querySelectorAll('#nav a').forEach(x=>x.classList.remove('active'));a.classList.add('active');if(!document.querySelector(a.getAttribute('href'))){event.preventDefault();mainPanel.scrollTo({top:0,behavior:'smooth'});}}));
const toggle=document.getElementById('collapseBtn');
toggle.addEventListener('click',()=>{toggle.setAttribute('aria-expanded',String(!document.querySelector('.workspace').classList.contains('collapsed')));});
