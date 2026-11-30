(function(root){
    'use strict';
    function unique(rows){const seen=new Set();return rows.filter(row=>{const key=String(row.image||row.img||row.id).replace(/^\.\//,'');if(seen.has(key))return false;seen.add(key);return true;});}
    function representatives(rows,limit){
        const data=unique(rows),men=data.filter(x=>x.audience==='men'),women=data.filter(x=>x.audience==='women');
        const ordered=men.length&&women.length?Array.from({length:Math.max(men.length,women.length)},(_,i)=>[men[i],women[i]].filter(Boolean)).flat():data;
        if(ordered.length<=limit)return ordered;
        // Sample pairs across the collection instead of repeating its first photos.
        if(men.length&&women.length){const out=[],pairs=Math.ceil(limit/2);for(let i=0;i<pairs;i++){const ratio=pairs===1?0:i/(pairs-1);out.push(men[Math.round(ratio*(men.length-1))],women[Math.round(ratio*(women.length-1))]);}return unique([...out,...ordered]).slice(0,limit);}
        return Array.from({length:limit},(_,i)=>ordered[Math.floor(i*ordered.length/limit)]);
    }
    function page(rows,limit){return unique(rows).slice(0,limit);}
    function sliderStops(viewport,total,step){const max=Math.max(0,total-viewport),stops=[0];if(step<=0)return stops;for(let x=step;x<max-1;x+=step)stops.push(x);if(max>0)stops.push(max);return stops;}
    const api={unique,representatives,page,sliderStops};if(typeof module!=='undefined')module.exports=api;root.StyleMixShowcase=api;
})(typeof window!=='undefined'?window:globalThis);
