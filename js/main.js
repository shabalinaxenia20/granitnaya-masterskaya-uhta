const D=window.DATA;
const phone='tel:+79129443018';

function header(){return `<div class="top"><div class="wrap"><span>Ухта · Сосногорск · Нижний Одесс · Вуктыл</span><a href="${phone}">+7 912 944-30-18</a></div></div><header class="wrap nav"><a class="logo" href="index.html">Гранитная<br>Мастерская<small>Ухта</small></a><nav class="links" aria-label="Навигация"><a href="index.html#services">Направления</a><a href="catalog.html">Каталог</a><a href="index.html#works">Работы</a><a href="index.html#contacts">Контакты</a></nav><a class="button" href="index.html#contacts">Получить консультацию</a></header>`}
function footer(){return `<footer class="wrap footer">Гранитная Мастерская · Ухта · сведения собраны из открытого сообщества ВКонтакте · точные адрес, график и условия доставки уточняются у мастерской</footer>`}
function contact(){document.querySelectorAll('.form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
f.innerHTML='<b>Спасибо. В готовом сайте заявка будет поступать в мастерскую.</b><p class="notice">В прототипе форма демонстрационная.</p>'}))}
function renderCatalog(){const root=document.querySelector('#catalog');
if(!root)return;
const query=document.querySelector('#search'),filter=document.querySelector('#filter');
function draw(){const x=D.items.filter(i=>(i.name+i.desc).toLowerCase().includes(query.value.toLowerCase())&&(!filter.value||i.cat===filter.value));
root.innerHTML=x.map(i=>`<article class="item-card"><span class="label">${i.cat}</span><h2>${i.name}</h2><p>${i.desc}</p><p class="price">${i.price}</p><p class="label">${i.meta}</p><p class="source">Источник: ${i.source}</p><a class="back" href="item.html?id=${i.id}">Подробнее →</a></article>`).join('')||'<p>Ничего не найдено. Оставьте контакты — мастерская поможет подобрать вариант.</p>'}query?.addEventListener('input',draw);
filter?.addEventListener('change',draw);
draw()}
document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('[data-header]').forEach(x=>x.innerHTML=header());
document.querySelectorAll('[data-footer]').forEach(x=>x.innerHTML=footer());
renderCatalog();
contact();
const p=new URLSearchParams(location.search),item=D.items.find(i=>i.id===p.get('id'));
if(item&&document.querySelector('#item'))document.querySelector('#item').innerHTML=`<a class="back" href="catalog.html">← К каталогу</a><h1>${item.name}</h1><p class="label">${item.cat}</p><p>${item.desc}</p><h3>${item.price}</h3><p>${item.meta}</p><p class="source">Источник: ${item.source}. Наличие и окончательную стоимость необходимо уточнить у мастерской.</p><a class="button" href="index.html#contacts">Получить консультацию</a>`;
const art=D.articles.find(i=>i.id===p.get('id'));
if(art&&document.querySelector('#article'))document.querySelector('#article').innerHTML=`<a class="back" href="index.html">← На главную</a><h1>${art.title}</h1><p>${art.text}</p><p class="source">Источник: ${art.source}</p>`});

document.addEventListener('DOMContentLoaded',()=>{const cards=[['images/work-5.jpg','Установка памятников'],['images/work-1.jpg','Комплексы'],['images/work-6.jpg','Благоустройство']];
document.querySelectorAll('.service-card').forEach((card,index)=>{if(!cards[index])return;
card.classList.add('has-photo');
card.style.backgroundImage=`linear-gradient(180deg,rgba(22,39,31,.12),rgba(22,39,31,.78)),url('${cards[index][0]}')`;
card.setAttribute('aria-label',cards[index][1])});
});

