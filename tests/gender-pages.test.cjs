const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
class Element {
 constructor(){this.children=[];this.style={};this.dataset={};this.events={};this.value='';this.classList={toggle(){}};}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(...nodes){this.children=[...nodes];}
 setAttribute(name,value){this[name]=value;}
 addEventListener(name,fn){this.events[name]=fn;}
 get options(){return this.children;}
}
async function catalog(page,items){
 const nodes=new Map(['outfitGrid','likedGrid','searchInput','productCount','likedCount','emptyState','toolbar','catalogMore','catalogProgress'].map(id=>[id,new Element()]));
 const listeners={};
 const doc={body:{dataset:{page}},getElementById:id=>nodes.get(id),createElement:()=>new Element(),querySelector:selector=>selector==='.toolbar__inner'?nodes.get('toolbar'):null,querySelectorAll:()=>[],addEventListener:(name,fn)=>listeners[name]=fn};
 const ctx={document:doc,URLSearchParams,location:{search:''},fetch:async url=>({ok: true,json:async()=>{assert.equal(url,'./assets/data/outfit-templates.json');return items;}}),getLikedOutfits:()=>items,buildColorFilterBar(){},createOutfitCard:item=>({outfit:item})};ctx.window=ctx;
 for(const file of ['catalog-filter','style-taxonomy','showcase','pages']){const source=path.join(root,'assets/js',file+'.js');if(fs.existsSync(source))vm.runInNewContext(fs.readFileSync(source,'utf8'),ctx);}
 listeners.DOMContentLoaded();await new Promise(resolve=>setImmediate(resolve));
 return {nodes,ctx,listeners,select:nodes.get('toolbar').children[0]?.children[0],ids:()=>nodes.get(page==='yeu-thich'?'likedGrid':'outfitGrid').children.filter(x=>x.outfit).map(x=>x.outfit.id)};
}
const items=[
 {id:'m-work',audience:'men',styleIds:['work','presentation'],name:'Sơ mi trắng',items:['Áo sơ mi'],color:['white']},
 {id:'m-street',audience:'men',styleIds:['street'],name:'Áo đen',items:['Áo thun'],color:['black']},
 {id:'w-work',audience:'women',styleIds:['work'],name:'Sơ mi trắng',items:['Áo sơ mi'],color:['white']},
];
test('Nam catalog keeps audience, style, search and color intersected after each change',async()=>{
 const ui=await catalog('nam',items);assert.deepEqual(ui.ids(),['m-work','m-street']);
 assert.deepEqual(ui.select.options.map(x=>x.value),['all','work','school','social','street','presentation']);
 ui.select.value='presentation';ui.select.events.change();assert.deepEqual(ui.ids(),['m-work']);
 ui.nodes.get('searchInput').value='so mi';ui.nodes.get('searchInput').events.input();assert.deepEqual(ui.ids(),['m-work']);
 ui.ctx.applyCatalogFilters('black');assert.deepEqual(ui.ids(),[]);assert.equal(ui.nodes.get('productCount').textContent,0);
 ui.ctx.applyCatalogFilters('white');assert.deepEqual(ui.ids(),['m-work']);
});
test('Nữ catalog never includes male records and clearing filters preserves audience',async()=>{
 const ui=await catalog('nu',items);assert.deepEqual(ui.ids(),['w-work']);ui.ctx.applyCatalogFilters('black');assert.deepEqual(ui.ids(),[]);
 ui.nodes.get('outfitGrid').children[0].children[1].events.click();assert.deepEqual(ui.ids(),['w-work']);
});
test('legacy favorite records remain visible without audience or style metadata',async()=>{
 const ui=await catalog('yeu-thich',[{id:4,name:'Mẫu cũ',items:['Áo'],color:'black',type:'tee'}]);assert.deepEqual(ui.ids(),[4]);
 ui.ctx.applyCatalogFilters('black');assert.deepEqual(ui.ids(),[4]);
});
test('gender routes expose both libraries outside desktop-only navigation and load taxonomy before controller',()=>{
 for(const name of ['nam','nu']){
  const html=fs.existsSync(path.join(root,name+'.html'))?fs.readFileSync(path.join(root,name+'.html'),'utf8'):'';
  assert.match(html,new RegExp('data-page="'+name+'"'));assert.match(html, /id="outfitGrid"/);
  const mobile=html.match(/<nav[^>]*class="library-links"[^>]*>([\s\S]*?)<\/nav>/)?.[1]||'';
  assert.match(mobile,/href="\.\/nam.html"/);assert.match(mobile,/href="\.\/nu.html"/);
  assert.ok(html.indexOf('style-taxonomy.js')>=0&&html.indexOf('style-taxonomy.js')<html.indexOf('pages.js'));
 }
});
test('retired garment routes resolve directly to Nam with a working fallback link',()=>{
 for(const name of ['ao','quan','ao-khoac']){
  const html=fs.readFileSync(path.join(root,name+'.html'),'utf8');assert.match(html, /http-equiv="refresh"[^>]*content="0;url=\.\/nam.html"/i);assert.match(html, /<a[^>]*href="\.\/nam.html"/);
 }
});
test('public maintenance form has no image-source URL control and keeps full-body review',()=>{
 const html=fs.readFileSync(path.join(root,'admin.html'),'utf8');
 const controls=[...html.matchAll(/<input\b[^>]*>/g)].map(match=>match[0]);
 assert.equal(controls.some(control=>/id="sourceUrl"/.test(control)),false);
 assert.ok(controls.some(control=>/id="fullBodyConfirmed"/.test(control)&&/type="checkbox"/.test(control)));
});

test('combined reference library renders 20, adds 20, hides at 60 and resets on filtering',async()=>{
 const rows=Array.from({length:60},(_,i)=>({id:i,image:'photo-'+i,audience:i<30?'men':'women',name:'Bộ '+i,items:['Áo'],styleIds:['work'],color:i<30?'black':'white'}));
 const ui=await catalog('outfits',rows);assert.equal(ui.ids().length,20);assert.equal(ui.nodes.get('catalogMore').hidden,false);
 ui.nodes.get('outfitGrid').querySelectorAll=()=>[];ui.nodes.get('catalogMore').events.click();assert.equal(ui.ids().length,40);
 ui.nodes.get('catalogMore').events.click();assert.equal(ui.ids().length,60);assert.equal(ui.nodes.get('catalogMore').hidden,true);
 ui.ctx.applyCatalogFilters('white');assert.equal(ui.ids().length,20);assert.equal(ui.nodes.get('catalogMore').hidden,false);
});
