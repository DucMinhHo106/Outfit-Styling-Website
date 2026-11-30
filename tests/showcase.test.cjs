const {test}=require('node:test');const assert=require('node:assert/strict');
const load=()=>require('../assets/js/showcase.js');
test('representative samples have unique photos and include both audiences',()=>{
 const rows=Array.from({length:60},(_,i)=>({id:i,image:`photo-${i}`,audience:i<30?'men':'women'}));rows.splice(1,0,{...rows[0],id:'duplicate'});
 const sampled=load().representatives(rows,10);assert.equal(sampled.length,10);assert.equal(new Set(sampled.map(x=>x.image)).size,10);assert.equal(sampled.filter(x=>x.audience==='women').length,5);assert.equal(load().representatives(rows,3).length,3);
});
test('gallery pagination appends 20 and ends without duplicates',()=>{
 const rows=Array.from({length:60},(_,i)=>({id:i,image:`p${i}`}));rows.push({...rows[0],id:'dup'});
 const api=load();assert.equal(api.page(rows,20).length,20);assert.equal(api.page(rows,40).length,40);assert.equal(api.page(rows,80).length,60);assert.deepEqual(api.page(rows,20),api.page(rows,40).slice(0,20));assert.equal(api.representatives(rows,8).length,8);
});
test('slider ends at last full viewport with three desktop stops, four mobile stops',()=>{
 assert.deepEqual(load().sliderStops(1000,2028,514),[0,514,1028]);assert.deepEqual(load().sliderStops(360,1524,388),[0,388,776,1164]);assert.deepEqual(load().sliderStops(1000,800,300),[0]);
});
