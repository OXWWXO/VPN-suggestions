/* Portrait coordinates are in original 920 × 1380 pixels.
   Eyes and lips: center x/y, width, height, roll (degrees).
   Neck: tempo seed. Lock: light path along hair, ribbon or scarf. Gem: light anchor.
   Lines: greeting, head, accessory, quick second tap. */
const companionRigs = {
  "niva": {
    "eyes":[[371,224,43,21,-29],[443,186,51,21,-17]], "lips":[426,257,47,23,-22],
    "neck":[468,336], "lock":[541,276,837,473], "gem":[526,278], "skin":"#ffcadb", "ink":"#431445",
    "lines":["来得正好，借你的手指连一颗星。","嘘，小行星在帽檐上睡觉呢。","这颗星坠亮了。它好像认得你。","好啦好啦，下一颗就用你的名字。"]
  },
  "flybit": {
    "eyes":[[407,254,53,25,-32],null], "lips":[483,289,57,34,-24],
    "neck":[478,370], "lock":[319,296,133,403], "gem":[604,323], "skin":"#ffcec7", "ink":"#301740",
    "lines":["签收一下！今天的第一缕顺风。","耳机里？是你上次点的那首歌！","蓝灯一闪，就有一封信在找我。","急件吗？这就出发！"]
  },
  "sufe": {
    "eyes":[[418,247,42,17,-23],[502,211,51,18,-17]], "lips":[482,282,53,9,-22],
    "neck":[501,365], "lock":[596,256,801,407], "gem":[575,310], "skin":"#ffc0af", "ink":"#56101c",
    "lines":["手给我。人这么多，走散了可不好找。","耳朵动了？……你靠得太近啦。","扇上的花好看，还是我好看？","还想看？那我偏要藏起来。"]
  },
  "sntp": {
    "eyes":[[418,220,48,20,-25],[506,182,53,21,-17]], "lips":[490,253,46,10,-21],
    "neck":[501,336], "lock":[574,271,818,467], "gem":[571,275], "skin":"#ffcfba", "ink":"#492527",
    "lines":["伸出手，白鸟会停在你掌心。","发梢沾了羽毛？替我摘一下吧。","绿宝石在发光，南风要来了。","听见了。你也想飞一圈？"]
  },
  "ikuuu": {
    "eyes":[[427,222,41,21,-12],[512,198,46,22,-14]], "lips":[486,265,54,29,-16],
    "neck":[469,344], "lock":[370,237,293,375], "gem":[558,287], "skin":"#ffb78c", "ink":"#491924",
    "lines":["嘿，前排还有个位置，留给你了！","猫耳是天线，专收好心情！","闪电一亮，轮到你来唱副歌！","哒哒！这个节奏我喜欢！"]
  },
  "youtu": {
    "eyes":[[458,277,42,17,-19],[539,250,45,18,-19]], "lips":[515,315,42,7,-18],
    "neck":[505,377], "lock":[377,246,180,430], "gem":[552,407], "skin":"#ffbeb4", "ink":"#651e36",
    "lines":["要搭便车吗？下一站是月亮。","轻一点，兔耳朵很怕痒的。","这块石头会记住每一次日出。","等等我，行李箱还没扣好呢！"]
  },
  "boostnet": {
    "eyes":[[421,273,47,15,-9],[507,241,49,15,-27]], "lips":[491,328,68,12,-20],
    "neck":[497,400], "lock":[592,310,750,487], "gem":[444,171], "skin":"#b66b4b", "ink":"#271829",
    "lines":["抓稳了。我们去云层上面看雨。","头发？刚才被闪电蹭了一下。","戴上护目镜，别错过第一道闪电。","收到，倒数就交给你了！"]
  },
  "byg": {
    "eyes":[[447,263,44,15,-16],[527,237,40,15,-21]], "lips":[508,307,39,8,-18],
    "neck":[492,350], "lock":[397,293,189,370], "gem":[421,343], "skin":"#dbaab2", "ink":"#3a224b",
    "lines":["可以替我听听新曲的第一句吗？","别动。月光落在你指尖了。","这颗水滴里藏着海的声音。","想听安可？那就再吹一遍。"]
  },
  "wgetcloud": {
    "eyes":[[421,235,40,13,-13],[497,219,40,13,-10]], "lips":[470,289,46,5,-11],
    "neck":[465,356], "lock":[554,175,701,281], "gem":[534,278], "skin":"#e4ab8e", "ink":"#37202b",
    "lines":["你上次读到的那一页，我折了角。","镜片上，又多了一个指印。","金链的另一端，系着图书馆的钥匙。","借阅期限？给你多留一天。"]
  },
  "u1s1": {
    "eyes":[[408,218,39,11,-13],[486,196,40,11,-13]], "lips":[463,261,55,5,-15],
    "neck":[475,336], "lock":[367,204,250,272], "gem":[394,295], "skin":"#d3977c", "ink":"#29121f",
    "lines":["选一张牌。别急着告诉我。","看着我的眼睛，猜猜哪边是真？","对着水晶说谎，就会出现彩虹。","第二次也选它？有意思。"]
  },
  "yuzhou": {
    "eyes":[[401,254,46,18,-17],[483,239,43,17,-5]], "lips":[460,295,53,13,-12],
    "neck":[464,368], "lock":[385,286,272,353], "gem":[522,336], "skin":"#da847f", "ink":"#371236",
    "lines":["副驾驶，今天想绕哪颗星球飞？","头盔的玻璃上有你的倒影。","星星是从土星环上捡来的哦。","又发现新星啦？快指给我看！"]
  },
  "chuixue": {
    "eyes":[[428,193,43,16,13],[507,215,41,16,20]], "lips":[465,253,41,8,11],
    "neck":[449,323], "lock":[394,205,163,352], "gem":[377,278], "skin":"#e1b9c5", "ink":"#393052",
    "lines":["雪狼认得你的脚步声。","你手心好暖，雪都化了。","这片冰晶，到春天也不会融化。","别急，极光就要越过山脊了。"]
  },
  "liangxin": {
    "eyes":[[399,228,44,19,-25],[484,199,45,18,-14]], "lips":[465,273,47,15,-21],
    "neck":[466,343], "lock":[361,228,237,425], "gem":[394,310], "skin":"#ffc599", "ink":"#482025",
    "lines":["晒过太阳的薄荷茶，尝一口吗？","头发里还有花瓣？帮我数数吧。","这是第一株向日葵结的种子。","慢点喝，茶还烫着呢。"]
  },
  "tag": {
    "eyes":[[410,226,39,11,-15],[476,206,40,11,-12]], "lips":[462,271,52,7,-16],
    "neck":[467,342], "lock":[364,208,194,324], "gem":[529,278], "skin":"#bb7852", "ink":"#321525",
    "lines":["地图摊好了。你来挑个方向吧。","帽檐压低点，别让风把它卷走。","这颗绿石头，总是指向故乡。","抄近路？那可得穿过一片云海。"]
  },
  "flowercloud": {
    "eyes":[[419,234,44,18,-19],[499,211,46,18,-15]], "lips":[475,273,42,7,-17],
    "neck":[479,341], "lock":[359,240,123,400], "gem":[542,281], "skin":"#ffbdb5", "ink":"#59132d",
    "lines":["挑一朵花吧，今晚它会开在梦里。","小心惊醒发间的蝴蝶。","猜猜看，翡翠里藏的是什么花香？","两个愿望？那要再种一朵花。"]
  },
  "nexitally": {
    "eyes":[[440,236,43,19,-21],[520,208,41,17,-15]], "lips":[498,274,48,17,-20],
    "neck":[494,344], "lock":[384,227,235,388], "gem":[364,202], "skin":"#ffd0b6", "ink":"#521f29",
    "lines":["来一杯草莓云朵？奶油加倍！","帽子上的樱桃可不能吃呀。","这两颗樱桃，是我的幸运符。","再来一杯？这次换你摇一摇！"]
  }
};

// Atlas textures are shared by independently rigged character parts.
// Some models include a stationary scene behind the moving layers.
async function portraitPuppet(image,character,signal) {
  const id=character.id;
  const base=new URL('models/'+id+'/',document.baseURI);
  async function get(file,binary=false) {
    const response=await fetch(new URL(file,base),{signal});
    if(!response.ok) throw Error(file+' '+response.status);
    return binary?response.arrayBuffer():response.json();
  }
  const {FileReferences:files,Interactions:hits}=await get(id+'.model3.json');
  const [binary,motions,art]=await Promise.all([
    get(files.Moc,true),
    Promise.all(['Tap','Pat','Magic','Encore'].map(group=>get(files.Motions[group][0].File))),
    Promise.all(files.Textures.map(async path=>{
      const sprite=new Image();
      sprite.src=new URL(path,base).href;
      await sprite.decode();
      return sprite;
    }))
  ]);
  if(signal.aborted) return;
  const model=Mochi.loadMoc(binary);
  const actor=new Mochi.ModelInstance(model,{kernels:'js'});
  const meshes=model.meshes;
  const canvas=document.createElement('canvas');
  canvas.width=920;
  canvas.height=1380;
  canvas.setAttribute('aria-hidden','true');
  canvas.dataset.model=id;
  const gl=canvas.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false});
  if(!gl) throw Error('WebGL unavailable');
  const program=gl.createProgram();
  function shader(type,source) {
    const s=gl.createShader(type);
    gl.shaderSource(s,source);
    gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);
    gl.deleteShader(s);
  }
  shader(gl.VERTEX_SHADER,`
    attribute vec2 pos,uv;
    varying vec2 coord;
    void main() {
      gl_Position=vec4(pos.x,pos.y/1.5,0.0,1.0);
      coord=uv;
    }`);
  shader(gl.FRAGMENT_SHADER,`
    precision highp float;
    uniform sampler2D tex;
    uniform float opacity;
    varying vec2 coord;
    void main(){gl_FragColor=texture2D(tex,coord)*opacity;}`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const pos=gl.getAttribLocation(program,'pos'),uv=gl.getAttribLocation(program,'uv');
  const opacity=gl.getUniformLocation(program,'opacity');
  gl.enableVertexAttribArray(pos);
  gl.enableVertexAttribArray(uv);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  const textures=art.map(source=>{
    const tex=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
    return tex;
  });
  function buffer(data,type=gl.ARRAY_BUFFER,hint=gl.STATIC_DRAW) {
    const b=gl.createBuffer();
    gl.bindBuffer(type,b);
    gl.bufferData(type,data,hint);
    return b;
  }
  const batches=meshes.ids.map((_,i)=>({
    uv:buffer(meshes.uvs[i]),position:buffer(actor.drawableVertices[i],gl.ARRAY_BUFFER,gl.DYNAMIC_DRAW),
    index:buffer(meshes.triangles[i],gl.ELEMENT_ARRAY_BUFFER),
    version:actor.drawableVertexVersion[i],i
  })).sort((a,b)=>actor.drawableRenderOrder[a.i]-actor.drawableRenderOrder[b.i]);
  function paint(){
    gl.clear(gl.COLOR_BUFFER_BIT);
    for(const batch of batches){
      const i=batch.i;
      if(!actor.drawableVisible[i] || actor.drawableOpacity[i]===0) continue;
      gl.bindTexture(gl.TEXTURE_2D,textures[meshes.texture[i]]);
      gl.bindBuffer(gl.ARRAY_BUFFER,batch.uv);
      gl.vertexAttribPointer(uv,2,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,batch.position);
      if(batch.version!==actor.drawableVertexVersion[i]){
        gl.bufferSubData(gl.ARRAY_BUFFER,0,actor.drawableVertices[i]);
        batch.version=actor.drawableVertexVersion[i];
      }
      gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,batch.index);
      gl.uniform1f(opacity,actor.drawableOpacity[i]);
      gl.drawElements(gl.TRIANGLES,meshes.triangles[i].length,gl.UNSIGNED_SHORT,0);
    }
  }
  function dispose(){
    canvas.remove();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
  // Sample the four authored reactions. Ease each axis on interruption.
  function sample(curve,t){
    const a=curve.Segments;
    for(let i=2;i<a.length;i+=3){
      if(t<=a[i+1]){
        const f=(t-a[i-2])/(a[i+1]-a[i-2]);
        return a[i-1]+f*(a[i+2]-a[i-1]);
      }
    }
    return a.at(-1);
  }
  // Damped oscillators with separate masses for the tips, silk and jewelry.
  // Fixed substeps keep the motion stable on low-refresh displays.
  function joint(stiffness,drag){
    let x=0,v=0;
    return (target,dt)=>{
      const steps=Math.ceil(dt*120),h=dt/steps;
      for(let i=0;i<steps;i++){
        v+=((target-x)*stiffness-drag*v)*h;
        x+=v*h;
      }
      return x;
    };
  }
  const fore=joint(36,5),tips=joint(25,4.2),cape=joint(21,4.7),ribbon=joint(32,4.3);
  const jewel=joint(93,3.4),glance=joint(128,20),lookUp=joint(128,20);
  const seed=Number(character.num),rate=.94+seed%7*.047;
  const values={};
  const relic=meshes.ids.indexOf('Relic0');
  const fan=meshes.ids.indexOf('Fan');
  // Critically damped follow-through for gaze, eyelids and the neck.
  const lean=joint(54,13),incline=joint(88,15),nod=joint(105,16),ear=joint(175,7);
  const thread=joint(61,5.2),hem=joint(28,5.8),secondEar=joint(136,8);
  const hasFan=model.parameters.ids.includes('ParamFan');
  const token={};
  let last=0,clock=0,blinkAt=1.45+seed*.126,previous=0,attention=0;
  function draw(time,age,kind,tx,ty){
    const dt=Math.max(.001,Math.min(.06,(time-last)/1000));
    last=time;
    clock+=dt;
    const t=clock*rate;
    const sequence=motions[kind];
    const active=age<sequence.Meta.Duration;
    for(const curve of sequence.Curves){
      const k=curve.Id;
      const raw=sample(curve,Math.max(0,age));
      const a=k.endsWith('Open')?42:k==='ParamPose'?15:23;
      token[k]=k==='ParamMagic'?raw:(token[k]??raw)+(raw-(token[k]??raw))*(1-Math.exp(-a*dt));
      values[k]=token[k];
    }
    const pose=values.ParamPose;
    const impulse=Math.max(-1,Math.min(1,(pose-previous)/dt*.32));
    previous=pose;
    const breeze=.44*Math.sin(t*1.42)+.26*Math.sin(t*2.29+seed)+.13*Math.sin(t*.58);
    const gust=breeze+impulse*.7+tx*.12;
    values.ParamBreath=.48-.4*Math.cos(t*1.69)+pose*.095;
    values.ParamBodyAngleZ=lean(.135*Math.sin(t*1.02)+tx*.20+values.ParamBodyAngleZ,dt);
    values.ParamAngleX=incline(.14*Math.sin(t*.93)+tx*.64+values.ParamAngleX,dt);
    values.ParamAngleZ=.13*Math.sin(t*.92+seed)+tx*.12+values.ParamAngleZ;
    values.ParamAngleY=nod(.14*Math.sin(t*1.69+.65)+ty*.46+values.ParamAngleY,dt);
    values.ParamEar=ear((values.ParamEar||0)+.16*Math.sin(t*2.65),dt);
    values.ParamHairFront=fore(gust-.32*values.ParamAngleX,dt);
    values.ParamHairBack=.72*breeze-.24*values.ParamAngleZ;
    values.ParamHairTip=tips(values.ParamHairFront+.14*Math.cos(t*3),dt);
    values.ParamCloth=cape(.78*gust+.14*Math.sin(t*1.14),dt);
    values.ParamRibbon=ribbon(values.ParamCloth+.28*Math.sin(t*2.96),dt);
    values.ParamPendant=jewel(.25*Math.sin(t*2.51)+.13*Math.sin(t*3.64)+.49*impulse,dt);
    values.ParamHover=.57*Math.sin(t*1.89)+.13*Math.sin(t*3.04);
    if(hasFan){
      values.ParamEarR=secondEar(values.ParamEarR+.09*Math.sin(t*2.45+.7),dt);
      values.ParamFan+=.105*Math.sin(t*1.78)+.075*Math.cos(t*2.51);
      values.ParamThread=thread(-.38*pose-.27*values.ParamProp+.49*impulse+.16*breeze,dt);
      values.ParamBelt=hem(.24*gust-.42*values.ParamBodyAngleZ,dt);
    }
    if(!active && clock>attention) attention=clock+2.4+Math.random()*3;
    const dart=attention-clock<.62 ? .29*Math.sin(seed+Math.round(attention)) : 0;
    values.ParamEyeBallX=glance(tx*.93+values.ParamEyeBallX+dart,dt);
    values.ParamEyeBallY=lookUp(ty*.95+values.ParamEyeBallY,dt);
    if(active) blinkAt=clock+1.6+seed%4*.3;
    if(clock>blinkAt+.26) blinkAt=clock+2.2+Math.random()*3.2;
    const blink=Math.max(0,Math.min(1,(clock-blinkAt)*11,(blinkAt+.24-clock)*8));
    for(const key of ['ParamEyeLOpen','ParamEyeROpen']) values[key]*=1-blink;
    values.ParamGleam=Math.max(values.ParamGleam,.16+.14*Math.sin(t*3.4));
    values.ParamFlash=Math.max(values.ParamFlash,.12+.48*(.5+.5*Math.cos(t*2.4))**6);
    model.parameters.ids.forEach((name,i)=>actor.setParameter(i,values[name]??0));
    actor.evaluate();
    if(fan>=0 && hits.prop){
      // Map the moving fan mesh back to the 920 × 1380 portrait.
      const v=actor.drawableVertices[fan];
      let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity;
      for(let i=0;i<v.length;i+=2){
        left=Math.min(left,v[i]);
        right=Math.max(right,v[i]);
        bottom=Math.min(bottom,v[i+1]);
        top=Math.max(top,v[i+1]);
      }
      hits.prop[0]=460+230*(left+right);
      hits.prop[1]=690-230*(bottom+top);
    }else if(relic>=0){
      const v=actor.drawableVertices[relic];
      hits.prop[0]=460+230*(v[0]+v.at(-2));
      hits.prop[1]=690-230*(v[1]+v.at(-1));
    }
    paint();
  }
  return {canvas,draw,dispose,hits};
}


// Only the frontmost, on-screen portrait runs. Releasing a hidden puppet
// also drops its canvas textures while browsing the gallery.
function attachCompanions() {
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let enabled=!reduce.matches;
  const views=[];
  function sync() {
    for(const view of views) view.refresh();
  }
  function mount(node) {
    const parent=node.parentElement;
    const dialog=node.closest('dialog');
    const toggle=parent.querySelector('.motionSwitch');
    const balloon=parent.querySelector('.talk');
    let pending,c,rig,img,puppet,request,current=0,onscreen=false,timer;
    let tx=0,ty=0,lastTap=-Infinity,kind=0,reply=false,fx;
    function stop() {
      cancelAnimationFrame(request);
      pending?.abort();
      pending=null;
      puppet?.dispose();
      puppet=null;
      current=0;
      request=0;
    }
    function animate(now) {
      request=requestAnimationFrame(animate);
      if(now-current<1000/36) return;
      current=now;
      puppet.draw(now,(now-lastTap)/1000,kind,tx,ty);
    }
    function unavailable() {
      stop();
      toggle.setAttribute('aria-pressed','false');
      toggle.querySelector('span').textContent='静止';
      toggle.title=location.protocol==='file:'?'请在线打开动态立绘':'重新加载动态立绘';
      toggle.setAttribute('aria-label',toggle.title);
    }
    function refresh() {
      toggle.setAttribute('aria-pressed',String(enabled));
      toggle.title=enabled?'暂停动态立绘':'开启动态立绘';
      toggle.setAttribute('aria-label',toggle.title);
      toggle.querySelector('span').textContent=enabled?'动态':'静止';
      const active=onscreen && !document.hidden &&
        (dialog ? dialog.open : !document.querySelector('dialog[open]'));
      if(!enabled || !active || parent.classList.contains("original")) {
        stop();
        if(!active || parent.classList.contains("original")) clearReply();
        return;
      }
      if(location.protocol==='file:') return unavailable();
      if(!pending && !request && rig && img) {
        const controller=pending=new AbortController();
        const signal=controller.signal;
        portraitPuppet(img,c,signal).then(actor=>{
          if(signal.aborted || !actor) return;
          puppet=actor;
          puppet.canvas.addEventListener('webglcontextlost',()=>{
            if(puppet===actor) unavailable();
          },{once:true});
          if(reply) lastTap=performance.now();
          node.append(puppet.canvas);
          animate(performance.now());
        }).catch(error=>{
          if(!signal.aborted) {
            unavailable();
            console.warn('静态立绘',error.message);
          }
        });
      }
    }
    function clearReply() {
      clearTimeout(timer);
      fx?.remove();
      if(!reply) return;
      reply=false;
      balloon.classList.remove('speaking');
      balloon.querySelector('span').textContent='点我互动';
    }
    function bind(data,image) {
      stop();
      clearReply();
      tx=ty=0;
      lastTap=-Infinity;
      c=data;
      rig=companionRigs[c.id];
      img=image;
      parent.style.setProperty('--accent',c.color);
      const themes={sufe:'regions',nexitally:'regions',u1s1:'regions',sntp:'daily',liangxin:'daily',tag:'daily',flybit:'backup',chuixue:'backup',byg:'backup',boostnet:'backup'};
      node.style.setProperty('--scenery','url("../assets/sky/'+(themes[c.id]||'premium')+'.webp")');
      node.setAttribute('aria-label','与'+c.name+'互动');
      image.addEventListener('load',refresh,{once:true});
      refresh();
    }
    toggle.onclick=()=>{enabled=toggle.getAttribute('aria-pressed')!=='true'; sync()};
    function effect(x,y) {
      fx?.remove();
      fx=document.createElement('div');
      fx.className='pulseArt';
      fx.style.left=x+'px';
      fx.style.top=y+'px';
      fx.setAttribute('aria-hidden','true');
      const stars=Array.from({length:12},(_,i)=>{
        const a=i*Math.PI/6;
        const r=46+(i%3)*19;
        return '<i style="--x:'+Math.round(Math.cos(a)*r)+'px;--y:'+Math.round(Math.sin(a)*r)+'px;--delay:'+i%4*38+'ms"></i>';
      });
      fx.innerHTML='<svg viewBox="-60 -60 120 120"><circle r="50"/><circle r="45" stroke-dasharray="1 5"/><path d="M0 -58L9 -9 58 0 9 9 0 58 -9 9 -58 0 -9 -9Z M0 -38L38 0 0 38 -38 0Z"/></svg>'+stars.join('');
      node.append(fx);
      fx.querySelector('svg').addEventListener('animationend',e=>e.target.parentElement?.remove(),{once:true});
    }
    function react(event) {
      if(!rig || !img || parent.classList.contains("original")) return;
      const r=node.getBoundingClientRect();
      const center=!event.detail || event.currentTarget===balloon;
      const x=center?r.width*.75:event.clientX-r.left;
      const y=center?r.height*.51:event.clientY-r.top;
      // Undo CSS object-fit / object-position for accurate hit testing in
      // cropped, landscape and full-portrait modes.
      const bounds=(puppet?.canvas||img).getBoundingClientRect();
      const css=getComputedStyle(puppet?.canvas||img);
      const scale=(css.objectFit==='contain'?Math.min:Math.max)(bounds.width/920,bounds.height/1380);
      const pan=parseFloat(css.objectPosition.split(' ')[1])/100;
      const u=(x+r.left-bounds.left-bounds.width/2)/scale+460;
      const v=(y+r.top-bounds.top-(bounds.height-1380*scale)*pan)/scale;
      const target=puppet?.hits||rig;
      const nearGem=Math.hypot(u-target.gem[0],v-target.gem[1])<Math.max(45,18/scale) ||
        (target.prop && Math.hypot(u-target.prop[0],v-target.prop[1])<target.prop[2]*.73);
      const face=Math.hypot((u-target.lips[0])/187,(v-target.lips[1]+126)/214)<1 ||
        (target.ears && v<target.ears+125 && Math.abs(u-460)<240);
      const now=performance.now();
      kind=now-lastTap<780?3:center?0:nearGem?2:face?1:0;
      if(kind===3 && reply && balloon.querySelector('span').textContent===rig.lines[3]) kind=0;
      lastTap=now;
      clearTimeout(timer);
      reply=true;
      balloon.querySelector('span').textContent=rig.lines[kind];
      balloon.classList.add('speaking');
      if(enabled) effect(x,y);
      timer=setTimeout(clearReply,4400);
    }
    // A browser may suppress a synthetic click during the dialog entry
    // transition. Resolve a short, stationary touch on release instead.
    let touch,ignoreClickUntil=0;
    for(const target of [node,balloon]) {
      target.onpointerdown=e=>{
        touch=e.pointerType==='touch' && e.isPrimary ? e : null;
      };
      target.onpointercancel=()=>{touch=null};
      target.onpointerup=e=>{
        if(!touch || touch.pointerId!==e.pointerId) return;
        ignoreClickUntil=performance.now()+650;
        const distance=Math.hypot(touch.clientX-e.clientX,touch.clientY-e.clientY);
        touch=null;
        if(distance<12) react({detail:1,currentTarget:target,clientX:e.clientX,clientY:e.clientY});
      };
      target.onclick=e=>{
        if(!e.detail || performance.now()>ignoreClickUntil || e.pointerType==='mouse') react(e);
      };
    }
    node.onkeydown=e=>{
      if(e.key==='Enter'||e.key===' ') {
        e.preventDefault();
        if(!e.repeat) node.click();
      }
    };
    node.onpointermove=e=>{
      if(e.pointerType==='touch') return;
      const r=node.getBoundingClientRect();
      tx=((e.clientX-r.left)/r.width-.5)*2;
      ty=((e.clientY-r.top)/r.height-.5)*2;
    };
    node.onpointerleave=()=>{tx=ty=0};
    const observer=new IntersectionObserver(entries=>{
      onscreen=entries.at(-1).isIntersecting;
      refresh();
    });
    observer.observe(node);
    if(dialog) new MutationObserver(refresh).observe(parent,{attributes:true,attributeFilter:["class"]});
    views.push({refresh});
    return bind;
  }
  const bindStage=mount(document.getElementById('stageArt'));
  const bindViewer=mount(document.getElementById('viewerArt'));
  document.addEventListener('visibilitychange',sync);
  document.querySelectorAll('dialog').forEach(box=>new MutationObserver(sync).observe(box,{attributes:true,attributeFilter:['open']}));
  reduce.addEventListener('change',()=>{enabled=!reduce.matches;sync()});
  return (node,data,image)=>(node.id==='stageArt'?bindStage:bindViewer)(data,image);
}
