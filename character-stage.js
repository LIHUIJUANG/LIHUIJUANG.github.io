"use strict";
let selectedCharacter=0;
let carouselDrag=null;
let carouselClickUntil=0;
let carouselReveal=null;
const characterColors=["#edc49b","#dfcfac","#bfb2d3","#e8b9b8","#cbb7a2","#e9d5aa","#b9c99a","#d8d9bd","#acbdab"];

function characterOpening(){
 const d=recipes[selectedCharacter];
 return `<section class="character-home" aria-label="选择粤味伙伴" style="--character-color:${characterColors[selectedCharacter]}"><div class="character-color" aria-hidden="true"></div><div class="character-topline"><p>粤乡膳知 <span>· 岭南食材科普图鉴</span></p><a href="#culture">读粤菜源流 ↗</a></div><div class="character-carousel" aria-label="九位粤味伙伴，左右拖动选择"><div class="character-orbit" aria-hidden="true"></div>${recipes.map((r,i)=>`<button class="character-choice" data-character="${i}" aria-label="选择${r.role}" aria-pressed="${i===selectedCharacter}"><span class="character-float"><img src="assets/characters/${r.id}.png" alt="${r.role}原作三维形象" draggable="false"></span><span class="character-shadow" aria-hidden="true"></span></button>`).join("")}<div class="carousel-arrows"><button data-character-shift="-1" aria-label="上一位伙伴">←</button><button data-character-shift="1" aria-label="下一位伙伴">→</button></div></div><div class="character-caption"><div class="character-count"><span id="character-index">${selectedCharacter+1}</span> / 09 <span>左右拖动，认识伙伴</span></div><h1 id="character-name">${d.role}</h1><p id="character-dish">${d.name} · ${d.line}</p><a class="character-enter" href="#recipe/${d.id}">跟它学做菜 <span>↗</span></a></div><div class="character-footer"><div class="character-dots" aria-label="快速选择角色">${recipes.map((r,i)=>`<button data-character="${i}" aria-label="${r.role}" aria-pressed="${i===selectedCharacter}"><span></span></button>`).join("")}</div><button data-scroll="original-opening">一起认识粤乡 ↓</button></div></section><div id="original-opening">${originalOpening()}</div>`;
}

function layoutCharacters(position=selectedCharacter, immediate=false){
 const stage=document.querySelector('.character-carousel');
 if(!stage)return;
 const spacing=Math.min(255,stage.clientWidth*.235);
 stage.querySelectorAll('.character-choice').forEach((button,i)=>{
  const offset=((i-position+13.5)%9+9)%9-4.5;
  const distance=Math.abs(offset);
  button.style.transition=immediate?'none':'';
  button.style.transform=`translate(-50%,-50%) translate(${offset*spacing}px,${distance*distance*17}px) rotate(${offset*8}deg) scale(${Math.max(.48,1-distance*.17)})`;
  button.style.opacity=String(Math.max(0,Math.min(1,(3-distance)*1.4)));
  button.style.visibility=distance>3?'hidden':'visible';
  button.style.zIndex=String(Math.round(100-distance*10));
  button.setAttribute('aria-pressed',String(i===selectedCharacter));
 });
}

function selectCharacter(index,animate=true){
 const stage=document.querySelector('.character-home');
 if(!stage)return;
 selectedCharacter=((index%9)+9)%9;
 const d=recipes[selectedCharacter],color=characterColors[selectedCharacter];
 document.body.style.setProperty("--home-color",color);
 const layer=stage.querySelector('.character-color');
 carouselReveal?.cancel();
 layer.style.background=color;
 if(motion&&animate){
  carouselReveal=layer.animate([{clipPath:'circle(0% at 50% 42%)'},{clipPath:'circle(120% at 50% 42%)'}],{duration:850,easing:'cubic-bezier(.2,.7,.2,1)'});
  carouselReveal.onfinish=()=>stage.style.setProperty('--character-color',color);
 }else stage.style.setProperty('--character-color',color);
 document.querySelector('#character-name').textContent=d.role;
 document.querySelector('#character-dish').textContent=d.name+' · '+d.line;
 document.querySelector('#character-index').textContent=String(selectedCharacter+1).padStart(2,'0');
 document.querySelector('.character-enter').href='#recipe/'+d.id;
 stage.querySelectorAll('.character-dots button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selectedCharacter)));
 if(motion&&animate)stage.querySelectorAll('#character-name,#character-dish,.character-enter').forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:480,delay:i*60,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'}));
 layoutCharacters();
}

function enterCharacterStage(){
 carouselDrag=null;
 selectCharacter(selectedCharacter,false);
 if(motion)document.querySelectorAll('.character-float').forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(90px) scale(.8)'},{opacity:1,transform:'none'}],{duration:800,delay:Math.abs(i-selectedCharacter)*45,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
}

document.addEventListener('click',event=>{
 const choice=event.target.closest('[data-character]');
 const shift=event.target.closest('[data-character-shift]');
 if(performance.now()<carouselClickUntil&&(choice||shift)){event.preventDefault();return}
 if(choice)selectCharacter(Number(choice.dataset.character));
 if(shift)selectCharacter(selectedCharacter+Number(shift.dataset.characterShift));
});
document.addEventListener('keydown',event=>{
 if(!event.target.closest('.character-home')||event.altKey||event.ctrlKey||event.metaKey)return;
 if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
  event.preventDefault();event.stopPropagation();selectCharacter(selectedCharacter+(event.key==='ArrowRight'?1:-1));
 }
});
document.addEventListener('pointerdown',event=>{
 const stage=event.target.closest('.character-carousel');
 if(!stage||!event.isPrimary||event.button!==0||event.target.closest('.carousel-arrows'))return;
 carouselDrag={stage,id:event.pointerId,startX:event.clientX,startY:event.clientY,position:selectedCharacter,active:false};
});
document.addEventListener('pointermove',event=>{
 const drag=carouselDrag;
 if(!drag||drag.id!==event.pointerId)return;
 const dx=event.clientX-drag.startX,dy=event.clientY-drag.startY;
 if(!drag.active){
  if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){carouselDrag=null;return}
  if(Math.abs(dx)<8)return;
  drag.active=true;drag.stage.setPointerCapture(event.pointerId);drag.stage.classList.add('dragging');
 }
 drag.position=selectedCharacter-dx/Math.min(255,drag.stage.clientWidth*.235);
 layoutCharacters(drag.position,true);
});
function releaseCharacter(event){
 const drag=carouselDrag;
 if(!drag||drag.id!==event.pointerId)return;
 carouselDrag=null;drag.stage.classList.remove('dragging');
 if(drag.active){carouselClickUntil=performance.now()+400;selectCharacter(event.type==='pointercancel'?selectedCharacter:Math.round(drag.position));}
}
document.addEventListener('pointerup',releaseCharacter);
document.addEventListener('pointercancel',releaseCharacter);
window.addEventListener('resize',()=>layoutCharacters());
document.addEventListener('pointermove',event=>{
 if(!motion||carouselDrag||event.pointerType!=='mouse')return;
 const choice=event.target.closest('.character-choice');
 if(!choice)return;
 const box=choice.getBoundingClientRect();
 choice.style.setProperty('--lean-x',((event.clientX-box.left)/box.width-.5)*14+'deg');
 choice.style.setProperty('--lean-y',-((event.clientY-box.top)/box.height-.5)*10+'deg');
});
document.addEventListener('pointerout',event=>{
 const choice=event.target.closest('.character-choice');
 if(choice&&!choice.contains(event.relatedTarget)){choice.style.setProperty('--lean-x','0deg');choice.style.setProperty('--lean-y','0deg')}
});
