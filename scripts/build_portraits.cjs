// Build derived previews and one compressed startup package per character.
// Sources in tools/models and tools/art remain the high-resolution originals.
const fs=require('node:fs');
const path=require('node:path');
const {gzipSync}=require('node:zlib');
const assert=require('node:assert/strict');
const sharp=require('sharp');
const {restoreGeometry,restoreMotions}=require('../tools/portrait-codec.js');
const tools=path.resolve(__dirname,'../tools');
const output=path.resolve(process.argv[2]||'public');
const dest=path.join(output,'fast');
const read=file=>fs.readFileSync(path.join(tools,file));
const Mochi=Function(read('engine/mochi.js').toString()+';return Mochi')();

function packGeometry(data) {
  const original=Mochi.loadMoc(data.buffer.slice(data.byteOffset,data.byteOffset+data.length));
  const {meshes,keyforms,positions}=original;
  // These rigs use rotation deformers. Only unparented meshes use canvas units.
  assert.equal(original.warps.firstKeyform.length,0);
  const offsets=new Uint32Array(data.buffer,data.byteOffset+64,80);
  const start=offsets[71],end=offsets[72],triangles=offsets[79];
  assert.ok(start>0 && end<=triangles && triangles<data.length);
  assert.ok(end-start>=positions.byteLength && end-start<positions.byteLength+64);
  const ranges=Array.from(meshes.ids,(_,i)=>[
    keyforms.meshFirstPosition[meshes.firstKeyform[i]],
    meshes.vertexCount[i]*2,
    meshes.deformer[i]<0?8192:16
  ]);
  // Fixed point (< 0.032 px per coordinate). Difference corresponding vertices
  // between keyframes, then adjacent vertices, before splitting the byte planes.
  const a=new Int16Array((end-start)/4);
  const bytes=Buffer.from(data);
  bytes.fill(0,start,end);
  for(let j=0;j<ranges.length;j++){
    const [first,stride,scale]=ranges[j];
    const last=ranges[j+1]?.[0]??positions.length;
    assert.equal((last-first)%stride,0);
    for(let i=first;i<last;i++){
      const n=Math.round(positions[i]*scale);
      assert.ok(n>=-32768 && n<32768,'Coordinate exceeds startup precision');
      a[i]=n;
    }
    for(let i=last-1;i>=first+stride;i--) a[i]-=a[i-stride];
  }
  for(let i=0;i<a.length;i++){
    const delta=a[i]-(a[i-2]||0);
    // Zigzag coding keeps both signs of small deltas in the low byte.
    const signed=(delta<<16)>>16;
    const code=(signed<<1)^(signed>>15);
    bytes[start+i]=code;
    bytes[start+i+a.length]=code>>8;
  }
  const indices=new Uint16Array(bytes.buffer,bytes.byteOffset+triangles);
  for(let i=indices.length-1;i>=6;i--) indices[i]-=indices[i-6];
  // UVs reuse a small palette of exact float values. Keep it lossless.
  const uv=offsets[78];
  const coords=new Float32Array(data.buffer,data.byteOffset+uv,(triangles-uv)/4);
  const table=[...new Set(coords)].sort((a,b)=>a-b);
  const values=table.length;
  assert.ok(values<65536 && values*4+coords.length*2<=coords.byteLength);
  const index=new Map(table.map((v,i)=>[v,i]));
  bytes.fill(0,uv,triangles);
  new Float32Array(bytes.buffer,bytes.byteOffset+uv,values).set(table);
  const codes=new Uint16Array(bytes.buffer,bytes.byteOffset+uv+values*4,coords.length);
  for(let i=0;i<codes.length;i++) codes[i]=index.get(coords[i])-(index.get(coords[i-2])||0);
  const layout={start,end,uv,values,triangles,ranges};
  const recovered=restoreGeometry(bytes,layout);
  const restored=Mochi.loadMoc(recovered);
  assert.deepEqual(restored.meshes.triangles,meshes.triangles);
  assert.deepEqual(restored.meshes.uvs,meshes.uvs);
  const actors=[original,restored].map(m=>new Mochi.ModelInstance(m,{kernels:'js'}));
  let worst=0;
  for(let pose=0;pose<6;pose++){
    for(const actor of actors){
      original.parameters.ids.forEach((_,i)=>actor.setParameter(i,Math.sin(i*3+pose)));
      actor.evaluate();
    }
    actors[0].drawableVertices.forEach((verts,i)=>{
      const other=actors[1].drawableVertices[i];
      for(let j=0;j<verts.length;j++) worst=Math.max(worst,Math.abs(verts[j]-other[j])*original.canvas.pixelsPerUnit);
    });
  }
  assert.ok(worst<0.1,'Mesh displacement: '+worst+'px');
  return {layout,bytes,worst};
}

async function image(file,width,quality) {
  return sharp(read(file)).resize({width,withoutEnlargement:true}).webp({quality,alphaQuality:74,effort:5}).toBuffer();
}
async function build({id,focus}) {
  const dir='models/'+id+'/';
  const {FileReferences:refs,Interactions:hits}=JSON.parse(read(dir+id+'.model3.json'));
  const groups=hits.Scenes?.map(s=>s.group)||['Tap','Pat','Magic','Encore'];
  const motions=groups.map(k=>JSON.parse(read(dir+refs.Motions[k][0].File)));
  const clocks=[];
  const clockIds=new Map();
  const compact=structuredClone(motions);
  for(const motion of compact) for(const curve of motion.Curves){
    const times=curve.Segments.filter((_,i)=>i%3===0);
    for(let i=times.length-1;i>=0;i--){
      times[i]=Math.round(times[i]*100000)-Math.round((times[i-1]??0)*100000);
    }
    const key=JSON.stringify(times);
    if(!clockIds.has(key)) clockIds.set(key,clocks.push(times)-1);
    curve.clock=clockIds.get(key);
    const values=curve.Segments.filter((_,i)=>i%3===1).map(v=>Math.round(v*100000));
    curve.deltas=values.map((v,i)=>v-(values[i-1]??0));
    delete curve.Segments;
  }
  assert.deepEqual(restoreMotions(structuredClone(compact),structuredClone(clocks)),motions);
  const {layout,bytes,worst}=packGeometry(read(dir+refs.Moc));
  const names=refs.Textures.concat(id==='flybit'?['airmail.webp']:[]);
  const layers=await Promise.all(names.map(async file=>{
    const {width}=await sharp(read(dir+file)).metadata();
    const scale=file==='head.webp' ? .42 : .19;
    return image(dir+file,Math.round(width*scale),62);
  }));
  const header={layout,hits,motions:compact,clocks,names,sizes:layers.map(b=>b.length),length:bytes.length};
  const pack=gzipSync(Buffer.concat([Buffer.from(JSON.stringify(header)+'\0'),bytes,...layers]),{level:9});
  fs.writeFileSync(path.join(dest,id+'.pack'),pack);
  for(const theme of ['sky','ink']){
    const source=theme==='sky'?dir+'still.webp':'art/ink/'+id+'.webp';
    const prefix=path.join(dest,theme+'-'+id);
    fs.writeFileSync(prefix+'.webp',await image(source,180,60));
    // Crop around the same focal point used by the CSS avatar instead of
    // downloading an entire full-length painting for a small face.
    const thumbnail=theme==='sky'?'art/thumb/'+id+'.webp':'art/ink/thumb/'+id+'.webp';
    fs.writeFileSync(prefix+'-card.webp',await image(thumbnail,240,72));
    const thumb=sharp(read(thumbnail));
    const {width,height}=await thumb.metadata();
    const side=Math.round(width/2.7);
    const cropHeight=Math.round(side*1.2);
    const left=Math.max(0,Math.min(width-side,Math.round(width*focus[0]/100-side*.5)));
    const top=Math.max(0,Math.min(height-cropHeight,Math.round(height*focus[1]/100-cropHeight*.47)));
    await thumb.extract({left,top,width:side,height:cropHeight}).resize(60)
      .webp({quality:66,effort:5}).toFile(prefix+'-icon.webp');
  }
  console.log(id,pack.length+' bytes, max displacement '+worst.toFixed(4)+'px');
}
async function main(){
  fs.mkdirSync(dest,{recursive:true});
  const html=read('compare.html').toString();
  const crew=JSON.parse(html.split('<script type="application/json" id="characters">')[1].split('</script>')[0]);
  for(const c of crew) await build(c);
  fs.writeFileSync(path.join(dest,'sky.webp'),await image('../assets/sky/backup.webp',240,52));
  fs.writeFileSync(path.join(dest,'ink.webp'),await image('art/ink/mountains.webp',320,55));
  // Keep the raw HTML directly usable without a build. The deployed page
  // inlines the small theme rules to avoid a render-blocking round trip.
  const css=read('art/ink/theme.css').toString()
    .replaceAll('url(mountains.webp)','var(--ink-bg,url(fast/ink.webp))')
    .replace('url("brush.woff")','url("art/ink/brush.woff")');
  // Embed only the two small default posters. They paint with the quotes
  // even when the CDN stalls on all subsequent requests.
  const firstPosters={niva:{}};
  for(const theme of ['sky','ink']){
    const file=theme==='sky'?'models/niva/still.webp':'art/ink/niva.webp';
    const poster=await image(file,theme==='sky'?160:144,60);
    firstPosters.niva[theme]='data:image/webp;base64,'+poster.toString('base64');
  }
  const page=html.replace('<html lang="zh-CN">','<html lang="zh-CN" data-fast>')
    .replace('const firstPosters={};',()=>'const firstPosters='+JSON.stringify(firstPosters)+';')
    .replace('<link rel="stylesheet" href="art/ink/theme.css">',()=>'<style>'+css+'</style>')
    .replace("url('../assets/sky/backup.webp')","var(--sky-bg,url(fast/sky.webp))");
  assert.ok(page.includes('data:image/webp;base64,') && page.includes('data-fast>') && page.includes('fast/ink.webp') && page.includes('fast/sky.webp'));
  fs.writeFileSync(path.join(output,'index.html'),page);
  fs.writeFileSync(path.join(output,'companion.js'),read('portrait-codec.js')+'\n'+
    read('companion.js').toString().replaceAll('../assets/sky/','scenes/'));
}
main().catch(e=>{console.error(e);process.exitCode=1});
