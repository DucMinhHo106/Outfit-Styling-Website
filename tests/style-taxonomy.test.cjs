const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const filename=path.join(__dirname,'../assets/js/style-taxonomy.js');
const core=fs.existsSync(filename)?require(filename):{};
const outfits=[
  {id:'men-work',audience:'men',styleIds:['work','presentation'],title:'Sơ mi đi làm',color:['white','black'],items:['Áo sơ mi trắng','Quần đen']},
  {id:'men-street',audience:'men',styleIds:['street','social'],title:'Dạo phố cuối tuần',color:'black'},
  {id:'women-work',audience:'women',styleIds:['work'],title:'Công sở tối giản',color:'white'},
  {id:'legacy',name:'Bộ đã lưu cũ',color:'blue'},
  {id:'fallback',audience:'women',occasions:['school','social'],name:'Áo ĐỎ đi học',color:'red'}
];
const ids=items=>items.map(item=>item.id);

test('audience style query and color intersect without changing input order or objects',()=>{
  assert.equal(typeof core.filterOutfits,'function');
  const before=JSON.stringify(outfits);
  const result=core.filterOutfits(outfits,{audience:'men',style:'presentation',query:'quan den',color:'black'});
  assert.deepEqual(ids(result),['men-work']);
  assert.equal(result[0],outfits[0]);
  assert.deepEqual(core.filterOutfits(outfits,{audience:'women',style:'work',query:'quan den',color:'black'}),[]);
  assert.equal(JSON.stringify(outfits),before);
});

test('multiple styles, Vietnamese labels and D-stroke search match accent-insensitively',()=>{
  assert.equal(typeof core.filterOutfits,'function');
  assert.deepEqual(ids(core.filterOutfits(outfits,{audience:'men',style:'social',query:'dao pho'})),['men-street']);
  assert.deepEqual(ids(core.filterOutfits(outfits,{query:'ĐỎ'})),['fallback']);
  assert.deepEqual(ids(core.filterOutfits(outfits,{query:'cong so',color:'white'})),['men-work','women-work']);
  assert.deepEqual(ids(core.filterOutfits(outfits,{query:'trang',audience:'men'})),['men-work']);
  assert.equal(core.styles.presentation,'Thuyết trình/phỏng vấn');
});

test('legacy occasions are a fallback but explicit styleIds remain authoritative',()=>{
  assert.equal(typeof core.filterOutfits,'function');
  assert.deepEqual(ids(core.filterOutfits(outfits,{style:'school'})),['fallback']);
  assert.deepEqual(core.filterOutfits([{id:'explicit',styleIds:[],occasions:['school']}],{style:'school'}),[]);
  assert.deepEqual(core.filterOutfits([{id:'explicit',styleIds:['work'],occasions:['school']}],{style:'school'}),[]);
});

test('burgundy filters intersect with localized wine-red color search',()=>{
  const items=[{id:'wine',audience:'women',styleIds:['work'],color:'burgundy',title:'Bộ công sở'}, {id:'red',audience:'women',styleIds:['work'],color:'red',title:'Bộ công sở'}];
  assert.deepEqual(ids(core.filterOutfits(items,{audience:'women',style:'work',color:'burgundy',query:'ĐỎ RƯỢU'})),['wine']);
  assert.deepEqual(core.filterOutfits(items,{color:'red',query:'do ruou'}),[]);
});

test('unknown filters fail closed while legacy favorites remain available under all',()=>{
  assert.equal(typeof core.filterOutfits,'function');
  assert.deepEqual(ids(core.filterOutfits(outfits,{audience:'all',style:'all',color:'all'})),['men-work','men-street','women-work','legacy','fallback']);
  for (const state of [{audience:'unknown'},{style:'unknown'},{audience:'__proto__'},{style:'constructor'},{audience:{}},{style:[]},{color:'unknown'}]) assert.deepEqual(core.filterOutfits(outfits,state),[]);
  assert.ok(!ids(core.filterOutfits(outfits,{audience:'men'})).includes('legacy'));
  assert.ok(!ids(core.filterOutfits(outfits,{style:'work'})).includes('legacy'));
});

test('malformed records and fields are ignored safely without coercing objects into search',()=>{
  assert.equal(typeof core.filterOutfits,'function');
  assert.deepEqual(core.filterOutfits(null),[]);
  assert.deepEqual(core.filterOutfits({}),[]);
  const malformed=[null,4,[],{id:'broken',audience:{},styleIds:4,title:{},color:{},items:[null,{name:4},'Quần xanh']}, {id:'valid',audience:'women',styleIds:[null,'school',{}],title:'Đi học',colors:['blue',null]}];
  assert.doesNotThrow(()=>core.filterOutfits(malformed,null));
  assert.deepEqual(ids(core.filterOutfits(malformed,{style:'school',color:'blue'})),['valid']);
  assert.deepEqual(core.filterOutfits(malformed,{query:'object object'}),[]);
});

test('module exposes the same browser global API without requiring a build',()=>{
  assert.ok(fs.existsSync(filename),'style taxonomy module exists');
  const context={window:{}};
  vm.runInNewContext(fs.readFileSync(filename,'utf8'),context);
  assert.equal(typeof context.window.StyleMixStyles.filterOutfits,'function');
  assert.deepEqual(JSON.parse(JSON.stringify(context.window.StyleMixStyles.styles)),{work:'Công sở',school:'Đi học',social:'Đi chơi',street:'Dạo phố',presentation:'Thuyết trình/phỏng vấn'});
});
