(() => {
"use strict";
const root=document.getElementById("robofoot-quiz");
if(!root)return;
const $=id=>document.getElementById(id);
const groups=[
 {code:"CCRI12",title:"Modes de représentation et croquis",page:1},
 {code:"OST31",title:"Fonctions et solutions techniques",page:2},
 {code:"OST33",title:"Comparaison et choix",page:3},
 {code:"OST32",title:"Développement durable et cycle de vie",page:4}
];
const questions=[
 {g:0,n:1,t:"Quel document sert à présenter rapidement une idée à main levée ?",o:["Un graphique","Un croquis","Un algorithme"],a:[1],e:"Le croquis est un dessin simplifié à main levée. Le graphique compare des données et l’algorithme décrit des instructions."},
 {g:0,n:2,t:"Lequel de ces documents représente une maquette ou un modèle d’habitation ?",o:["Document A","Document B","Document C"],imgs:["schema","maquette","croquis"],a:[1],e:"Le document B représente les volumes et l’agencement d’une habitation. A est un schéma de réseau ; C est un croquis en cours de réalisation."},
 {g:0,n:3,t:"Quels éléments sont attendus pour présenter un croquis fonctionnel ?",hint:"Plusieurs réponses sont possibles : coche toutes les bonnes réponses.",o:["Un titre qui identifie la solution","Des pièces légendées","Une flèche indiquant le mouvement","Un prix en euros pour chaque pièce"],a:[0,1,2],multi:true,e:"Le titre, les légendes et la flèche permettent de comprendre la solution et son mouvement. Le prix relève plutôt d’un autre document, comme une grille de décision."},
 {g:0,n:4,t:"Une agrafeuse fonctionne grâce à un levier pivotant qui entraîne le poussoir vers le bas. Quelle annotation explique correctement son fonctionnement ?",o:["Le levier tourne autour de son axe et le poussoir descend.","Le levier effectue uniquement une translation horizontale.","Le poussoir tourne autour du papier et le levier reste immobile."],a:[0],e:"La rotation du levier entraîne la translation du poussoir. Un croquis peut indiquer les deux mouvements avec une flèche courbe et une flèche droite."},
 {g:1,n:1,t:"Quelle est la fonction d’usage d’un ventilateur ?",o:["Faire tourner un moteur","Brasser l’air pour rafraîchir l’utilisateur","Alimenter une carte électronique"],a:[1],e:"La fonction d’usage exprime le service rendu à l’utilisateur : brasser l’air. Faire tourner un moteur est une fonction technique."},
 {g:1,n:2,t:"Associe chaque terme à sa catégorie.",match:[["Éclairer une pièce",["Fonction d’usage","Fonction technique","Solution technique"],0],["Convertir l’énergie électrique en lumière",["Fonction d’usage","Fonction technique","Solution technique"],1],["Lampe LED",["Fonction d’usage","Fonction technique","Solution technique"],2]],e:"La fonction d’usage répond au besoin ; la fonction technique est une action nécessaire ; la solution est l’élément qui la réalise."},
 {g:1,n:3,t:"Complète les associations de fonctions et de solutions d’une porte automatique.",match:[["Détecter une personne",["Courroie","Capteur de présence","Moteur"],1],["Mettre la porte en mouvement",["Capteur de présence","Moteur","Rail"],1],["Guider la porte",["Moteur","Courroie","Rail"],2]],e:"Le capteur détecte, le moteur produit le mouvement, et le rail guide la porte. Une fonction s’exprime par un verbe ; une solution nomme le composant."},
 {g:1,n:4,t:"Pour ouvrir automatiquement une porte coulissante, deux solutions sont proposées. Lesquelles répondent au même besoin ?",hint:"Coche toutes les solutions qui peuvent transmettre le mouvement à la porte.",multi:true,o:["Pignon et crémaillère","Courroie et poulies","Un capteur de luminosité","Un afficheur"],a:[0,1],e:"Pignon-crémaillère et courroie-poulies peuvent transmettre le mouvement. Le capteur acquiert une information et l’afficheur communique une information."},
 {g:2,n:1,t:"Quel critère est amélioré lorsque des pièces détachées restent disponibles ?",o:["La réparabilité et la durabilité","La couleur","La vitesse de transmission des données"],a:[0],e:"Les pièces détachées permettent de réparer le produit et de prolonger sa durée d’utilisation."},
 {g:2,n:2,t:"Un objet doit obligatoirement peser moins de 200 g. Que faire d’une proposition de 250 g qui obtient pourtant le meilleur total dans la grille ?",o:["La choisir car son total est le meilleur.","Ne pas la retenir sans modification : elle ne respecte pas l’exigence.","Ignorer la masse car elle ne concerne que le transport."],a:[1],e:"Une exigence obligatoire doit être respectée. Une bonne note globale ne compense pas une non-conformité si cette exigence est impérative."},
 {g:2,n:3,t:"Quel matériau respecte toutes les exigences d’un support de lampe ?",context:"Exigences impératives : masse ≤ 150 g, bonne rigidité, coût ≤ 8 €. Les valeurs sont fictives pour cet exercice.",table:[["Matériau","Masse","Rigidité","Coût"],["Acier","220 g","Bonne","5 €"],["Contreplaqué","100 g","Bonne","6 €"],["Mousse","50 g","Faible","3 €"]],o:["Acier","Contreplaqué","Mousse"],a:[1],e:"Le contreplaqué répond aux trois exigences. L’acier dépasse 150 g et la mousse n’a pas la rigidité demandée."},
 {g:2,n:4,t:"Deux mécanismes satisfont les exigences obligatoires. Quelle conclusion suit la grille de décision ?",context:"Barème : 1 = faible, 2 = moyen, 3 = satisfaisant. Les trois critères ont le même poids.",table:[["Critère","Solution A","Solution B"],["Fiabilité","3","2"],["Coût","2","3"],["Réparabilité","3","1"]],o:["B est préférable car elle coûte moins cher.","A obtient 8/9 et B 6/9 ; A est mieux classée selon cette grille.","Les deux solutions sont à égalité."],a:[1],e:"A = 3 + 2 + 3 = 8 ; B = 2 + 3 + 1 = 6. Avec ces critères et ce barème, A est mieux classée, même si B a une meilleure note de coût."},
 {g:3,n:1,t:"Quels sont les trois piliers du développement durable ?",hint:"Coche exactement les trois piliers.",multi:true,o:["Économique","Esthétique","Social","Environnemental"],a:[0,2,3],e:"Le développement durable associe l’économie, le bien-être et l’équité des personnes, ainsi que la préservation des ressources et de l’environnement."},
 {g:3,n:2,t:"Replace les étapes du cycle de vie dans leur ordre.",match:[["Étape 1",["Extraction","Fabrication","Transport","Utilisation","Fin de vie"],0],["Étape 2",["Extraction","Fabrication","Transport","Utilisation","Fin de vie"],1],["Étape 3",["Extraction","Fabrication","Transport","Utilisation","Fin de vie"],2],["Étape 4",["Extraction","Fabrication","Transport","Utilisation","Fin de vie"],3],["Étape 5",["Extraction","Fabrication","Transport","Utilisation","Fin de vie"],4]],e:"Extraction des matières premières → fabrication → transport → utilisation → fin de vie."},
 {g:3,n:3,t:"Associe chaque argument au pilier correspondant.",match:[["Le prix reste accessible.",["Économique","Social","Environnemental"],0],["La poignée est facile à saisir, même pour une personne ayant des difficultés motrices.",["Économique","Social","Environnemental"],1],["Le produit est démontable et ses matériaux peuvent être triés.",["Économique","Social","Environnemental"],2]],e:"Le prix concerne le pilier économique ; l’accessibilité concerne le pilier social ; le tri des matériaux et la réduction des déchets concernent l’environnement."},
 {g:3,n:4,t:"Une enceinte portable ne fonctionne plus car sa batterie est usée. Quel choix est le mieux argumenté ?",o:["La jeter avec les ordures ménagères, sans autre recherche.","Remplacer la batterie si c’est possible et déposer l’ancienne dans une filière adaptée : cela peut limiter le coût et les déchets.","Acheter systématiquement une enceinte neuve, car le neuf est toujours plus durable."],a:[1],e:"La réparation, lorsqu’elle est possible et sûre, prolonge la durée de vie de l’objet et peut éviter l’achat d’un produit neuf. Une batterie usagée doit être déposée dans une filière adaptée."}
];
const images={schema:"assets/quiz-s4-schema.jpeg",maquette:"assets/quiz-s4-maquette.jpeg",croquis:"assets/quiz-s4-croquis.jpeg"};
let index=0,answers=[],locked=false;
const node=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e};
function section(start,play,result){$("rf-start").hidden=!start;$("rf-play").hidden=!play;$("rf-results").hidden=!result;}
function render(){
 locked=false;
 const q=questions[index],g=groups[q.g];
 $("rf-step").textContent="Question "+(index+1)+" / "+questions.length;
 $("rf-meter").value=index;
 $("rf-comp").textContent=g.code+" — "+g.title;
 $("rf-level").textContent="Niveau N"+q.n;
 $("rf-question").textContent=q.t;
 $("rf-context").textContent=q.context||"";
 $("rf-help").href="ressources/3e/sequence-4/structuration-connaissances.pdf#page="+g.page;
 $("rf-message").textContent="";$("rf-message").className="";
 $("rf-check").hidden=false;$("rf-check").disabled=false;$("rf-next").hidden=true;
 $("rf-next").textContent=index===questions.length-1?"Voir mon bilan →":"Question suivante →";
 const options=$("rf-options");options.replaceChildren();
 if(q.table){const tab=node("table",undefined,"rf-table");q.table.forEach((row,i)=>{const tr=node("tr");row.forEach(x=>{const cell=node(i===0?"th":"td",x);if(i===0)cell.scope="col";tr.append(cell)});tab.append(tr)});options.append(tab)}
 if(q.match){q.match.forEach((row,i)=>{const div=node("div",undefined,"rf-match");const label=node("label",row[0]);label.htmlFor="rf-match-"+i;const select=node("select");select.id=label.htmlFor;select.name="rf-match";const placeholder=node("option","Choisir une réponse…");placeholder.value="";select.append(placeholder);row[1].forEach((value,j)=>{const op=node("option",value);op.value=String(j);select.append(op)});div.append(label,select);options.append(div)})}
 else{const fs=node("fieldset");fs.append(node("legend",q.hint||"Choisis une réponse."));const choices=node("div",undefined,q.imgs?"rf-visual":"");q.o.forEach((label,i)=>{const l=node("label",undefined,"rf-choice");const inp=node("input");inp.type=q.multi?"checkbox":"radio";inp.name="rf-answer";inp.value=String(i);l.append(inp);if(q.imgs){const img=node("img");img.src=images[q.imgs[i]];img.alt=({schema:"Appareils et équipements reliés par des traits.",maquette:"Vue miniature en volume de pièces meublées.",croquis:"Main dessinant le contour d’un objet sur papier."})[q.imgs[i]];img.loading="lazy";l.append(img)}l.append(node("span",label));choices.append(l)});fs.append(choices);options.append(fs)}
 $("rf-question").focus();
}
function score(q,given){const expected=q.match?q.match.map(x=>x[2]):q.a;return given.length===expected.length&&given.every((v,i)=>v===expected[i]);}
$("rf-form").addEventListener("submit",e=>{
 e.preventDefault();if(locked)return;
 const q=questions[index];let given;const opts=$("rf-options");
 if(q.match){const vals=[...opts.querySelectorAll("select")].map(x=>x.value);if(vals.some(x=>x==="")){message("Complète toutes les associations avant de vérifier.","warn");return}given=vals.map(Number)}
 else{given=[...opts.querySelectorAll("input:checked")].map(x=>Number(x.value));if(!given.length){message("Choisis au moins une réponse.","warn");return}}
 const correct=score(q,given);answers[index]={correct,given};
 locked=true;
 if(q.match){opts.querySelectorAll("select").forEach((x,i)=>{x.disabled=true;const note=node("span",x.value===String(q.match[i][2])?"✓ Correct":"À revoir : "+q.match[i][1][q.match[i][2]]);note.className="rf-feedback "+(x.value===String(q.match[i][2])?"good":"bad");x.parentElement.append(note)})}
 else{opts.querySelectorAll("input").forEach(x=>{x.disabled=true;const i=Number(x.value);if(q.a.includes(i))x.parentElement.classList.add("rf-good");else if(given.includes(i))x.parentElement.classList.add("rf-bad")})}
 message((correct?"✓ Bonne réponse ! ":"À revoir. ")+q.e,correct?"good":"bad");$("rf-meter").value=index+1;$("rf-check").hidden=true;$("rf-next").hidden=false;$("rf-next").focus()
});
function message(s,t){$("rf-message").textContent=s;$("rf-message").className="rf-feedback "+t}
$("rf-next").addEventListener("click",()=>{if(!locked)return;if(index+1<questions.length){index++;render()}else showResults()});
function showResults(){
 section(false,false,true);
 const total=answers.filter(x=>x.correct).length;
 $("rf-overall").textContent=total+" / "+questions.length+" bonnes réponses — "+(total===16?"Excellent : toutes les réponses sont correctes.":total>=12?"Bon entraînement : révise encore les points signalés.":"Relis les fiches et recommence l’entraînement.");
 const gr=$("rf-group-results");gr.replaceChildren();groups.forEach((g,i)=>{const points=answers.filter((x,k)=>questions[k].g===i&&x.correct).length;const div=node("div");div.append(node("strong",g.code+" — "+points+"/4"),node("span",g.title),node("p",points===4?"Toutes les réponses correctes.":points>=2?"Quelques notions à consolider.":"Revoir les bases de cette fiche."));const a=node("a","Relire la fiche "+g.page+" ↗");a.href="ressources/3e/sequence-4/structuration-connaissances.pdf#page="+g.page;a.target="_blank";a.rel="noopener";div.append(a);gr.append(div)});
 const review=$("rf-review");review.replaceChildren();answers.forEach((x,i)=>{if(!x.correct){const d=node("div",undefined,"rf-review-item");d.append(node("strong","Question "+(i+1)+" — "+questions[i].t),node("p",questions[i].e));review.append(d)}});
 if(!review.children.length)review.append(node("p","Aucune réponse à revoir. Essaie maintenant le croquis sur ton cahier."));
 $("rf-result-title").focus();
}
function begin(){index=0;answers=[];section(false,true,false);render()}
$("rf-begin").addEventListener("click",begin);$("rf-restart").addEventListener("click",begin);
})();
