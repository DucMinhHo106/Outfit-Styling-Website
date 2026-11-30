(function (root) {
  'use strict';
  const styles=Object.freeze({work:'Công sở',school:'Đi học',social:'Đi chơi',street:'Dạo phố',presentation:'Thuyết trình/phỏng vấn'});
  const colorLabels={black:'đen',white:'trắng',gray:'xám',blue:'xanh dương',navy:'xanh navy',beige:'be',brown:'nâu',cream:'kem',green:'xanh lá',red:'đỏ',burgundy:'đỏ rượu',pink:'hồng',orange:'cam',yellow:'vàng',purple:'tím'};
  const own=(object,key)=>Object.prototype.hasOwnProperty.call(object,key);
  const normalize=value=>typeof value==='string' ? value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/\s+/g,' ').trim() : '';
  const strings=value=>(Array.isArray(value)?value:[value]).filter(entry=>typeof entry==='string');
  const isRecord=value=>value!==null && typeof value==='object' && !Array.isArray(value);
  const isAll=value=>value===undefined || value===null || value==='' || value==='all';
  function filterOutfits(items,state={}) {
    if (!Array.isArray(items)) return [];
    if (!isRecord(state)) state={};
    const {audience,style,color}=state, query=normalize(state.query);
    if ((!isAll(audience) && audience!=='men' && audience!=='women') || (!isAll(style) && (typeof style!=='string' || !own(styles,style)))) return [];
    if (!isAll(color) && (typeof color!=='string' || !own(colorLabels,color))) return [];
    return items.filter(item=>{
      if (!isRecord(item)) return false;
      if (!isAll(audience) && item.audience!==audience) return false;
      const styleIds=strings(Array.isArray(item.styleIds)?item.styleIds:item.occasions).filter(id=>own(styles,id));
      if (!isAll(style) && !styleIds.includes(style)) return false;
      const garments=Array.isArray(item.items)?item.items:[];
      const colors=[...strings(item.color),...strings(item.colors),...garments.flatMap(garment=>isRecord(garment)?strings(garment.color):[])];
      if (!isAll(color) && !colors.includes(color)) return false;
      if (!query) return true;
      const words=[...strings(item.title),...strings(item.name),...strings(item.desc),...strings(item.description),...strings(item.tag),...strings(item.tags),...styleIds,...styleIds.map(id=>styles[id]),...colors,...colors.map(id=>own(colorLabels,id)?colorLabels[id]:''),...garments.flatMap(garment=>isRecord(garment)?[...strings(garment.name),...strings(garment.type)]:strings(garment))];
      return normalize(words.join(' ')).includes(query);
    });
  }
  root.StyleMixStyles={styles,filterOutfits};
  if (typeof module!=='undefined' && module.exports) module.exports=root.StyleMixStyles;
})(typeof window!=='undefined'?window:globalThis);
