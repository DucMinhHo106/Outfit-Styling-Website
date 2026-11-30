const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const crypto=require('node:crypto');
const root=path.join(__dirname,'..');
test('library contains thirty different full-body outfits per audience',()=>{
 const templates=require('../assets/data/outfit-templates.json'),photos=require('../assets/data/photo-library.json');
 assert.equal(templates.length,60);assert.equal(photos.length,60);
 for(const audience of ['men','women'])assert.equal(templates.filter(t=>t.audience===audience).length,30);
 const hashes=new Set(),combinations=new Set();
 for(const t of templates){assert.equal(t.fullBodyReviewed,true);assert.ok(t.styleIds.length);assert.ok(t.styleIds.every(s=>['work','school','social','street','presentation'].includes(s)));const file=path.join(root,t.image);assert.ok(fs.existsSync(file));const hash=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');assert.ok(!hashes.has(hash),'duplicate image');hashes.add(hash);const combo=t.audience+':'+t.requiredSlots.flatMap(s=>s.acceptedItemIds).sort().join(',');assert.ok(!combinations.has(combo),'duplicate apparel combination');combinations.add(combo);}
});
test('layered outfits require an inner top as well as outerwear',()=>{
 const templates=require('../assets/data/outfit-templates.json');
 for(const t of templates.filter(t=>t.requiredSlots.some(s=>s.id==='outerwear')))assert.ok(t.requiredSlots.some(s=>s.id==='top'),t.id);
});
test('public libraries contain no image source URLs',()=>{
 for(const name of ['outfit-templates','item-catalog','photo-library']){const text=fs.readFileSync(path.join(root,'assets/data/'+name+'.json'),'utf8');assert.doesNotMatch(text,/pinterest\.com|instagram\.com|pinimg\.com|sourceUrl|imageUrl/);}
});
test('home colors include every visible garment color',()=>{
 const templates=require('../assets/data/outfit-templates.json'),catalog=require('../assets/data/item-catalog.json');const filter=require('../assets/js/catalog-filter.js');
 for(const t of templates)for(const slot of t.requiredSlots)for(const id of slot.acceptedItemIds){const item=catalog.find(x=>x.id===id);assert.ok(item);assert.ok(filter.filterItems([t],{color:item.color}).length,`${t.id} missing ${item.color}`);assert.ok(!['shoes','accessory'].includes(item.category));}
});
test('every photo modal preserves the whole image',()=>{const css=fs.readFileSync(path.join(root,'assets/css/global.css'),'utf8');assert.match(css,/\.modal__img img\s*\{[^}]*object-fit:\s*contain/);});

test('reviewed women layers match the visible white top and closed blazer',()=>{const rows=require('../assets/data/outfit-templates.json');const ids=t=>t.requiredSlots.flatMap(s=>s.acceptedItemIds);assert.deepEqual(ids(rows.find(t=>t.id==='women-15')),['blazer-brown','inner-white','kneeskirt-brown']);assert.deepEqual(ids(rows.find(t=>t.id==='women-25')),['closedblazer-cream','pants-brown']);});
test('style slider image and its modal describe the same outfit',()=>{const js=fs.readFileSync(path.join(root,'assets/js/home.js'),'utf8');const a=js.indexOf('window.STYLE_DATA =')+'window.STYLE_DATA ='.length,b=js.indexOf('/* ── Render & Filter',a);const data=JSON.parse(js.slice(a,b).trim().replace(/;$/,''));const html=fs.readFileSync(path.join(root,'index.html'),'utf8');for(const [key,row] of Object.entries(data)){const m=html.match(new RegExp('<div[^>]+id="style-'+key+'"[\\s\\S]*?<img[^>]+src="([^"]+)"'));assert.ok(m);assert.equal(m[1],row.img);}});

test('shared wardrobe items have a representative image for each available audience',()=>{const items=require('../assets/data/item-catalog.json');for(const item of items)for(const audience of item.audiences)assert.ok(item.imagesByAudience[audience],item.id+' '+audience);});
