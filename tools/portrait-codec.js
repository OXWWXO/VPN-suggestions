// Undo the build-time delta coding. Restore a private MOC buffer for Mochi.
function restoreGeometry(bytes, layout) {
  const {start, end, triangles, ranges}=layout;
  const buffer=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);
  const pos=new Float32Array(buffer,start,(end-start)/4);
  const a=new Int16Array(pos.length);
  for(let i=0;i<a.length;i++){
    const code=bytes[start+i] | bytes[start+i+a.length]<<8;
    const delta=(code>>>1)^-(code&1);
    a[i]=delta+(a[i-2]||0);
  }
  for(let j=0;j<ranges.length;j++){
    const [first,stride,scale]=ranges[j];
    const last=ranges[j+1]?.[0]??a.length;
    for(let i=first;i<last;i++){
      if(i>=first+stride) a[i]+=a[i-stride];
      pos[i]=a[i]/scale;
    }
  }
  const {uv,values}=layout;
  const table=new Float32Array(buffer,uv,values);
  const coords=new Float32Array(buffer,uv,(triangles-uv)/4);
  const codes=new Uint16Array(buffer,uv+values*4,coords.length);
  for(let i=2;i<codes.length;i++) codes[i]+=codes[i-2];
  const restored=Float32Array.from(codes,n=>table[n]);
  coords.set(restored);
  const indices=new Uint16Array(buffer,triangles);
  for(let i=6;i<indices.length;i++) indices[i]+=indices[i-6];
  return buffer;
}
// The linear motion curves share sampling clocks. Restore their exact
// five-decimal values in the layout used by the original motion sampler.
function restoreMotions(motions,clocks) {
  for(const times of clocks){
    let tick=0;
    for(let i=0;i<times.length;i++) times[i]=(tick+=times[i])/100000;
  }
  for(const motion of motions) for(const curve of motion.Curves){
    const times=clocks[curve.clock];
    let value=0;
    const segments=[];
    curve.deltas.forEach((delta,i)=>{
      if(i) segments.push(0);
      value+=delta;
      segments.push(times[i],value/100000);
    });
    curve.Segments=segments;
    delete curve.clock;
    delete curve.deltas;
  }
  return motions;
}
if(typeof module!=='undefined') module.exports={restoreGeometry,restoreMotions};
