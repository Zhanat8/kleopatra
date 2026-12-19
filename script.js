const services=[
["Косметолог","Косметические услуги","от 1 200 ₽"],
["Визажист","Макияж","от 1 000 ₽"],
["Парикмахер","Услуги парикмахерской","от 50 ₽"],
["Ногтевой сервис","Маникюр | педикюр","от 200 ₽"],
["Перманентный макияж","Мастер перманентного макияжа","от 5 000 ₽"],
["Солярий","Загар","от 33 ₽"],
["Бровист","Оформление бровей","от 500 ₽"],
["Массажист","Эстетический массаж","от 1 900 ₽"],
["Лешмейкер","Наращивание ресниц","от 500 ₽"],
["Депиляция","Мастер депиляции","от 450 ₽"]
];
document.getElementById('grid').innerHTML=services.map(s=>
`<div class="row"><div><h3>${s[0]}</h3><small>${s[1]}</small></div><div class="price">${s[2]}</div></div>`).join('');

const burger=document.getElementById('burger'),menu=document.getElementById('menu');
function toggleMenu(open){burger.classList.toggle('open',open);menu.classList.toggle('open',open);burger.setAttribute('aria-expanded',open)}
burger.addEventListener('click',()=>toggleMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
