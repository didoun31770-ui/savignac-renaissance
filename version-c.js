(()=>{"use strict";
const chapters=["Accueil","Le château","Le parc","Séjourner","Événements"],roots=[".editorial-home",".chateau-editorial",".parc-editorial",".se-editorial",".ev-editorial"];
const previous=go;
function adapt(name){const i=chapters.indexOf(name);if(i<0)return;const root=document.querySelector("#main "+roots[i]);if(!root||root.dataset.vcAdapted)return;
root.dataset.vcAdapted="true";
const endings=[
[".eh-final","Une demeure qui a tant à raconter.","Découvrez son histoire, son architecture et ses sensibilités.",[["Découvrir le château →","Le château"],["Préparer votre séjour","Réserver"],["Nous contacter","Informations"]]],
[".ce-final","Au-delà des murs, la nature.","Prolongez votre découverte au cœur des jardins.",[["Découvrir le parc →","Le parc"]]],
[".pe-final","Et si vous preniez le temps de rester ?","Prolongez votre parenthèse en découvrant les suites.",[["Découvrir les suites →","Séjourner"]]],
[".se-final","Et si votre séjour devenait un moment à célébrer ?","Une occasion particulière, des retrouvailles ou simplement le plaisir d’être ensemble.",[["Découvrir les événements →","Événements"],["Préparer mon séjour","Réserver"]]],
[".ev-final","À vous d’écrire la suite de l’histoire.","Imaginons ensemble votre prochain événement au château.",[["Parlons de votre projet","Informations","event"],["Organiser une visite","Informations","visit"]]]
];
const [selector,title,description,actions]=endings[i];const ending=root.querySelector(selector);if(ending){const h=document.createElement("h2");h.textContent=title;const p=document.createElement("p");p.textContent=description;const buttons=document.createElement("div");buttons.className="vc-ending-actions";for(const [label,page,intent] of actions){const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=()=>intent?go(page,intent):go(page);buttons.append(b);}ending.replaceChildren(h,p,buttons);}
if(i===1){const epochs=root.querySelector(".ce-epochs");if(epochs){epochs.classList.add("vc-timeline");for(const s of epochs.querySelectorAll("span")){const strong=s.querySelector("strong");if(strong&&strong.textContent!=="1976")strong.textContent+=" siècle"+(strong.textContent.includes("–")?"s":"");}}}

for(const section of root.querySelectorAll(".eh-story>div,.eh-hosts,.ce-architecture>div:last-child")){const ps=[...section.querySelectorAll(":scope > p")];if(ps.length<2)continue;const details=document.createElement("details");details.className="vc-more";details.open=matchMedia("(min-width:701px)").matches;const summary=document.createElement("summary");summary.textContent="Lire la suite";details.append(summary);ps[1].before(details);details.append(...ps.slice(1));}
}
go=function(name,...args){const result=previous(name,...args);adapt(name);return result;};adapt("Accueil");matchMedia("(min-width:701px)").addEventListener("change",e=>document.querySelectorAll(".vc-more").forEach(d=>d.open=e.matches));
})();