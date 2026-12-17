(()=>{"use strict";
const params=new URLSearchParams(location.search),versionB=params.get("version")==="B";
if(!versionB&&params.get("chateau")!=="editorial")return;
const previous=go;
const photo=(id,alt)=>'<img loading="lazy" decoding="async" src="'+esc(P[id])+'" alt="'+esc(alt)+'">';
function render(){
const w=document.querySelector("#main .wrap"),plan=w?.querySelector(".plan-visit");if(!w||!plan)return;
const h=document.querySelector("#main .hero h1,#main .hero-caption241 h1");if(h)h.textContent="Une demeure, cinq siècles de regards";
const k=document.querySelector("#main .hero small,#main .hero-caption241 small");if(k)k.textContent="CHÂTEAU DE SAVIGNAC-MONA";
const heritage=document.createElement("div");heritage.innerHTML=heritagePanel();const history=heritage.querySelector(".heritage-timeline"),sources=heritage.querySelector(".heritage > details");
const root=document.createElement("div");root.className="chateau-editorial";
root.innerHTML=`<p class="ce-lead">Quand le patrimoine dialogue avec son époque.</p>
<section class="ce-history"><small>HÉRITAGE ET TRANSMISSION</small><h2>Le temps en héritage</h2><p>De la Renaissance à nos jours, Savignac-Mona a traversé les siècles, les familles et les transformations, sans perdre son caractère.</p><div class="ce-epochs"><span><strong>XVIe</strong>La naissance</span><span><strong>XVIIe–XVIIIe</strong>Les transformations</span><span><strong>XIXe–XXe</strong>Restaurer et transmettre</span><span><strong>1976</strong>La reconnaissance patrimoniale</span></div><p>Façades et toitures inscrites au titre des monuments historiques depuis le 23 juillet 1976.</p><details class="ce-chronology"><summary>Découvrir les grandes étapes de son histoire</summary></details></section>
<section class="ce-architecture"><div>${photo("1000052009","Passages et escaliers anciens")}</div><div>${photo("1000076364","Oculus ouvragé")}<small>BRIQUE · PIERRE · LUMIÈRE</small><h2>La beauté des détails</h2><p>La chaleur de la brique, la finesse des ouvertures, les jeux de lumière et la noblesse des matériaux composent une architecture que l’on découvre autant dans ses volumes que dans ses détails.</p></div></section>
<section class="ce-art"><small>PATRIMOINE ET CRÉATION</small><h2>L’art n’a pas d’époque.</h2><div class="ce-pair">${photo("sm-int-3","Vitraux colorés du château")}${photo("1000076388","Objets et décoration du château")}</div><p class="ce-quote">Deux époques, un même regard.</p><p>À Savignac-Mona, le patrimoine n’est pas figé. Les expressions contemporaines, les objets et les couleurs trouvent naturellement leur place au sein d’une architecture chargée d’histoire.</p></section>
<section class="ce-visit"><small>VISITE INTERACTIVE</small><h2>Derrière chaque porte</h2><p>Explorez le château, étage après étage.</p></section>
<section class="ce-final"><h2>Au-delà des murs, la nature.</h2><p>Le château se prolonge dans ses jardins, au fil des saisons et des lumières.</p><button type="button">Découvrir le parc →</button></section>`;
const chronology=root.querySelector(".ce-chronology");if(history)chronology.append(history);if(sources)chronology.append(sources);
const visit=root.querySelector(".ce-visit");visit.append(plan);
// Keep the actual plan and its handlers; remove unverified second-floor thumbnail only in preview.
plan.querySelectorAll(".plan-tabs:not(.plan-wing-tabs) button")[2]?.querySelector("img")?.remove();
root.querySelector(".ce-final button").onclick=()=>go("Le parc");
w.replaceChildren(root);
}
go=function(name,...args){const result=previous(name,...args);if(name==="Le château")render();return result;};
if(!versionB)go("Le château");
})();