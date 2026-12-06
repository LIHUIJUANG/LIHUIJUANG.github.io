
"use strict";
const cookingQuestions={
 chicken:"竹荪为什么晚放？",lamb:"蔬菜为什么分次下锅？",pigeon:"皮色怎样慢慢形成？",
 pork:"怎样煲出软糯口感？",beef:"为什么先炖肉，再加薯仔？",duck:"怎样做出红亮鸭皮？",
 frog:"姜葱为什么分两次用？",rabbit:"香菇为什么先炒？",turtle:"隔水炖怎样传热？"
};
function recipeChapter(d,page){
 const n=notes[d.id],guide=`<img class="sample-guide" src="${img(d)}" alt="${d.role}向导">`;
 if(page===0)return `<section class="folio sample-cover sample-page"><figure class="sample-poster"><img class="character-poster" src="assets/poster-${d.id}.jpg" alt="${d.role}原创三维海报"></figure><div class="sample-cover-copy"><span class="eyeline">${d.role}的厨房 · ${d.method}</span><h1>${d.name}</h1><div><h2>从粤乡，到餐桌。</h2><p>${d.line}</p><p class="sample-meta">${d.time} · 约 2 人份</p></div>${guide}</div><button class="sample-peek" data-pageby="1"><span>认识这位厨房伙伴</span><strong>${d.role}的食材故事 ↗</strong><img src="${img(d,"scene")}" alt=""></button></section>`;
 if(page===1)return `<section class="folio sample-story sample-page"><div class="sample-hero"><figure class="sample-scene"><img src="${img(d,"scene")}" alt="${d.role}原创三维场景"></figure><div class="sample-heading"><span class="eyeline">食材背景 · 粤味伙伴</span><h1>认识<br><em>${d.role}</em></h1><p>${d.line}</p>${guide}</div></div><div class="sample-story-bottom"><section class="sample-origin"><span class="eyeline">从食材，读懂这道菜</span><h2>鲜味的主角</h2><p>${foodBackground[d.id]}</p></section><figure class="sample-detail"><img src="${panel(d,3)}" alt="${d.role}示范${n.actions[2]}"><figcaption>${n.actions[2]}</figcaption></figure><section class="sample-pair"><h2>${cookingQuestions[d.id]}</h2><p>${n.intro}</p><button class="sample-text-next" data-pageby="1">接着认识这道菜的食材 <span>↗</span></button></section></div></section>`;
 if(page===2)return `<section class="folio sample-prep sample-page"><div class="sample-prep-art"><div class="sample-prep-heading"><span class="eyeline">${d.name} · 约 2 人份</span><h1>备好食材，<br>让鲜味入席。</h1></div><div class="dissection">${ill(d,0,d.name+"食材分层图")}<div class="view-switch"><button data-food-view="split" aria-pressed="true">拆解</button><button data-food-view="whole" aria-pressed="false">成菜</button></div></div></div><div class="sample-shopping"><span class="eyeline">下锅前，先备齐</span><h2>今天的备料清单</h2><p>${d.choose}</p><div class="grocery">${d.ingredients.split("｜").map((s,i)=>`<details ${i===1?'open':''}><summary>${s}</summary><p>${n.parts[i]}</p></details>`).join("")}</div><aside class="sample-note">${guide}<p><b>留意食材的状态</b><br>${n.checks[0]}</p></aside><button class="sample-text-next" data-pageby="1">食材齐了，开始下厨 <span>↗</span></button></div></section>`;
 if(page<6){
  const k=page-3;
  return `<section class="folio cooking-page sample-page cooking-${k}"><div class="cooking-visual"><div class="cooking-label"><span>${d.role}的厨房</span><b>做法 ${k+1} / 3</b></div><div class="action-art">${ill(d,k+1,d.role+"示范"+n.actions[k])}</div></div><div class="cooking-copy"><span class="eyeline">${d.name} · ${d.method}</span><h1>${n.actions[k]}</h1><p class="cooking-direction">${d.steps[k]}</p><aside class="checkpoint"><b>做到什么状态？</b><p>${n.checks[k]}</p></aside><div class="cooking-guide">${guide}<div><small>记住这道菜的小诀窍</small><p>${d.line}</p></div></div><button class="sample-text-next" data-pageby="1">${k<2?"接下来 · "+n.actions[k+1]:"完成了，看看营养搭配"} <span>↗</span></button></div></section>`;
 }
 return `<section class="folio plate-page sample-page"><div class="plate-top"><figure><img src="${img(d,"dish")}" alt="${d.name}成菜"></figure><div><span class="eyeline">从厨房，回到餐桌</span><h1>${d.name}</h1><p>${d.line}</p></div></div><div class="plate-bottom"><section><span class="eyeline">营养作用</span><h2>${nutritionFocus[d.id][0]}</h2><p>${nutritionFocus[d.id][1]}</p><div class="references">${source(nutritionFocus[d.id][2])}</div></section><section class="plate-pair">${guide}<h2>怎样配成一餐</h2><p>${n.pair}</p>${source("nutrition")}</section></div><button class="sample-peek" data-pageby="1"><strong>${recipes.indexOf(d)===8?"读完九道菜，进入尾声":"再认识一位粤味伙伴"} ↗</strong></button></section>`;
}
function sampleMotion(event){
 const scene=event.target.closest('.sample-scene,.sample-poster');
 if(!scene||!motion||turn||event.pointerType!=="mouse")return;
 const box=scene.getBoundingClientRect();
 scene.style.setProperty('--scene-x',((event.clientX-box.left)/box.width-.5)*10+'px');
 scene.style.setProperty('--scene-y',((event.clientY-box.top)/box.height-.5)*8+'px');
}
document.addEventListener('pointermove',sampleMotion);
document.addEventListener('pointerout',event=>{
 const scene=event.target.closest('.sample-scene,.sample-poster');
 if(scene&&!scene.contains(event.relatedTarget)){scene.style.setProperty('--scene-x','0px');scene.style.setProperty('--scene-y','0px')}
});
