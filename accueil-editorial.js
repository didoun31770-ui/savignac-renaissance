(()=>{"use strict";
const params=new URLSearchParams(location.search),versionB=params.get("version")==="B";
if(!versionB&&params.get("accueil")!=="editorial")return;
const previous=go;
const photo=(id,alt)=>'<img loading="lazy" decoding="async" src="'+esc(P[id])+'" alt="'+esc(alt)+'">';
const action=(label,page,cls="")=>'<button type="button" class="'+cls+'" data-home-page="'+esc(page)+'">'+esc(label)+'</button>';
function render(){
const root=document.querySelector("#main .wrap");if(!root)return;
const heading=document.querySelector("#main .hero h1,#main .hero-caption241 h1");
if(heading)heading.textContent="L’art de vivre au château";
const kicker=document.querySelector("#main .hero small,#main .hero-caption241 small");if(kicker)kicker.textContent="GERS · OCCITANIE";
const bar=document.querySelector("#main .hero-actions254");if(bar){bar.innerHTML=action("Découvrir le château","Le château")+action("Imaginer votre séjour","Séjourner");bar.classList.add("editorial-home-actions");}
root.classList.add("editorial-home");
root.innerHTML=`<p class="eh-lead">Une demeure de la Renaissance, un écrin de nature, une invitation à prendre le temps.</p>
<section class="eh-story">${photo("sm-int-1","Vue aérienne du château et de ses dépendances")}<div><small>UN LIEU SINGULIER</small><h2>Une demeure d’histoire et de sensibilités</h2><p>Au cœur de la campagne gersoise, le château de Savignac-Mona cultive un dialogue entre les siècles.</p><p>L’architecture Renaissance y rencontre l’art contemporain, les objets racontent des histoires et les jardins invitent à ralentir.</p><p>Une demeure à découvrir, mais surtout à vivre.</p>${action("Entrer dans l’univers du château →","Le château","eh-link")}</div></section>
<section class="eh-invitations"><h2>À chacun son château</h2><div class="eh-three">${[
["1000076371","Chambre de l’aile Est","Séjourner","S’éveiller dans une demeure de caractère et profiter de l’intimité d’une suite privative.","Découvrir les suites →","Séjourner"],
["1000076377","Piscine du château","Se ressourcer","Flâner dans le parc, profiter de la piscine et savourer la douceur des journées gersoises.","Découvrir le parc →","Le parc"],
["1000076420","Réception au château","Célébrer","Réunir ceux qui comptent dans un cadre singulier et créer des souvenirs qui demeurent.","Imaginer votre événement →","Événements"]
].map(x=>'<article>'+photo(x[0],x[1])+'<h3>'+x[2]+'</h3><p>'+x[3]+'</p>'+action(x[4],x[5],"eh-link")+'</article>').join("")}</div></section>
<section class="eh-pause">${photo("1000053240","Vue sur le parc du château")}<p>Il est des lieux où le temps prend une autre dimension.</p></section>
<section class="eh-hosts"><div class="eh-three">${photo("sm-int-18","Petit déjeuner au château")}${photo("1000076364","Oculus du château")}${photo("1000053524","Jardins du château")}</div><small>L’ART DE RECEVOIR</small><h2>Une maison avant tout</h2><p>Maggy cultive le plaisir de recevoir, Bruno celui de transmettre l’histoire des lieux. Monsieur Pagès veille, au fil des saisons, sur le parc et les jardins.</p><p>Chacun contribue à faire de Savignac-Mona une demeure vivante, chaleureuse et singulière.</p></section>
<section class="eh-final"><h2>Et si votre prochaine parenthèse commençait ici ?</h2><p>Pour quelques nuits, une célébration ou simplement le plaisir de se retrouver.</p><div>${action("Préparer votre séjour","Réserver")}${action("Nous contacter","Informations")}</div></section>`;
}
go=function(name,...args){const result=previous(name,...args);if(name==="Accueil")render();return result;};
document.addEventListener("click",e=>{const b=e.target.closest("[data-home-page]");if(b)go(b.dataset.homePage);});
if(selected==="Accueil")render();
})();