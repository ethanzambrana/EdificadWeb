if(document.querySelector("canvas")){
const ctx=document.querySelector("canvas").getContext("2d");
function point(x,y,z){return [380+95*x-70*y,510+32*x+28*y-69*z]}
function surface(v,fill,stroke){ctx.beginPath();v.forEach((a,i)=>ctx[i?"lineTo":"moveTo"](...point(...a)));ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.stroke()}
ctx.lineWidth=1.6;
for(let z=0;z<=6;z++){
 surface([[0,0,z],[4,0,z],[4,3,z],[0,3,z]],"#d6dfe0","#596e79");
 for(let x=0;x<=4;x++)for(let y=0;y<=3;y++){
 if(z<6)surface([[x,y,z],[x+.065,y,z],[x+.065,y,z+1],[x,y,z+1]],"#647982","#62757e");
 }
 if(z<6)surface([[0,3,z],[1.38,3,z],[1.38,3,z+1],[0,3,z+1]],"#cf4b40","#862c28");
 surface([[0,3,z],[4,3,z],[4,3,z-.09],[0,3,z-.09]],"#acbdc1","#637880")
}
}
const notes=["Observa cómo se organiza el nivel y se definen los elementos en planta.","Localiza el muro destacado en la vista tridimensional del edificio.","Examina la memoria y la lámina de documentación del ejemplo."];
document.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-i]").forEach(el=>el.setAttribute("aria-pressed",String(el===b)));const i=b.dataset.i;document.querySelector("#note").textContent=notes[i];const v=document.querySelector("video");v.removeAttribute("poster");v.src="media/caso"+i+".mp4";v.play().catch(()=>{});});

const dialog=document.querySelector('dialog');
if(dialog){
 const large=document.querySelector('#large'),zoom=document.querySelector('#zoom');
 document.querySelectorAll('[data-img]').forEach(b=>b.onclick=()=>{
 large.src='media/'+b.dataset.img+'.jpg';large.alt=b.dataset.name;large.classList.remove('big');
 document.querySelector('#caption').textContent=b.dataset.name;zoom.textContent='Ampliar 2×';dialog.showModal()});
 zoom.onclick=()=>{zoom.textContent=large.classList.toggle('big')?'Ajustar imagen':'Ampliar 2×'};
 document.querySelector('#close').onclick=()=>dialog.close();
}
const form=document.querySelector('form');
if(form){
 const reason=form.querySelector('select'),msg=form.querySelector('textarea');
 const defaults={licencia:'Hola, Ing. Reynaldo. Vi EDIFICAD y quisiera conocer el precio y las condiciones de la licencia.',asesoria:'Hola, Ing. Reynaldo. Quisiera asesoramiento gratuito sobre EDIFICAD. Mi duda es ',seguimiento:'Hola, Ing. Reynaldo. Quisiera retomar nuestra consulta sobre '};
 const initial=new URLSearchParams(location.search).get('motivo');
 reason.value=Object.hasOwn(defaults,initial)?initial:'asesoria';
 const drafts={};let current=reason.value;msg.value=defaults[current];
 reason.onchange=()=>{drafts[current]=msg.value;current=reason.value;msg.value=drafts[current]??defaults[current]};
 form.onsubmit=e=>{e.preventDefault();if(msg.value.trim())location.href='https://wa.me/59171161141?text='+encodeURIComponent(msg.value.trim())};
}
