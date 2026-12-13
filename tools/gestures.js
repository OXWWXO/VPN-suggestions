/* Art-directed, overshooting poses for the two featured navigators.
   Values are original-art pixels (sprite tracks) or normalized joint amounts.
   The moments before the main beat and after the release are authored too. */
const featuredGestures = {
  niva:{
    palette:[.94,.63,1],
    tracks:[
      {duration:2.05, lift:[[0,0],[.23,-.2],[.64,1],[1.05,.82],[1.53,-.12],[2.05,0]],
        bow:[[0,0],[.32,.14],[.66,-.52],[1.13,-.38],[1.65,.13],[2.05,0]], reach:[[0,0],[.45,.34],[.93,.7],[1.46,.34],[2.05,0]],
        turn:[[0,0],[.22,.31],[.64,-.58],[1.08,-.62],[1.68,.11],[2.05,0]],
        objectX:[[0,0],[.39,-5],[.71,19],[1.2,30],[1.6,8],[2.05,0]], objectY:[[0,0],[.29,7],[.75,-44],[1.12,-43],[1.7,7],[2.05,0]],
        roll:[[0,0],[.35,-5],[.78,12],[1.36,-8],[2.05,0]], light:[[0,0],[.48,.14],[.81,.78],[1.55,.1],[2.05,0]]},
      {duration:1.95, bow:[[0,0],[.18,-.1],[.5,1],[.89,.75],[1.35,-.24],[1.95,0]],
        turn:[[0,0],[.24,.24],[.56,-.67],[1.0,-.38],[1.44,.31],[1.95,0]], lift:[[0,0],[.25,.15],[.69,-.51],[1.23,.22],[1.95,0]],
        reach:[[0,0],[.5,-.26],[1.25,.34],[1.95,0]], blink:[[0,0],[.26,.13],[.49,1],[.67,.9],[.92,.09],[1.95,0]],
        objectY:[[0,0],[.3,4],[.67,33],[1.3,-12],[1.95,0]], objectX:[[0,0],[.65,-14],[1.4,7],[1.95,0]], roll:[[0,0],[.67,-13],[1.32,8],[1.95,0]],
        light:[[0,0],[.33,.05],[.61,.8],[1.07,.36],[1.54,.03],[1.95,0]]},
      {duration:2.76, lift:[[0,0],[.3,-.26],[.74,1.13],[1.38,.77],[2.13,.21],[2.76,0]],
        reach:[[0,0],[.4,.28],[1.18,1.14],[1.76,.88],[2.37,-.12],[2.76,0]],
        bow:[[0,0],[.31,.27],[.83,-.8],[1.47,-.62],[2.2,.2],[2.76,0]],
        turn:[[0,0],[.41,.23],[.77,-.71],[1.59,.28],[2.0,.57],[2.76,0]],
        objectX:[[0,0],[.36,-12],[.77,24],[1.17,67],[1.69,32],[2.16,-7],[2.76,0]],
        objectY:[[0,0],[.35,15],[.78,-61],[1.24,-91],[1.73,-54],[2.22,7],[2.76,0]],
        roll:[[0,0],[.31,-8],[.79,14],[1.41,26],[2.2,-12],[2.76,0]],
        depth:[[0,0],[.42,-.1],[1.12,.53],[1.84,.25],[2.76,0]], light:[[0,0],[.38,.12],[.79,1],[1.58,.95],[2.35,.1],[2.76,0]]},
      {duration:2.30, lift:[[0,0],[.22,.64],[.55,-.27],[.89,1],[1.31,.63],[1.86,-.13],[2.30,0]],
        bow:[[0,0],[.27,.54],[.52,-.17],[.86,.67],[1.28,-.65],[2.30,0]], turn:[[0,0],[.34,-.6],[.75,.51],[1.19,-.4],[2.30,0]],
        reach:[[0,0],[.37,.4],[.72,-.14],[1.16,1],[1.73,.35],[2.30,0]],
        objectX:[[0,0],[.31,14],[.56,-16],[1.0,40],[1.35,20],[1.75,-9],[2.30,0]],
        objectY:[[0,0],[.29,-20],[.55,17],[.94,-55],[1.36,-25],[1.88,8],[2.30,0]], roll:[[0,0],[.46,-12],[.98,22],[1.53,-9],[2.3,0]],
        light:[[0,0],[.35,.34],[.6,.12],[1.05,.84],[1.6,.4],[2.30,0]]}
    ]
  },
  flybit:{
    palette:[.38,.81,1],
    tracks:[
      {duration:2.29, reach:[[0,0],[.23,-.26],[.62,1.08],[1.04,.9],[1.54,-.22],[2.29,0]],
        turn:[[0,0],[.31,.36],[.71,-.55],[1.15,-.4],[1.74,.27],[2.29,0]], bow:[[0,0],[.31,.26],[.76,-.63],[1.48,.28],[2.29,0]],
        salute:[[0,0],[.38,-.27],[.85,.32],[1.46,.17],[2.29,0]],
        objectX:[[0,253],[.49,231],[.86,197],[1.26,151],[1.74,96],[2.29,18]], objectY:[[0,573],[.49,543],[.87,481],[1.33,387],[1.86,281],[2.29,181]],
        roll:[[0,-19],[.48,-24],[.93,8],[1.41,-7],[2.29,-31]], depth:[[0,-.51],[.44,-.4],[.95,.57],[1.48,.25],[2.29,-.44]],
        show:[[0,0],[.37,0],[.56,1],[1.33,1],[1.86,.48],[2.29,0]], light:[[0,0],[.36,.1],[.79,.85],[1.44,.64],[2.29,0]]},
      {duration:1.88, salute:[[0,0],[.18,-.22],[.55,1.11],[.91,.68],[1.39,-.18],[1.88,0]],
        turn:[[0,0],[.23,-.13],[.53,.78],[.92,.71],[1.42,-.24],[1.88,0]],
        bow:[[0,0],[.22,-.28],[.6,.95],[1.0,.48],[1.44,-.39],[1.88,0]], reach:[[0,0],[.55,-.37],[1.2,.21],[1.88,0]],
        blink:[[0,0],[.25,0],[.53,1],[.7,1],[1.05,0],[1.88,0]], light:[[0,0],[.3,.12],[.58,.65],[1.08,.4],[1.88,0]]},
      {duration:2.82, reach:[[0,0],[.25,-.3],[.67,1.14],[1.09,.77],[1.57,.24],[2.06,-.12],[2.82,0]],
        salute:[[0,0],[.32,.33],[.64,.77],[1.06,-.42],[1.56,-.15],[2.09,.31],[2.82,0]],
        turn:[[0,0],[.32,.27],[.71,-.68],[1.23,-.47],[1.94,.7],[2.82,0]],
        bow:[[0,0],[.28,.13],[.69,.38],[1.2,-.52],[1.86,-.62],[2.31,.28],[2.82,0]],
        objectX:[[0,273],[.52,238],[.83,177],[1.2,113],[1.52,253],[1.88,501],[2.29,719],[2.82,882]], objectY:[[0,562],[.52,543],[.85,474],[1.22,394],[1.56,327],[1.93,194],[2.33,109],[2.82,57]],
        roll:[[0,-17],[.52,-32],[.98,-13],[1.37,28],[1.83,21],[2.32,-8],[2.82,-38]], depth:[[0,-.55],[.54,-.39],[.93,.6],[1.27,.65],[1.71,.05],[2.82,-.8]],
        show:[[0,0],[.34,0],[.61,1],[1.99,1],[2.49,.32],[2.82,0]], light:[[0,0],[.42,.15],[.9,1],[1.81,.9],[2.4,.27],[2.82,0]]},
      {duration:2.33, reach:[[0,0],[.24,.66],[.54,-.34],[.87,1.18],[1.23,.62],[1.77,-.2],[2.33,0]],
        salute:[[0,0],[.3,.46],[.58,-.3],[.91,.79],[1.35,.2],[1.82,-.28],[2.33,0]],
        turn:[[0,0],[.28,-.45],[.57,.22],[.91,-.61],[1.29,.62],[1.73,.16],[2.33,0]],
        bow:[[0,0],[.24,.45],[.58,-.41],[.9,.57],[1.32,-.58],[2.33,0]],
        objectX:[[0,254],[.55,233],[.93,165],[1.32,91],[1.72,197],[2.33,380]], objectY:[[0,571],[.55,542],[.93,484],[1.32,341],[1.75,262],[2.33,164]],
        roll:[[0,-17],[.54,-24],[.96,11],[1.37,-16],[1.78,13],[2.33,25]], depth:[[0,-.51],[.53,-.41],[.93,.87],[1.34,.5],[2.33,-.81]],
        show:[[0,0],[.55,0],[.79,1],[1.49,1],[2.09,.32],[2.33,0]], light:[[0,0],[.29,.34],[.56,.12],[.95,.91],[1.53,.63],[2.33,0]]}
    ]
  }
};

function gestureScalar(clip,key,t) {
  const knots=clip[key];
  if(!knots) return 0;
  for(let i=1;i<knots.length;i++){
    const [t1,v1]=knots[i];
    if(t>t1) continue;
    const [t0,v0]=knots[i-1];
    const f=Math.max(0,(t-t0)/(t1-t0));
    const u=f*f*(3-2*f);
    if(!['objectX','objectY','roll'].includes(key)) return v0+(v1-v0)*u;
    // Velocity is carried through waypoints on flight tracks.
    const [tp,vp]=knots[Math.max(0,i-2)],[tn,vn]=knots[Math.min(knots.length-1,i+1)];
    const m0=(i===1?0:(v1-vp)/(t1-tp))*(t1-t0);
    const m1=(i===knots.length-1?0:(vn-v0)/(tn-t0))*(t1-t0);
    return v0+(v1-v0)*u + m0*f*(f-1)**2 + m1*f*f*(f-1);
  }
  return knots.at(-1)[1];
}

function featurePerformance(id) {
  const spec=featuredGestures[id];
  if(!spec) return null;
  const visit=['lift','reach','salute','turn','bow','objectX','objectY','roll','depth','light','show','blink'];
  let lastKind=-1,lastAge=0,start=0;
  const d=new Float32Array(visit.length);
  const now={};
  return {spec,id,read(values,age,kind,dt,t){
    const clip=spec.tracks[kind];
    if(age<lastAge || kind!==lastKind && age<.35) start=t;
    lastKind=kind;lastAge=age;
    for(let i=0;i<visit.length;i++){
      const k=visit[i];
      const v=gestureScalar(clip,k,Math.min(age,clip.duration));
      const responsive=k.startsWith('object')||['show','light','depth','roll'].includes(k);
      d[i]+=(v-d[i])*(1-Math.exp(-(responsive?41:27)*dt));
      now[k]=d[i];
    }
    now.age=age;now.kind=kind;now.clip=clip;now.clock=t;now.start=start;
    const idle=age>clip.duration ? Math.min(1,(age-clip.duration)*1.8) : 0;
    values.StageLift=now.lift+(id==='niva' ? .095*Math.sin(t*1.51)*idle:0);
    values.StageReach=now.reach+(id==='flybit' ? .12*Math.sin(t*1.63)*idle:0);
    values.StageSalute=now.salute;
    values.StageTurn=now.turn+.07*Math.sin(t*1.19)*idle;
    values.StageBow=now.bow;
    values.StageWind=Math.sin((t-start)*5.5)*Math.max(Math.abs(now.reach),Math.abs(now.lift),Math.abs(now.salute))*.7
      +(.27*Math.sin(t*2.12)+.12*Math.cos(t*3.14))*idle;
    if(now.blink){
      values.ParamEyeLOpen*=1-.84*now.blink;
      if(id==='niva') values.ParamEyeROpen*=1-.84*now.blink;
    }
    return now;
  }};
}
/* Standalone sprites and trails are composited on the same canvas as the actor.
   This uses the illustration coordinate space, so the arcs stay on the fingers
   when the portrait is resized or expanded. */
function gestureSeparation(p){
  return p ? Math.min(1,(Math.abs(p.objectX)+Math.abs(p.objectY)+Math.abs(p.roll)*2)/24) : 0;
}
function gesturePass(gl,paintState,performance,sprite,upload) {
  const {pos,uv,opacity,glint}=paintState;
  const buffer=gl.createBuffer();
  const fx=document.createElement('canvas');
  fx.width=256;fx.height=128;
  const c=fx.getContext('2d'),[r,g,b]=performance.spec.palette.map(n=>Math.round(n*255));
  for(const [x,star] of [[64,false],[192,true]]){
    const fill=c.createRadialGradient(x,64,0,x,64,63);
    fill.addColorStop(0,'#fff');fill.addColorStop(.12,`rgba(${r},${g},${b},.84)`);
    fill.addColorStop(.42,`rgba(${r},${g},${b},.30)`);fill.addColorStop(1,`rgba(${r},${g},${b},0)`);
    c.fillStyle=fill;c.fillRect(x-63,1,126,126);
    if(!star) continue;
    c.fillStyle='#fff9e9';c.beginPath();
    c.moveTo(x,3);c.quadraticCurveTo(x+6,55,x+56,64);c.quadraticCurveTo(x+5,71,x,125);
    c.quadraticCurveTo(x-6,72,x-56,64);c.quadraticCurveTo(x-5,57,x,3);c.fill();
  }
  const fxTex=upload(fx);
  const N=performance.id==='niva';
  const quadPoints=[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,-.5],[.5,.5],[-.5,.5]];
  const rad=Math.PI/180;
  function batch(tex,points,alpha,add=false) {
    if(!points.length||alpha<.006) return;
    if(add) gl.blendFunc(gl.ONE,gl.ONE);
    gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,Float32Array.from(points),gl.STREAM_DRAW);
    gl.vertexAttribPointer(pos,2,gl.FLOAT,false,16,0);
    gl.vertexAttribPointer(uv,2,gl.FLOAT,false,16,8);
    gl.uniform1f(glint,0);
    gl.uniform1f(opacity,Math.min(1,alpha));
    gl.drawArrays(gl.TRIANGLES,0,points.length/4);
    if(add) gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  }
  function quad(out,x,y,w,h,a,u=0,v=0,s=1,t=1) {
    const co=Math.cos(a),si=Math.sin(a);
    for(const [i,j] of quadPoints){
      const m=w*i,n=h*j;
      out.push((x+m*co-n*si-460)/460,(690-y-m*si-n*co)/460,u+(i+.5)*s,v+(j+.5)*t);
    }
  }
  function logo(out,x,y,w,h,angle,flutter) {
    const co=Math.cos(angle),si=Math.sin(angle);
    const edges=[0,.24,.72,1];
    for(let j=1;j<edges.length;j++){
      const first=edges[j-1],length=edges[j]-first;
      for(const [a,v] of quadPoints){
        const u=first+(a+.5)*length;
        const side=1-Math.min(1,Math.min(u,1-u)*4.1);
        const m=(u-.5)*w*(1-flutter*side*.095),n=v*h+flutter*side*(.5-v)*h*.155;
        out.push((x+m*co-n*si-460)/460,(690-y-m*si-n*co)/460,u,v+.5);
      }
    }
  }
  const star=(out,x,y,size,angle)=>quad(out,x,y,size,size,angle,.5,0,.5,1);
  const glow=(out,x,y,w,h,angle=0)=>quad(out,x,y,w,h,angle,0,0,.5,1);
  const clamp=v=>Math.max(0,Math.min(1,v));
  return p=>{
    if(!p) return;
    const {age,clock,light,roll,depth,clip,kind}=p;
    const alive=age<clip.duration+.16;
    const front=[],trail=[],near=[],stars=[],prop=[];
    if(N){
      const y=250+p.objectY,x=144+p.objectX;
      const separate=gestureSeparation(p);
      if(separate>.01){
        const size=1+depth*.18;
        quad(prop,x,y,226*size,258*size,roll*rad);
        batch(sprite,prop,separate);
      }
      if(light>.025 && alive && kind===1){
        const x=548+p.turn*15,y=137+p.bow*18;
        glow(near,x,y,87,69);
        star(stars,x,y,49,age*.84);
        star(stars,x-28,y+25,19,-age*.75);
        star(stars,x+46,y-9,17,age*.72);
      }else if(light>.025 && alive){
        const angle=age*3.6+.3;
        const radius=kind===2?126:101;
        for(let i=0;i<32;i++){
          const t=angle-i*.094;
          const a=x+radius*Math.cos(t),z=y+radius*.39*Math.sin(t);
          const size=18*(1-i/34)+3;
          glow(trail,a,z,size*1.65,size*.72,t+Math.PI/2);
        }
        glow(near,x+5,y+16,kind===2?166:110,kind===2?132:88);
        for(let i=0;i<(kind===2?12:6);i++){
          const a=2.399*i+age*(1.7+i%3*.48),rr=38+(i*47)%125;
          star(stars,x+Math.cos(a)*rr,y+Math.sin(a)*rr*.68,11+i%5*4.9,a*.7);
        }
        if(kind===2 && age>.7 && age<2.33){
          // A brief second constellation crosses to the open hand.
          const q=clamp((age-.81)/1.16);
          for(let i=0;i<18;i++){
            const s=q-i*.026;
            if(s<0) continue;
            const palmX=798-13*p.reach,palmY=750-34*p.reach;
            const bx=x+(palmX-x)*s, by=y+(palmY-y)*s-175*Math.sin(s*Math.PI);
            glow(trail,bx,by,28-i*.85,14-i*.32,.45);
            if(i%5===0) star(stars,bx,by,14-i*.24,clock*1.8+i);
          }
        }
      }else if(!alive && .5+.5*Math.sin(clock*1.24)>.91){
        star(stars,151+5*Math.sin(clock),269,13+9*Math.cos(clock*2),clock*.5);
      }
    }else{
      if(p.show>.012 || light>.06){
        const x=p.objectX,y=p.objectY;
        if(p.show>.012){
          for(let i=0;i<26;i++){
            const t=Math.max(kind===2 ? .49 : .39,age-i*.018);
            const bx=gestureScalar(clip,'objectX',t),by=gestureScalar(clip,'objectY',t);
            const last=Math.max(0,t-.012);
            const angle=Math.atan2(by-gestureScalar(clip,'objectY',last),bx-gestureScalar(clip,'objectX',last));
            const spread=Math.sin(i*.31+age*8)*i*.34;
            glow(trail,bx+Math.sin(angle)*spread,by-Math.cos(angle)*spread,24+2.5*i,22-i*.63,angle);
            if(i%5===0) star(stars,bx-8,by+spread,15-i*.34,angle);
          }
          glow(near,x,y,105+46*depth,100,roll*rad);
          const size=1+depth*.55;
          logo(prop,x,y,152*size,146*size,roll*rad,Math.sin(age*21));
          batch(fxTex,trail,.35*light*p.show,true);
          batch(fxTex,near,.33*light*p.show,true);
          batch(sprite,prop,p.show);
          batch(fxTex,stars,.76*light*p.show,true);
          return;
        }
        // The headset answers with a tiny light sweep, not a second flying object.
        if(kind===1 && age>.30){
          glow(near,598,220,94,73,-.4);
          for(let i=0;i<5;i++) star(stars,603+i*15,214-i*17+4*Math.sin(clock*7+i),26-i*3,clock);
        }
      }
    }
    if(!alive || light>.015){
      const a=alive ? light : .32;
      batch(fxTex,trail,.51*a,true);
      batch(fxTex,near,.48*a,true);
      batch(fxTex,stars,.77*a,true);
    }
  };
}
/* Cages are traced against the original image. Their deformations cross the
   illustrated joints with a shared mesh; a puppet may bend a sleeve without
   uncovering the original fingers underneath or tearing the collar. */
function gestureCages(data,field){
  const step=5,W=184,H=276;
  const canvas=document.createElement('canvas');
  canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.scale(1/step,1/step);
  const clamp=x=>Math.max(0,Math.min(1,x));
  const smooth=x=>{const v=clamp(x);return v*v*(3-2*v);};
  function proximity(paths,radius){
    ctx.clearRect(0,0,920,1380);
    for(const path of paths) ctx.fill(new Path2D(path),'evenodd');
    const alpha=ctx.getImageData(0,0,W,H).data;
    const distance=new Float32Array(W*H);
    for(let i=0;i<distance.length;i++) distance[i]=alpha[i*4+3]>64?0:10000;
    for(let y=1;y<H;y++) for(let x=0;x<W;x++){
      const i=y*W+x;
      const left=x?distance[i-1]+1:10000;
      const diag=x?distance[i-W-1]+1.414:10000;
      const other=x<W-1?distance[i-W+1]+1.414:10000;
      distance[i]=Math.min(distance[i],left,distance[i-W]+1,diag,other);
    }
    for(let y=H-2;y>=0;y--) for(let x=W-1;x>=0;x--){
      const i=y*W+x;
      const right=x<W-1?distance[i+1]+1:10000;
      const diag=x<W-1?distance[i+W+1]+1.414:10000;
      const other=x?distance[i+W-1]+1.414:10000;
      distance[i]=Math.min(distance[i],right,distance[i+W]+1,diag,other);
    }
    return (x,y)=>{
      // Interpolate neighboring distance samples to avoid stepped edges.
      const u=Math.max(0,Math.min(W-1.01,x/step-.5)),v=Math.max(0,Math.min(H-1.01,y/step-.5));
      const i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,k=j*W+i;
      const d=(1-b)*(distance[k]*(1-a)+distance[k+1]*a)+b*(distance[k+W]*(1-a)+distance[k+W+1]*a);
      return 1-smooth(d*step/radius);
    };
  }
  for(const {shapes,name,center,anchor,vector,falloff,travel,neck,delay} of data.cages){
    const strength=v=>delay==='wind' ? v.StageWind+(v.ParamHairTip??0)*.62 : v[name]??0;
    const near=proximity(shapes.map(id=>data.paths[id]),falloff);
    const [px,py]=anchor,[cx,cy]=center,[dx,dy,degrees,scale=0]=vector;
    const az=degrees*Math.PI/180;
    field(strength,(x,y)=>{
      const k=near(x,y);
      if(k<.002) return null;
      const u=x-px,v=y-py;
      const blend=neck ? 1-smooth((y-neck[0])/(neck[1]-neck[0])) :
        smooth(((x-px)*(cx-px)+(y-py)*(cy-py))/(Math.max(1,Math.hypot(cx-px,cy-py))*travel));
      const weight=k*blend;
      if(weight<.002) return null;
      return [(dx-v*az+(x-cx)*scale)*weight,(dy+u*az+(y-cy)*scale)*weight];
    },true);
  }
}
