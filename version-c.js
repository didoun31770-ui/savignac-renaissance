(()=>{"use strict";
const chapters=["Accueil","Le château","Le parc","Séjourner","Événements"],roots=[".editorial-home",".chateau-editorial",".parc-editorial",".se-editorial",".ev-editorial"];
const previous=go;
function adapt(name){const i=chapters.indexOf(name);if(i<0)return;const root=document.querySelector("#main "+roots[i]);if(!root||root.dataset.vcAdapted)return;
root.dataset.vcAdapted="true";
if(i===0){const end=root.querySelector(".eh-final");if(end){const b=document.createElement("button");b.type="button";b.textContent="Découvrir le château →";b.onclick=()=>go("Le château");end.querySelector("div")?.prepend(b);}}
if(i===2){/* Existing park transition already leads to Séjourner. */}
if(i===3){const end=root.querySelector(".se-final");if(end){const p=document.createElement("p");p.textContent="Et si votre séjour devenait aussi un moment à célébrer ? Découvrez les possibilités du château pour vos retrouvailles et vos grandes occasions.";const b=document.createElement("button");b.type="button";b.className="vc-event-next";b.textContent="Découvrir les événements →";b.onclick=()=>go("Événements");end.append(p,b);}}
if(i===1){const epochs=root.querySelector(".ce-epochs");if(epochs){epochs.classList.add("vc-timeline");for(const s of epochs.querySelectorAll("span")){const strong=s.querySelector("strong");if(strong&&strong.textContent!=="1976")strong.textContent+=" siècle"+(strong.textContent.includes("–")?"s":"");}}}

for(const section of root.querySelectorAll(".eh-story>div,.eh-hosts,.ce-architecture>div:last-child")){const ps=[...section.querySelectorAll(":scope > p")];if(ps.length<2)continue;const details=document.createElement("details");details.className="vc-more";details.open=matchMedia("(min-width:701px)").matches;const summary=document.createElement("summary");summary.textContent="Lire la suite";details.append(summary);ps[1].before(details);details.append(...ps.slice(1));}
}
go=function(name,...args){const result=previous(name,...args);adapt(name);return result;};adapt("Accueil");matchMedia("(min-width:701px)").addEventListener("change",e=>document.querySelectorAll(".vc-more").forEach(d=>d.open=e.matches));
})();