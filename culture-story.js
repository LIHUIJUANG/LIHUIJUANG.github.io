"use strict";
const cultureChapters=[
 {id:"opening",label:"开篇",title:"一席粤味，\n从岭南说起。"},
 {id:"qinhan",label:"秦汉",period:"秦汉时期",title:"山海之间，\n餐桌有了底色。",lead:"岭南的物产，是认识粤菜的第一条线索。",body:"广东连接山地、河网与海岸。不同地方取得的谷物、蔬菜、禽畜与水产，构成各自的日常饮食。省方志馆的粤菜文化展把秦汉列为粤菜发端的阶段，从这里可以开始理解这张餐桌的地方底色。",note:"从物产认识风味",detail:"先看一地有什么食材，再看人们怎样处理它。这样的观察方式，也能帮助我们读懂今天的菜谱。",source:"culture",art:"culture-qinhan.jpg",position:"50% 50%",portrait:true,alt:"清远鸡查看谷物，清水水鸭提着鱼篮，河岸与陶锅连接起食材来源和炊煮的故事示意"},
 {id:"tangsong",label:"唐宋",period:"唐宋时期",title:"向海而生，\n鲜味走进菜单。",lead:"鱼、虾、蟹、蚝，让海岸的味道更加鲜明。",body:"有关岭南生活的古代记述留下了丰富的海产线索。《岭表录异》记录过龙虾、水蟹、蚝等食材。随着这些海味进入饮食生活，求鲜成为理解粤菜的重要方向。省方志馆的展览以唐宋作为粤菜形成的阶段。",note:"“鲜”也关乎做法",detail:"从一尾鱼的清蒸，到一碗汤的火候，人们不断寻找能让食材滋味显出来的方法。",source:"history",art:"village.jpg",position:"38% 50%"},
 {id:"mingqing",label:"明清",period:"明清时期 · 1860 年的广州",title:"港口打开，\n一张菜单变宽。",lead:"货物与人的往来，也让烹饪方法相遇。",body:"清代广州的通商活动吸引各地商贾，食材与饮食经验随之交流。1860 年，太平馆在广州开张，成为中西饮食接触的一个具体例子。从港口走向街巷，厨师把接触到的手法带回本地餐桌。",note:"时间里的一个坐标 · 1860",detail:"太平馆的开张，提示我们把粤菜放在城市交流的背景中理解。风味会随着人、食材和厨具继续变化。",source:"history",art:"village.jpg",position:"80% 50%"},
 {id:"republic",label:"民国",period:"民国时期",title:"茶楼酒家，\n聚起人间烟火。",lead:"吃饭，也逐渐成为一座城市的公共生活。",body:"省方志馆的粤菜文化展将民国概括为粤菜兴旺的阶段。茶楼与酒家让厨艺在日常经营中交流，不同地方的做法不断被吸收。饮茶、点心与酒席，共同留下了人们对“食在广州”的记忆。",note:"一桌菜，也是一种相聚",detail:"菜肴的滋味之外，茶楼里的见面、闲谈和分享，也是理解广府餐桌的入口。",source:"culture",art:"culture-republic.jpg",position:"50% 50%",portrait:true,alt:"双层茶楼故事示意，清远鸡在楼下推送点心，清水水鸭和努比亚山羊在楼上饮茶"},
 {id:"today",label:"当代",period:"当代 · 回到今天的厨房",title:"传承在手，\n鲜味继续生长。",lead:"地方风味在家常菜、酒楼与新的厨房里延续。",body:"今天的粤菜既有广府、潮州和客家等地方风味，也不断出现新的表达。食材选择、生活节奏和厨具都在改变。学习一道家常菜，可以从认识食材、观察状态和掌握火候开始。",note:"接下来，沿三条风味路线出发",detail:"一壶茶、一锅卤水、一块酿豆腐，分别为我们打开广府、潮州和客家餐桌的一角。",source:"culture",art:"picnic.jpg",position:"50% 50%"},
 {id:"guangfu",label:"广府",period:"地方风味 · 广州与珠江三角洲",title:"一盅两件，\n慢慢饮一杯茶。",lead:"清鲜、本味，和茶楼里热气腾腾的点心。",body:"广府风味可以从茶楼文化、广式点心、粥和汤开始认识。蒸、白灼等做法常用来突出食材的滋味；烧味则带来皮色、香气与口感的变化。不同技法，共同丰富一张广府餐桌。",note:"从三种日常味道认识广府",detail:"茶与点心相伴，粥汤讲究火候，烧味关注皮肉层次。阅读本册鸡汤与烧味食谱时，可以带着这些问题观察。",source:"culture",art:"culture-guangfu.jpg",position:"50% 50%",features:["茶楼与点心","粥汤与火候","清鲜与本味"]},
 {id:"chaozhou",label:"潮州",period:"地方风味 · 粤东潮汕地区",title:"鲜味入席，\n卤香与茶相伴。",lead:"从海鲜、卤水到工夫茶，尝见不同的层次。",body:"潮州风味的鲜味常借海产与清鲜的烹调呈现，卤水鹅又让香料和卤汁带出另一种滋味。小碟蘸料与菜肴配合，工夫茶则构成餐桌之外同样鲜明的饮食文化。",note:"留意菜旁边的小碟",detail:"同一道菜配上不同蘸料，入口的层次会变化。认识潮州菜时，可以同时观察主菜、卤汁和蘸料各自的作用。",source:"culture",art:"culture-chaozhou.jpg",position:"25% 50%",features:["海产与鲜味","卤水与蘸料","工夫茶"]},
 {id:"hakka",label:"客家",period:"地方风味 · 粤东北等客家地区",title:"把家常食材，\n做出厚实滋味。",lead:"从一个“酿”字，读懂食材之间的搭配。",body:"客家风味可以从酿豆腐、焖煮和擂茶认识。“酿”把馅料填入豆腐等食材中，再经过煎或焖，让内外彼此吸味。常见食材经过细致处理，成为饱含家常气息的一餐。",note:"“酿”是一个可以看见的动作",detail:"外层包住馅料，汤汁在加热时进入食材。先观察结构，再理解做法，会更容易记住一道菜。",source:"culture",art:"culture-hakka.jpg",position:"50% 50%",features:["酿与填馅","焖煮与吸味","擂茶"]},
 {id:"table",label:"入席",title:"故事读完，\n一起走进厨房。"}
];
let culturePage=0,cultureBusy=false,cultureToken=0,cultureDirection=1;
function cultureTimeline(){
 return `<div class="culture-timeline"><nav aria-label="粤菜历史时间轴"><span>历史脉络</span>${cultureChapters.slice(1,6).map((d,i)=>`<button data-culture-page="${i+1}" ${culturePage===i+1?'aria-current="step"':''}><i></i>${d.label}</button>`).join("")}</nav><nav aria-label="地方风味章节"><span>地方风味</span>${cultureChapters.slice(6,9).map((d,i)=>`<button data-culture-page="${i+6}" ${culturePage===i+6?'aria-current="step"':''}>${d.label}</button>`).join("")}</nav></div>`;
}
function cultureStory(){
 const slug=location.hash.split('/')[1]||'opening';culturePage=Math.max(0,cultureChapters.findIndex(d=>d.id===slug));
 const d=cultureChapters[culturePage];
 let content;
 if(culturePage===0)content=`<section class="culture-scene culture-prologue"><img class="culture-main-art" src="assets/village.jpg" alt="粤乡膳知原创岭南村落长卷"><div class="culture-opening-copy"><p class="eyeline">粤乡膳知 · 粤菜源流</p><h1>${d.title.replace('\n','<br>')}</h1><p>沿着时间，读一桌岭南风味。</p><button data-culture-page="1" class="culture-start">翻开故事 <span>↗</span></button></div><div class="culture-cover-footer"><span>秦汉 → 唐宋 → 明清 → 民国 → 当代</span><span>广府 · 潮州 · 客家</span></div></section>`;
 else if(culturePage===9)content=`<section class="culture-scene culture-finish"><figure><img class="culture-main-art" src="assets/picnic.jpg" alt="粤味伙伴围坐分享餐桌"></figure><div class="culture-copy"><p class="eyeline">粤菜源流 · 这一章的尾声</p><h1>${d.title.replace('\n','<br>')}</h1><p class="culture-lead">从山海物产，到通商交流，再到三种地方风味，粤菜的故事最终回到每个人的餐桌。</p><p>带着对食材与火候的好奇，跟九位伙伴做一桌家常菜。</p><a class="culture-start" href="#library">进入九道食谱 <span>↗</span></a></div></section>`;
 else content=`<section class="culture-scene culture-chapter ${culturePage>=6?'culture-region':''} ${d.portrait?'culture-portrait':''}" style="--era-tone:${['','#e6d6b6','#c8dbd7','#dfc5af','#e4c1b8','#dbd6b8','#ead2ab','#c6d8d1','#d9c3ad'][culturePage]}"><figure class="culture-illustration" ${d.portrait?`style="--scene-art:url(assets/${d.art})"`:""}><img class="culture-main-art" src="assets/${d.art}" alt="${d.alt||(culturePage>=6?d.label+'餐桌的卡通示意插画':'粤乡膳知原创场景插画')}" style="object-position:${d.position}"><figcaption>${d.portrait?'《粤乡膳知》· 历史故事示意':culturePage>=6?'粤味伙伴带你认识地方风味':'《粤乡膳知》原创场景 · 氛围插画'}</figcaption><span class="culture-era" aria-hidden="true">${d.label}</span></figure><div class="culture-copy"><p class="eyeline">${d.period}</p><h1>${d.title.replace('\n','<br>')}</h1><p class="culture-lead">${d.lead}</p><p>${d.body}</p>${d.features?`<div class="culture-flavours">${d.features.map(t=>`<span>${t}</span>`).join('')}</div>`:''}<aside class="culture-note"><h2>${d.note}</h2><p>${d.detail}</p></aside><div class="culture-reference">${source(d.source)}</div></div></section>`;
 return `<article class="culture-reader" aria-label="粤菜历史与地方风味分页故事">${content}${culturePage?cultureTimeline():''}<div class="culture-controls"><button data-culture-page="${culturePage-1}" ${culturePage===0?'disabled':''}>← 上一页</button><span aria-live="polite">${String(culturePage+1).padStart(2,'0')} / 10 · ${d.label}</span>${culturePage<9?`<button data-culture-page="${culturePage+1}">${culturePage===0?'下一页 · 故事开始':'下一页 · '+cultureChapters[culturePage+1].label} →</button>`:'<a href="#library">进入食谱 →</a>'}</div></article>`;
}
function cancelCulture(){cultureToken++;cultureBusy=false}
function enterCulture(){
 if(!motion)return;
 const root=document.querySelector('.culture-reader');if(!root)return;
 root.querySelector('.culture-scene').animate([{opacity:.45,clipPath:`inset(0 ${cultureDirection>0?'14%':'0'} 0 ${cultureDirection<0?'14%':'0'} round 24px)`},{opacity:1,clipPath:'inset(0 0 0 0 round 24px)'}],{duration:650,easing:'cubic-bezier(.16,1,.3,1)'});
 root.querySelectorAll('.culture-main-art').forEach(el=>el.animate([{transform:`scale(1.08) translateX(${cultureDirection*12}px)`},{transform:'scale(1) translateX(0)'}],{duration:1100,easing:'cubic-bezier(.16,1,.3,1)'}));
 root.querySelectorAll('.culture-copy>* ,.culture-opening-copy>*').forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:650,delay:100+i*65,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
}
async function changeCulture(to){
 if(cultureBusy||to<0||to>=cultureChapters.length||to===culturePage)return;
 cultureBusy=true;cultureDirection=to>culturePage?1:-1;
 const token=++cultureToken,scene=document.querySelector('.culture-scene');
 if(motion&&scene){const animation=scene.animate([{opacity:1,transform:'translateX(0) scale(1)'},{opacity:.25,transform:`translateX(${-cultureDirection*45}px) scale(.975)`}],{duration:280,easing:'ease-in',fill:'forwards'});await animation.finished.catch(()=>{});}
 if(token!==cultureToken)return;
 location.hash='culture/'+cultureChapters[to].id;
}
document.addEventListener('click',event=>{const b=event.target.closest('[data-culture-page]');if(b)changeCulture(Number(b.dataset.culturePage))});
document.addEventListener('keydown',event=>{
 if(!document.querySelector('.culture-reader')||event.altKey||event.ctrlKey||event.metaKey||event.target.matches('input,textarea,select'))return;
 if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();changeCulture(culturePage+(event.key==='ArrowRight'?1:-1))}
});
