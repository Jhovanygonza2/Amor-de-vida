const razones=["Porque contigo puedo ser yo mismo","Porque tu sonrisa me arregla el día","Porque me das paz","Porque contigo hasta lo sencillo es bonito","Porque pienso en ti y sonrío","Porque eres tú, y con eso me basta"];
let i=0;
let origenGaleria='carta';
const $=id=>document.getElementById(id);
function lluvia(n){if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let k=0;k<n;k++){const s=document.createElement('span');const tipo=Math.random();const clase=tipo<.34?'moño':tipo<.67?'flor':'corazon';s.className=`vuela ${clase}`;s.textContent=clase==='moño'?'🎀':clase==='flor'?'🌸':'♥';s.style.left=Math.random()*95+'vw';s.style.fontSize=14+Math.random()*28+'px';s.style.animationDelay=Math.random()*1.5+'s';s.style.setProperty('--duracion',3.5+Math.random()*2.5+'s');document.body.append(s);setTimeout(()=>s.remove(),7500)}}
lluvia(2);
setInterval(()=>lluvia(2),700);
$('abrir').onclick=()=>{
const portada=$('portada'),sobre=$('abrir');
if(portada.classList.contains('abriendo'))return;
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
portada.hidden=true;$('contenido').hidden=false;mostrarVista('carta');lluvia(35);return;
}
portada.classList.add('abriendo');
sobre.disabled=true;
setTimeout(()=>{portada.hidden=true;portada.classList.remove('abriendo');sobre.disabled=false;$('contenido').hidden=false;mostrarVista('carta');lluvia(35)},650);
};
$('cerrar').onclick=()=>{$('contenido').hidden=true;$('portada').hidden=false;$('abrir').focus()};
$('ver-momentos-portada').onclick=()=>{origenGaleria='portada';$('portada').hidden=true;$('contenido').hidden=false;mostrarVista('galeria');$('volver-galeria').focus()};
$('ver-galeria').onclick=()=>{origenGaleria='carta';mostrarVista('galeria');$('volver-galeria').focus()};
$('volver-galeria').onclick=()=>{if(origenGaleria==='portada'){$('contenido').hidden=true;$('portada').hidden=false;$('ver-momentos-portada').focus()}else{mostrarVista('carta');$('ver-galeria').focus()}};
$('mas').onclick=()=>{
const r=$('razon'),n=i%razones.length;
r.textContent=razones[n];
r.classList.remove('nueva');void r.offsetWidth;r.classList.add('nueva');
$('cuenta').textContent='Razón '+String(n+1).padStart(2,'0')+' de '+String(razones.length).padStart(2,'0');
$('mas').textContent=n===razones.length-1?'Volver a empezar':'Otra razón';
i++;
lluvia(n===razones.length-1?30:6);
};

document.querySelectorAll('.foto-abrir').forEach(boton=>{
boton.onclick=()=>{
const imagen=boton.querySelector('img'),figura=boton.closest('figure');
$('visor-imagen').src=imagen.currentSrc||imagen.src;
$('visor-imagen').alt=imagen.alt;
$('visor-pie').textContent=figura.querySelector('figcaption').textContent;
$('visor-foto').showModal();
};
});

$('sorpresa-boton').onclick=()=>{
const boton=$('sorpresa-boton'),mensaje=$('mensaje-sorpresa');
const abierta=boton.getAttribute('aria-expanded')==='true';
mensaje.hidden=abierta;
boton.setAttribute('aria-expanded',String(!abierta));
boton.setAttribute('aria-label',abierta?'Revelar mensaje sorpresa':'Ocultar mensaje sorpresa');
};

function mostrarVista(vista){
const esCarta=vista==='carta';
$('cerrar').hidden=!esCarta;
$('carta').hidden=!esCarta;
$('secciones').hidden=!esCarta;
$('galeria').hidden=vista!=='galeria';
$('razones').hidden=!esCarta;
window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
