
"use strict";
const chapterSlugs=["cover","story","ingredients","step-1","step-2","step-3","nutrition"];
const chapterNames=["角色海报","食材背景","备料拆解","做法一","做法二","做法三","营养搭配"];
let pageNo=0,turn=null,readerDrag=null,swallowClick=0,readerToken=0;
function chapterContent(d,page){return recipeChapter(d,page)}
function readerTemplate(d){
 const slug=location.hash.split("/")[2];pageNo=Math.max(0,chapterSlugs.indexOf(slug));
 return `<article class="reader-layout wrap sample-reader" aria-label="${d.name}分页食谱"><div class="reader-path"><a href="#library">‹ 九道食谱</a><span class="drag-tip">左右拖动书页</span></div><div class="reader-stage" data-page="${pageNo}"><div class="page-live">${chapterContent(d,pageNo)}</div></div><div class="reader-controls"><button class="prev-sheet" data-pageby="-1">‹ 上一页</button><div class="chapter-picker"><span id="read-position"></span><select id="chapter-select" aria-label="章节目录">${chapterNames.map((name,i)=>`<option value="${i}">${name}</option>`).join("")}</select></div><button class="next-sheet" data-pageby="1"></button></div><div class="progress-lines" aria-hidden="true">${chapterNames.map(()=>"<i></i>").join("")}</div></article>`;
}
function updateReaderControls(){
 const box=$(".reader-layout");if(!box)return;
 
 $(".prev-sheet").disabled=pageNo===0;$("#read-position").textContent=String(pageNo+1).padStart(2,"0")+" / 07";
 $("#chapter-select").value=String(pageNo);
 const next=recipes[recipes.indexOf(current)+1];
 $(".next-sheet").textContent=pageNo===6?(next?"下一道 · "+next.name+" ↗":"进入尾声 ↗"):"下一页 · "+chapterNames[pageNo+1]+" ›";
 document.querySelectorAll(".progress-lines i").forEach((el,i)=>el.classList.toggle("read",i<=pageNo));
}
function cancelReader(){
 readerToken++;readerDrag=null;
 if(turn){turn.traveller?.remove();turn.spread.remove();turn.stage.style.height="";turn.stage.classList.remove("turning");turn=null}
}
function startTurn(to){
 const stage=$(".reader-stage"),live=$(".page-live");
 if(!stage||turn||to<0||to>=chapterNames.length||to===pageNo)return false;
 const dir=to>pageNo?1:-1,old=live.innerHTML,next=chapterContent(current,to);
 stage.style.height=stage.getBoundingClientRect().height+"px";stage.classList.add("turning");
 const spread=document.createElement("div");spread.className="sample-transition";spread.innerHTML=old;spread.inert=true;spread.setAttribute("aria-hidden","true");
 const traveller=document.createElement("img");traveller.className="sample-traveller";traveller.src=img(current);traveller.alt="";traveller.setAttribute("aria-hidden","true");
 live.innerHTML=next;stage.append(spread,traveller);
 turn={stage,live,spread,traveller,to,dir,old,p:0};paintTurn(0);return true;
}
function paintTurn(progress){
 if(!turn)return;
 const t=turn,p=Math.max(0,Math.min(1,progress));t.p=p;
 t.spread.style.clipPath="circle("+((1-p)*150)+"% at 15% 55%)";
 t.stage.style.setProperty("--sample-radius",(p*150)+"%");
 t.traveller.style.left=(t.dir>0?15+65*p:80-65*p)+"%";
 t.traveller.style.top=(62-32*Math.sin(Math.PI*p))+"%";
 t.traveller.style.transform="translate(-50%,-50%) rotate("+(t.dir*Math.sin(Math.PI*p)*28)+"deg) scale("+(1+Math.sin(Math.PI*p)*.35)+")";
 t.traveller.style.opacity=motion?String(Math.sin(Math.PI*p)):"0";
}
function revealChapter(root,page){
 if(!motion)return;
 const art=root.querySelector("figure,.identity-art img,.dissection,.action-art,.served img");
 if(root.querySelector(".sample-page")){root.querySelectorAll(".sample-heading,.sample-origin,.sample-detail,.sample-pair,.sample-shopping,.sample-cover-copy,.cooking-copy,.plate-bottom").forEach((el,i)=>el.animate([{opacity:0,transform:"translateY(28px) rotate("+ (el.classList.contains("sample-detail")?"-5":"0") +"deg)"},{opacity:1,transform:"none"}],{duration:650,delay:i*80,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}));}
 const copy=root.querySelector(".folio-copy,.folio-intro");
 const poses=["translateX(12px)","translateY(12px) rotate(-3deg)","translateY(-14px)","translateX(-12px)","translateX(12px)","translateY(12px)","scale(.94) rotate(-8deg)"];
 if(art)art.animate([{opacity:.78,transform:poses[page]},{opacity:1}],{duration:360,easing:"cubic-bezier(.2,.7,.25,1)"});
 if(copy)Array.from(copy.children).forEach((item,i)=>item.animate([{opacity:.5,transform:"translateY(7px)"},{opacity:1,transform:"translateY(0)"}],{duration:240,delay:Math.min(i,4)*33,easing:"ease-out",fill:"backwards"}));
}
function finishTurn(commit){
 if(!turn)return;const t=turn;turn=null;
 if(commit){pageNo=t.to;history.pushState(null,"","#recipe/"+current.id+"/"+chapterSlugs[pageNo]);}
 else t.live.innerHTML=t.old;
 t.stage.dataset.page=String(pageNo);t.traveller?.remove();t.spread.remove();t.stage.classList.remove("turning");t.stage.style.height="";updateReaderControls();
 if(commit){revealChapter(t.live,pageNo);if(t.stage.getBoundingClientRect().top<0)window.scrollTo({top:Math.max(0,window.scrollY+t.stage.getBoundingClientRect().top-12),behavior:"instant"})}
}
function settle(commit){
 if(!turn)return;
 const token=++readerToken,start=performance.now(),from=turn.p,to=commit?1:0,ms=motion?160+Math.abs(to-from)*560:0;
 function frame(now){if(!turn||readerToken!==token)return;const x=ms?Math.min(1,(now-start)/ms):1;
 const y=x*x*(3-2*x);paintTurn(from+(to-from)*y);if(x<1)requestAnimationFrame(frame);else finishTurn(commit)}
 frame(start);
}
function goPage(to){
 if(!$(".reader-stage")||turn)return;
 if(to===7){const next=recipes[recipes.indexOf(current)+1];location.hash=next?"recipe/"+next.id:"end";return}
 if(startTurn(to))settle(true);
}
function readerEnter(){
 if(!$(".reader-stage"))return;updateReaderControls();
 if(motion){$(".page-live").animate([{opacity:.45,transform:"perspective(1000px) rotateX(3deg) translateY(15px)"},{opacity:1,transform:"none"}],{duration:520,easing:"ease-out"})}
}
document.addEventListener("change",e=>{if(e.target.id==="chapter-select")goPage(Number(e.target.value))});
document.addEventListener("click",e=>{const b=e.target.closest("[data-pageby]");if(b)goPage(pageNo+Number(b.dataset.pageby))});
document.addEventListener("keydown",e=>{if(!$(".reader-stage")||viewer.open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches("input,select,textarea"))return;
 if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();goPage(pageNo+(e.key==="ArrowRight"?1:-1))}});
document.addEventListener("pointerdown",e=>{
 const stage=e.target.closest(".reader-stage");if(!stage||turn||!e.isPrimary||e.button!==0||e.target.closest("summary,button:not(.illustration),a,select"))return;
 readerDrag={stage,id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastT:performance.now(),v:0,active:false};
});
document.addEventListener("pointermove",e=>{
 const drag=readerDrag;if(!drag||drag.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.active){
  if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)){readerDrag=null;return}
  if(Math.abs(dx)<12||Math.abs(dx)<Math.abs(dy)*1.25)return;
  if(!startTurn(pageNo+(dx<0?1:-1))){readerDrag=null;return}
  drag.active=true;drag.stage.setPointerCapture(e.pointerId);
 }
 const now=performance.now();drag.v=(e.clientX-drag.lastX)/Math.max(1,now-drag.lastT);drag.lastX=e.clientX;drag.lastT=now;
 paintTurn(-turn.dir*dx/Math.max(160,drag.stage.clientWidth*.60));
});
function release(e){
 const drag=readerDrag;if(!drag||drag.id!==e.pointerId)return;readerDrag=null;
 if(!drag.active||!turn)return;
 swallowClick=performance.now()+450;
 const fast=performance.now()-drag.lastT<100 && -turn.dir*drag.v>.55 && turn.p>.09;
 settle(e.type!=="pointercancel"&&(turn.p>=.33||fast));
}
document.addEventListener("pointerup",release);document.addEventListener("pointercancel",release);
document.addEventListener("click",e=>{if(performance.now()<swallowClick&&e.target.closest(".reader-stage")){e.preventDefault();e.stopImmediatePropagation()}},true);
document.addEventListener("dragstart",e=>{if(e.target.closest(".reader-stage"))e.preventDefault()});
