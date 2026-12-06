
"use strict";
const $=s=>document.querySelector(s), main=$("#content"),viewer=$("#viewer"), systemMotion=matchMedia("(prefers-reduced-motion: reduce)");
const find=id=>recipes.find(d=>d.id===id);
const img=(d,kind="ip")=>"assets/"+(kind==="dish"?d.id:kind+"-"+d.id)+(kind==="ip"?".png":".jpg");
const panel=(d,i)=>"assets/guide/"+d.id+"-"+i+(["duck","turtle"].includes(d.id)?"-v2":"")+".jpg";
const sources={protein:["东莞市疾控 · 蛋白质","https://dghb.dg.gov.cn/zsjg/dzsjbyfkzzx/jkzt/mxbfz/content/post_4551630.html"],iron:["NIH · 铁与血红蛋白","https://ods.od.nih.gov/factsheets/iron-healthprofessional/"],
 history:["广东省侨办 · 粤菜历史","https://www.qb.gd.gov.cn/ztzl/2021ycsf/xwdt/content/post_1028903.html"],
 culture:["广东省地方志馆 · 粤菜文化展","https://www.qb.gd.gov.cn/ztzl/2021ycsf/xwdt/content/post_990278.html"],
 nutrition:["中国营养学会 · 平衡膳食宝塔","https://dg.cnsoc.org/article/04/RMAbPdrjQ6CGWTwmo62hQg.html"],
 temp:["FoodSafety.gov · 食物中心温度","https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"]
};
const source=k=>`<a class="source" href="${sources[k][1]}" target="_blank" rel="noopener">${sources[k][0]} ↗</a>`;
let motion=!systemMotion.matches,filter="全部",current,atlasId="chicken",observer;
try{const preference=localStorage.getItem("yue-motion-choice");if(preference)motion=preference==="on"}catch{}
function setMotion(){
 document.documentElement.dataset.motion=motion?"on":"off";$("#motion").textContent=motion?"动效开":"动效关";$("#motion").setAttribute("aria-pressed",String(motion));
 if(!motion)document.getAnimations().forEach(a=>a.cancel());
}
$("#motion").onclick=()=>{motion=!motion;try{localStorage.setItem("yue-motion-choice",motion?"on":"off")}catch{}setMotion();if(motion)enter()};
systemMotion.addEventListener("change",()=>{let pref;try{pref=localStorage.getItem("yue-motion-choice")}catch{}if(!pref){motion=!systemMotion.matches;setMotion()}});
const go=(url,label,cls="btn")=>`<a class="${cls}" href="#${url}">${label} <span aria-hidden="true">↗</span></a>`;
function enter(){
 observer?.disconnect();if(!motion)return;
 observer=new IntersectionObserver(entries=>entries.forEach((entry,i)=>{if(!entry.isIntersecting)return;
 const image=entry.target.dataset.reveal==="image";
 entry.target.animate(image?[{clipPath:"inset(0 12% 8% 0 round 18px)",opacity:.35,transform:"scale(.98)"},{clipPath:"inset(0 0 0 0 round 0px)",opacity:1,transform:"none"}]:[{opacity:.15,transform:"translateY(22px)"},{opacity:1,transform:"none"}],{duration:image?680:500,delay:Math.min(i,3)*55,fill:"backwards",easing:"cubic-bezier(.16,.76,.25,1)"});
 observer.unobserve(entry.target)}),{threshold:.06});main.querySelectorAll("[data-reveal]").forEach(el=>observer.observe(el));
}
const posterPins=[["chicken",44,66],["lamb",17,40],["pigeon",32,24],["pork",66,39],["beef",21,70],["duck",65,70],["frog",86,22],["rabbit",52,31],["turtle",85,66]];
function originalOpening(){
 return `<div class="opening"><section class="poster wrap"><div class="cover-title" data-reveal><p class="eyeline">岭南食材科普图鉴</p><h1><img src="assets/logo.png" alt="粤乡膳知"></h1><p class="cover-line">跟九位粤味伙伴，<br>学做一桌岭南菜。</p>${go("culture","翻开序章")}</div><figure class="opening-art" data-reveal="image"><img src="assets/opening.jpg" alt="九位粤味伙伴在厨房团聚的原创开场海报"><div class="pinboard" hidden>${posterPins.map(([id,x,y])=>`<a href="#role/${id}" style="left:${x}%;top:${y}%" aria-label="查看${find(id).role}档案">${find(id).role}</a>`).join("")}</div><button class="pin-toggle" aria-pressed="false">识别海报角色</button></figure></section></div>
 <section class="index-band wrap"><h2>从哪里开始？</h2><div class="index-links"><a href="#culture"><img src="assets/village.jpg" alt=""><div><small>读背景</small><h3>岭南的餐桌</h3></div></a><a href="#library"><img src="${panel(recipes[0],2)}" alt=""><div><small>跟着做</small><h3>九道粤菜</h3></div></a><a href="#atlas"><img src="${img(recipes[1])}" alt=""><div><small>认食材</small><h3>九位伙伴</h3></div></a></div></section>`;
}
function culture(){return cultureStory()}
function library(){
 return `<section class="wrap library"><div class="library-head" data-reveal><div><p class="eyeline">图解食谱</p><h1>九道粤菜</h1></div><p>从食材拆解看到下锅顺序。<br>每道菜，由一位粤味伙伴带你完成。</p></div><div class="toolbar"><div class="filters">${["全部","汤膳","烧味","焖煮"].map(m=>`<button data-filter="${m}">${m}</button>`).join("")}</div><span id="amount"></span></div><div class="menu-grid"></div><div class="tail">${go("atlas","认识九位食材伙伴","text-link")}${go("end","读尾声","text-link")}</div></section>`;
}
function fillGrid(){
 const list=recipes.filter(d=>filter==="全部"||d.method===filter||(filter==="汤膳"&&d.method.endsWith("汤")));
 $("#amount").textContent=list.length+" 道食谱";document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===filter)));
 $(".menu-grid").innerHTML=list.map(d=>`<a class="dish-card" href="#recipe/${d.id}" data-reveal><div class="dish-cover"><img src="${panel(d,3)}" alt="${d.role}示范${notes[d.id].actions[2]}"><span>${d.method}</span></div><div class="dish-text"><small>${d.role} · ${d.time}</small><h3>${d.name}</h3><p>${d.line}</p></div></a>`).join("");
}
const ill=(d,i,label)=>`<button class="illustration" data-zoom="${i}" aria-label="放大：${label}"><img src="${panel(d,i)}" alt="${label}"><span aria-hidden="true">⤢</span></button>`;

function atlas(){
 const d=find(atlasId),r=roleDesign[d.id];
 return `<section class="wrap atlas expanded-atlas"><div class="section-title"><div><p class="eyeline">原作平面插画 · 立体形象 · 食材故事</p><h1>九位粤味伙伴</h1></div><p>每一件服饰，<br>都藏着食物的形状。</p></div><div class="pickers">${recipes.map(v=>`<button data-pick="${v.id}" aria-pressed="${v.id===d.id}"><img src="${img(v)}" alt="">${v.role}</button>`).join("")}</div><div class="atlas-panel"><div class="atlas-scene" data-reveal="image"><img src="${img(d,"scene")}" alt="${d.role}原创场景"></div><div class="atlas-bio" data-reveal><span class="eyeline">形象解读 · ${d.role}</span><h2>${r.title}</h2><p>${r.shape}</p>${designPalette(d)}${go("role/"+d.id,"展开角色设计")}</div></div><div class="atlas-flat-band"><figure><img src="${img(d)}" alt="${d.role}原作平面人物"></figure><section><span class="eyeline">平面插画里的食材线索</span><h2>${notes[d.id].look[1]}</h2><p>${r.dress}</p></section><a class="text-link" href="#recipe/${d.id}">走进它的厨房 ↗</a></div><div class="tail">${go("library","浏览九道食谱","text-link")}${go("end","读尾声","text-link")}</div></section>`;
}
function profile(d){return roleProfile(d)}
function ending(){
 return `<article class="wrap ending"><div class="closing-grid"><figure data-reveal="image"><img src="assets/picnic.jpg" alt="粤味伙伴在树下共享一桌菜的原创场景"></figure><div data-reveal><p class="eyeline">尾声</p><h1>开饭啦！</h1><p class="lead">从厨房，回到餐桌。</p><p>这趟粤乡之行，记住三个动作就够了：煲汤时分清先后，焖菜时留意软硬，做烧味时看皮色也测熟度。下一次下厨，从最熟悉的那道菜开始。</p>${go("library","重温九道菜")}</div></div><div class="end-notes"><section><h2>关于这套作品</h2><p>《粤乡膳知》以九种食材为原型。原作的角色设定、村落长卷与三维场景构成图鉴；烹饪示范图依照各角色原设延展。用量和时间采用家庭做法的参考值。</p></section><section><h2>继续查阅</h2>${source("history")}${source("culture")}${source("nutrition")}${source("temp")}</section></div><div class="tail">${go("home","返回开场","text-link")}</div></article>`;
}
function route(){cancelReader();cancelCulture();
 let [view,id]=location.hash.slice(1).split("/");current=find(id);
 if(view==="recipe"||view==="role"){if(!current)view="library";else if(view==="role")atlasId=id}
 const pages={home:characterOpening,culture,library,atlas,end:ending,recipe:()=>readerTemplate(current),role:()=>profile(current)};
 if(!Object.hasOwn(pages,view))view="home";if(viewer.open)viewer.close();
 main.innerHTML=pages[view]();document.body.dataset.page=view;if(view==="library")fillGrid();if(view==="recipe")readerEnter();if(view==="home")enterCharacterStage();if(view==="culture")enterCulture();
 const section=view==="recipe"?"library":view==="role"?"atlas":view;
 document.querySelectorAll("nav a").forEach(a=>{if(a.hash==="#"+section)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 document.title=(main.querySelector("h1")?.textContent||"岭南食材科普图鉴")+" · 粤乡膳知";window.scrollTo(0,0);main.focus({preventScroll:true});enter();
}
main.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.classList.contains("pin-toggle")){
   const show=b.getAttribute("aria-pressed")!=="true";$(".pinboard").hidden=!show;
   b.setAttribute("aria-pressed",String(show));b.textContent=show?"收起角色标注":"识别海报角色";
  }
  if(b.dataset.foodView){
   const split=b.dataset.foodView==="split", holder=$(".dissection .illustration"), photo=holder.querySelector("img");
   photo.src=split?panel(current,0):img(current,"dish");photo.alt=current.name+(split?"食材拆解":"成菜");
   holder.dataset.zoom=split?"0":"4";holder.setAttribute("aria-label","放大："+photo.alt);
   document.querySelectorAll("[data-food-view]").forEach(k=>k.setAttribute("aria-pressed",String(k===b)));
   if(motion)photo.animate([{opacity:.1,transform:"translateY(10px) scale(.82)"},{opacity:1,transform:"none"}],{duration:460,easing:"ease-out"});
  }
  if(b.dataset.filter){filter=b.dataset.filter;fillGrid();enter()}
 if(b.dataset.pick){atlasId=b.dataset.pick;main.innerHTML=atlas();main.querySelector('[data-pick="'+atlasId+'"]').focus({preventScroll:true});enter()}
 if(b.dataset.scroll)document.getElementById(b.dataset.scroll).scrollIntoView({behavior:motion?"smooth":"instant"});
 if(b.dataset.zoom!==undefined){const i=Number(b.dataset.zoom),n=notes[current.id];
 $("dialog img").src=i===4?img(current,"dish"):panel(current,i);$("dialog img").alt=i===4?current.name:i?n.actions[i-1]:current.name+"食材拆解";
 $(".viewer-copy").innerHTML=i===4?`<h2>${current.name}</h2><p>${current.line}</p>`:i?`<h2>步骤 ${i} · ${n.actions[i-1]}</h2><p>${current.steps[i-1]}</p>`:`<h2>${current.name} · 食材拆解</h2><p>${current.ingredients.split("｜").join(" · ")}</p>`;viewer.showModal();if(motion)viewer.animate([{opacity:0,transform:"translateY(18px) scale(.95)"},{opacity:1,transform:"none"}],{duration:260,easing:"ease-out"})}
});
main.addEventListener("pointermove",e=>{
 const art=e.target.closest(".opening-art,.atlas-scene");if(!motion||!art||e.pointerType!=="mouse")return;
 const r=art.getBoundingClientRect();art.style.setProperty("--tilt",((e.clientX-r.left)/r.width-.5)*3+"deg");
});
$(".close").onclick=()=>viewer.close();viewer.addEventListener("click",e=>{if(e.target===viewer)viewer.close()});window.addEventListener("hashchange",route);setMotion();route();
