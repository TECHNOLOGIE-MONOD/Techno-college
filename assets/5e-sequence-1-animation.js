"use strict";
(() => {
  const num = Number(new URLSearchParams(location.search).get("activite"));
  const n = Number.isInteger(num) && num >= 1 && num <= ACTIVITIES.length ? num : 1;
  const activity = ACTIVITIES[n - 1], key = "techno-5e-s1-v1-"+n, root = document.querySelector("#lab");
  const fresh = () => ({stage:0,stages:activity.stages.map(() => ({})),finished:false});
  let state = fresh(), storeOK=true, selected=null, feedback={kind:"",text:""};
  try{const saved=JSON.parse(localStorage.getItem(key));if(saved && Number.isInteger(saved.stage)&&saved.stage>=0&&saved.stage<activity.stages.length&&Array.isArray(saved.stages)&&saved.stages.length===activity.stages.length){state=saved;}}catch{storeOK=false;}
  function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{storeOK=false;}if(!storeOK)document.querySelector("#storage-status").textContent="L’enregistrement automatique n’est pas disponible sur cet appareil. Télécharge impérativement ton bilan à la fin.";}
  function el(tag,props={},...children){const e=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==="class")e.className=v;else if(k==="text")e.textContent=v;else if(k==="on")for(const [event,callback] of Object.entries(v))e.addEventListener(event,callback);else if(k==="style")for(const [name,value] of Object.entries(v))e.style.setProperty(name,value);else if(k==="disabled")e.disabled=v;else e.setAttribute(k,v);}for(const c of children.flat()){if(c!==null&&c!==undefined)e.append(typeof c==="string"?document.createTextNode(c):c);}return e;}
  function button(text,fn,secondary=false,disabled=false){return el("button",{type:"button",class:"button"+(secondary?" secondary":""),on:{click:fn},disabled},text);}
  function announce(kind,text){feedback={kind,text};const node=root.querySelector("#feedback");if(node){node.className="feedback "+kind;node.textContent=text;}}
  function feedbackElement(){return el("div",{id:"feedback",class:"feedback "+feedback.kind,role:"status","aria-live":"polite",text:feedback.text});}
  function scrollHeading(){const title=root.querySelector("h2");if(title){title.setAttribute("tabindex","-1");title.focus({preventScroll:true});root.scrollIntoView({block:"start",behavior:"auto"});}}
  function nextStage(){if(state.stage<activity.stages.length-1)state.stage++;else state.finished=true;selected=null;feedback={kind:"",text:""};save();render();scrollHeading();}
  function header(stage){root.append(el("span",{class:"lab-kicker",text:"Étape "+(state.stage+1)+" sur "+activity.stages.length}),el("h2",{text:stage.title}),el("p",{class:"lab-instructions",text:stage.instructions}));}
  function actions(...items){const wrap=el("div",{class:"lab-actions"},...items);root.append(wrap);return wrap;}
  function itemElement(it,i,click){return el("button",{type:"button",class:"object-card","aria-pressed":String(selected===i),draggable:"true","data-object":String(i),on:{click,dragstart:event=>{selected=i;event.dataTransfer.setData("text/plain",String(i));event.dataTransfer.effectAllowed="move";syncSelection();},dragend:()=>{root.querySelectorAll(".drop-zone").forEach(z=>z.classList.remove("drag-over"));}}},el("span",{class:"glyph","aria-hidden":"true",text:it.icon}),el("span",{text:it.name}),it.detail?el("small",{text:it.detail}):null);}
  function syncSelection(){root.querySelectorAll("[data-object]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.object)===selected)));}
  function renderSort(stage,s){
    s.placed=s.placed||{};s.mistakes=s.mistakes||0;
    const remaining=stage.items.map((it,i)=>({it,i})).filter(({i})=>!(i in s.placed));
    root.append(el("p",{class:"quiz-counter",text:(stage.items.length-remaining.length)+" sur "+stage.items.length+" objets classés"}));
    const bank=el("div",{class:"object-bank","aria-label":"Objets à classer"});
    for(const {it,i} of remaining)bank.append(itemElement(it,i,()=>{selected=i;syncSelection();announce("info","Objet choisi : "+it.name+". Sélectionne sa famille.");}));
    if(!remaining.length)bank.append(el("p",{class:"lab-example",text:"✓ Tous les objets ont été classés."}));
    root.append(bank);
    const zones=el("div",{class:"drop-grid","aria-label":"Familles de classement"});
    function place(category){if(selected===null||!(selected in stage.items)||selected in s.placed){announce("info","Choisis d’abord un objet à classer.");return;}const i=selected,it=stage.items[i];
      if(it.category!==category){s.mistakes++;save();announce("bad","Pas encore. Observe l’objet, son rôle ou sa matière, puis essaie une autre famille.");return;}
      s.placed[i]=category;selected=null;save();feedback={kind:"good",text:"✓ "+it.why};render();const focus=root.querySelector("[data-object]")||root.querySelector("#continue");if(focus)focus.focus({preventScroll:true});
    }
    stage.categories.forEach((name,category)=>{const assigned=Object.entries(s.placed).filter(([,v])=>v===category);
      const zone=el("button",{type:"button",class:"drop-zone","aria-label":"Classer dans "+name,on:{click:()=>place(category),dragover:e=>{e.preventDefault();e.currentTarget.classList.add("drag-over");},dragleave:e=>e.currentTarget.classList.remove("drag-over"),drop:e=>{e.preventDefault();e.currentTarget.classList.remove("drag-over");const transferred=e.dataTransfer.getData("text/plain");const i=Number(transferred);if(transferred!==""&&Number.isInteger(i)&&i>=0&&i<stage.items.length)selected=i;place(category);}}},el("span",{class:"zone-label",text:name}),assigned.length?el("span",{class:"zone-items"},...assigned.map(([i])=>el("span",{class:"sorted-item",text:stage.items[i].icon+" "+stage.items[i].name}))):el("span",{class:"zone-placeholder",text:"Déposer ou cliquer ici"}));zones.append(zone);});
    root.append(zones,feedbackElement());
    const next=button("Étape suivante",nextStage,false,remaining.length>0);next.id="continue";actions(el("span",{class:"note",text:"Tu peux réessayer autant que nécessaire."}),next);
  }
  function noticeBlock(notice){
    const table=el("table",{},el("thead",{},el("tr",{},...notice.headers.map(t=>el("th",{scope:"col",text:t})))),el("tbody",{},...notice.rows.map(row=>el("tr",{},...row.map(t=>el("td",{text:t}))))));
    return el("div",{class:"notice"},el("strong",{text:notice.title}),el("div",{class:"scroll-table"},table));
  }
  function renderQuiz(stage,s){
    s.index=Number.isInteger(s.index)?Math.min(s.index,stage.questions.length-1):0;s.answered=s.answered||{};s.mistakes=s.mistakes||0;s.lastWrong=s.lastWrong||{};
    const i=s.index,question=stage.questions[i],correct=s.answered[i]===question.answer;
    root.append(el("p",{class:"quiz-counter",text:"Question "+(i+1)+" / "+stage.questions.length}));
    const block=el("div",{class:"question-panel"},el("div",{class:"question-title"},el("span",{class:"question-icon","aria-hidden":"true",text:question.icon}),el("span",{text:question.question})));
    if(question.notice)block.append(noticeBlock(question.notice));
    const choices=el("div",{class:"choice-list","aria-label":"Réponses possibles"});
    question.options.forEach((option,idx)=>{
      const b=el("button",{type:"button",class:"choice"+(correct&&idx===question.answer?" correct":(!correct&&s.lastWrong[i]===idx?" wrong":"")),disabled:correct,"aria-pressed":String(correct&&idx===question.answer),on:{click:()=>{
        if(idx!==question.answer){s.mistakes++;s.lastWrong[i]=idx;save();feedback={kind:"bad",text:"Pas tout à fait. Relis les informations et essaie une autre réponse."};render();return;}
        s.answered[i]=idx;delete s.lastWrong[i];save();feedback={kind:"good",text:"✓ "+question.explain};render();root.querySelector("#continue")?.focus({preventScroll:true});
      }}},option);choices.append(b);
    });block.append(choices);root.append(block);if(correct)feedback={kind:"good",text:"✓ "+question.explain};root.append(feedbackElement());
    const next=button(i+1===stage.questions.length?"Étape suivante":"Question suivante",()=>{if(i+1===stage.questions.length)nextStage();else{s.index++;feedback={kind:"",text:""};save();render();scrollHeading();}},false,!correct);next.id="continue";actions(el("span",{class:"note",text:"Une explication apparaît après une réponse correcte."}),next);
  }
  function renderRank(stage,s){
    s.rank=Array.isArray(s.rank)?s.rank:[];s.reasons=s.reasons||{};
    const catalog=el("div",{class:"catalogue","aria-label":"Catalogue des sacs"});
    stage.products.forEach((p,i)=>{
      const pos=s.rank.indexOf(i);catalog.append(el("button",{type:"button",class:"product-option","aria-pressed":String(pos!==-1),"data-product":String(i),on:{click:()=>{
        if(pos!==-1){s.rank.splice(pos,1);delete s.reasons[i];}else if(s.rank.length<3)s.rank.push(i);else{announce("info","Tu as déjà choisi trois sacs. Désélectionne l’un des modèles pour le remplacer.");return;}
        feedback={kind:"info",text:s.rank.length+" / 3 modèles sélectionnés."};save();render();root.querySelector('[data-product="'+i+'"]')?.focus({preventScroll:true});
      }}},el("span",{class:"rank-badge",text:pos===-1?"":String(pos+1)}),el("span",{class:"product-front","data-mark":p.mark,style:{"--bag":p.color},"aria-hidden":"true"}),el("strong",{text:p.n}),el("small",{text:p.detail})));
    });root.append(catalog);
    const list=el("div",{class:"rank-list"}),reasons=["La couleur me plaît","J’aime le style général","Le motif me plaît","J’aime son aspect sobre","Je préfère cette combinaison de couleurs et de motifs"];
    s.rank.forEach((i,pos)=>{const id="reason-"+i,select=el("select",{id,on:{change:e=>{s.reasons[i]=e.target.value;save();update();}}},el("option",{value:"",text:"Choisir une raison…"}),...reasons.map(r=>el("option",{value:r,text:r})));select.value=s.reasons[i]||"";list.append(el("div",{class:"rank-row"},el("label",{for:id,text:(pos+1)+". "+stage.products[i].n+" — Ma raison"}),select));});root.append(list,feedbackElement());
    const next=button("Valider mon classement",()=>{s.complete=true;save();nextStage();});next.id="continue";
    function update(){next.disabled=s.rank.length!==3||!s.rank.every(i=>Boolean(s.reasons[i]));}update();actions(el("span",{class:"note",text:"Il n’y a pas de mauvais ordre de préférence. Il faut trois choix et trois raisons."}),next);
  }
  function renderReflection(stage,s){
    root.append(el("div",{class:"lab-example",text:stage.reminder}),el("label",{for:"reflection",class:"question-title",text:stage.prompt}));
    const input=el("textarea",{id:"reflection",class:"lab-text",rows:"5",placeholder:stage.placeholder,maxlength:"1500","aria-describedby":"reflection-help",on:{input:e=>{s.text=e.target.value;save();next.disabled=!s.text.trim();}}});
    input.value=s.text||"";root.append(input,el("p",{id:"reflection-help",class:"note",text:"Cette réponse personnelle n’est pas notée automatiquement."}));
    const next=button("Terminer et voir mon bilan",()=>{s.text=input.value.trim();if(s.text){save();nextStage();}},false,!(s.text||"").trim());next.id="continue";actions(next);
  }
  function reportText(){
    const lines=["TECHNO-COLLÈGE — TECHNOLOGIE 5e — SÉQUENCE 1","Activité "+n+" : "+activity.title,"Bilan de travail — "+new Date().toLocaleDateString("fr-FR"),""];
    activity.stages.forEach((stage,i)=>{const s=state.stages[i];lines.push((i+1)+". "+stage.title);
      if(stage.type==="sort"){for(const [j,category] of Object.entries(s.placed||{}))lines.push("  "+stage.items[j].name+" : "+stage.categories[category]);lines.push("  Essais à corriger : "+(s.mistakes||0));}
      if(stage.type==="quiz"){for(const [j,answer] of Object.entries(s.answered||{})){const question=stage.questions[j];lines.push("  "+question.question+" — "+question.options[answer]);}lines.push("  Essais à corriger : "+(s.mistakes||0));}
      if(stage.type==="rank"){(s.rank||[]).forEach((j,pos)=>lines.push("  "+(pos+1)+". "+stage.products[j].n+" — "+s.reasons[j]));}
      if(stage.type==="reflect")lines.push("  "+stage.prompt,"  "+(s.text||""));
      lines.push("");
    });lines.push("À retenir : "+activity.takeaway,"","Bilan d’entraînement, pas une note d’évaluation.");return lines.join("\n");
  }
  function download(){const blob=new Blob(["\ufeff"+reportText()],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=el("a",{href:url,download:"5e-sequence-1-activite-"+n+"-bilan.txt"});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
  function renderComplete(){
    let solved=0,mistakes=0;activity.stages.forEach((stage,i)=>{const s=state.stages[i];if(stage.type==="sort")solved+=Object.keys(s.placed||{}).length;if(stage.type==="quiz")solved+=Object.keys(s.answered||{}).length;mistakes+=s.mistakes||0;});
    root.append(el("span",{class:"complete-mark","aria-hidden":"true",text:"✓"}),el("h2",{text:"Activité terminée !"}),el("p",{class:"lab-instructions",text:"Bravo, tu as terminé le parcours. Télécharge ton bilan pour conserver la trace de ton travail."}),el("div",{class:"summary-metrics"},el("div",{class:"summary-metric"},el("strong",{text:String(solved)}),"Classements et réponses validés"),el("div",{class:"summary-metric"},el("strong",{text:String(mistakes)}),"Essais corrigés"),el("div",{class:"summary-metric"},el("strong",{text:"100 %"}),"Parcours terminé")),el("div",{class:"lab-example"},el("strong",{text:"À retenir"}),el("p",{text:activity.takeaway})),el("h3",{text:"Ma réponse personnelle"}),el("p",{text:state.stages[activity.stages.length-1].text||""}),el("p",{class:"note",text:"Cette activité est un entraînement : les essais ne constituent pas une note."}));
    actions(button("Télécharger mon bilan",download),n<ACTIVITIES.length?el("a",{class:"button secondary",href:"5e-sequence-1-animation.html?activite="+(n+1),text:"Activité suivante"}):el("a",{class:"button secondary",href:"5e-sequence-1.html#connaissances",text:"Revoir la synthèse"}));
  }
  function render(){
    root.replaceChildren();
    const progress=state.finished?100:Math.round(state.stage/activity.stages.length*100);
    document.querySelector("#activity-progress").value=progress;document.querySelector("#stage-count").textContent=state.finished?"Parcours terminé":"Étape "+(state.stage+1)+" / "+activity.stages.length;
    document.querySelector("#stage-percent").textContent=progress+" %";
    if(state.finished){renderComplete();return;}
    const stage=activity.stages[state.stage],s=state.stages[state.stage];header(stage);
    if(stage.type==="sort")renderSort(stage,s);else if(stage.type==="quiz")renderQuiz(stage,s);else if(stage.type==="rank")renderRank(stage,s);else if(stage.type==="reflect")renderReflection(stage,s);
  }
  document.title=activity.title+" · 5e · Techno-Collège";document.querySelector("#activity-label").textContent="5e · Séquence 1 · Activité "+n;
  document.querySelector("#activity-title").textContent=activity.title;document.querySelector("#activity-description").textContent=activity.description;
  const nav=document.querySelector("#activity-nav");ACTIVITIES.forEach((a,i)=>{const link=el("a",{href:"5e-sequence-1-animation.html?activite="+(i+1),text:(i+1)+" · "+a.short});if(i===n-1)link.setAttribute("aria-current","page");nav.append(link);});
  document.querySelector("#reset").addEventListener("click",()=>{if(!confirm("Recommencer cette activité et effacer ses réponses enregistrées sur cet appareil ?"))return;state=fresh();selected=null;feedback={kind:"",text:""};save();render();scrollHeading();});
  render();if(!storeOK)save();
})();
