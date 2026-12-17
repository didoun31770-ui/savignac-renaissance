const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=require('node:path').resolve(__dirname,'..'),data=JSON.parse(fs.readFileSync(root+'/data/selection-alentours.json'));
const script=fs.readFileSync(root+'/alentours/selection.js','utf8');
class Node{
 constructor(tag){this.tagName=tag;this.children=[];this.parent=null;this.className='';this.hidden=false;this.events={};}
 get isConnected(){return this.parent?this.parent.isConnected:!!this.active}
 append(...nodes){for(const node of nodes){node.parent=this;this.children.push(node)}}
 after(node){node.parent=this.parent;this.parent.children.splice(this.parent.children.indexOf(this)+1,0,node)}
 querySelector(sel){return this.all(sel)[0]||null}
 all(sel){let found=[];for(const x of this.children){if(sel[0]==='.'?x.className.split(' ').includes(sel.slice(1)):x.tagName===sel)found.push(x);found.push(...x.all(sel))}return found}
 replaceChildren(...nodes){this.children.forEach(n=>n.parent=null);this.children=[];this.append(...nodes)}
 remove(){if(this.parent){this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null}}
 addEventListener(name,fn){this.events[name]=fn}
 set src(url){this.url=url;queueMicrotask(()=>{this.naturalWidth=url===data.cards[2].preferredImage?0:480;this.events[this.naturalWidth?'load':'error']?.()})}
}
const settle=()=>new Promise(r=>setTimeout(r,25));
(async()=>{
 let page=null,calls=[];
 const window={go(name){if(page)page.active=false;page=null;if(name==='Alentours'){page=new Node('section');page.active=true;page.className='tour-simple';page.append(new Node('header'))}return name}};
 const document={createElement:tag=>new Node(tag),querySelector:selector=>selector==='#main .tour-simple'?page:null}
 const image=url=>({url,credits:['Test credit'],rightsPeriods:[]});
 const fetch=async(url)=>{calls.push(url);if(url==='data/selection-alentours.json')return {ok:true,json:async()=>data};
  const uuid=url.split('/').pop().replace('.json',''),card=data.cards.find(c=>c.uuid===uuid);
  if(!card||card===data.cards[1])return {ok:false,status:503};
  const photos=card===data.cards[0]?[{...image('https://cdt31.media.tourinsoft.eu/upload/expired.jpg'),rightsPeriods:[{end:'2000-01-01'}]},image('https://cdt31.media.tourinsoft.eu/upload/broken.jpg'),image(card.preferredImage)]:card===data.cards[2]?[image(card.preferredImage),image('https://cdt31.media.tourinsoft.eu/upload/fallback.jpg')]:card===data.cards[3]?[{...image(card.preferredImage),rightsPeriods:[{end:'2000-01-01'}]},image('https://cdt31.media.tourinsoft.eu/upload/valid-after-expiry.jpg')]:[image(card.preferredImage)];
  return{ok:true,json:async()=>({fiche:{uuid},normalized:{mediaCandidates:photos,websites:['https://example.org/']}})};
 };
 vm.runInNewContext(script,{window,document,URL,Intl,Date,fetch,Number,Array,String,Error});
 assert.equal(window.go('Alentours'),'Alentours');await settle();
 assert.equal(page.all('.sav-discovery-card').length,4);
 assert.equal(page.all('.sav-discovery-credit').filter(x=>!x.hidden).length,3);
 assert.equal(page.all('.sav-discovery-picture').filter(x=>x.hidden).length,1);
 assert.equal(page.all('img').find(x=>x.url.includes('Chateau-de-Caumont')).url,data.cards[0].preferredImage);
 assert.equal(page.all('img').some(x=>x.url.includes('expired')),false);
 assert.equal(page.all('img').some(x=>x.url.endsWith('fallback.jpg')),true);
 assert.equal(page.all('img').some(x=>x.url.endsWith('valid-after-expiry.jpg')),true);
 assert.equal(page.all('img').some(x=>x.url===data.cards[3].preferredImage),false);
 assert.equal(page.all('.sav-discovery-link').filter(x=>x.textContent==='Localiser').length,4);
 assert.equal(window.go('Accueil'),'Accueil');assert.equal(page,null);
 window.go('Alentours');await settle();assert.equal(page.all('.sav-discovery-selection').length,1);
 assert.equal(calls.filter(x=>x==='data/selection-alentours.json').length,1);
 console.log('PASS: 4 cards, 3 visible credits, missing detail fallback, expired media filter, broken URL fallback, return/navigation, catalogue session cache');
})().catch(e=>{console.error(e);process.exit(1)});
