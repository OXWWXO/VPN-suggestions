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
    "lines":["烟火快开场了，来，站我这边。","耳朵会动？那是风呀。","这对流苏是我在庙会上赢的。","再闹，我可要用扇子挡住你啦。"]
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

function portraitPuppet(image, rig, accent) {
  const canvas = document.createElement('canvas');
  canvas.width=920;
  canvas.height=1380;
  canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d');
  if (!ctx) return null;
  const {neck:[nx,ny],lock:[ax,ay,bx,by],gem,eyes,lips,skin,ink}=rig;
  const rad=Math.PI/180;
  const clamp=v=>Math.max(0,Math.min(1,v));
  function stroke(path,width,color) {
    ctx.lineWidth=width;
    ctx.strokeStyle=color;
    ctx.stroke(path);
  }
  function gradient(y0,y1,a,b,c) {
    const g=ctx.createLinearGradient(0,y0,0,y1);
    g.addColorStop(0,a);
    g.addColorStop(.54,b);
    g.addColorStop(1,c);
    return g;
  }
  function eye(part,side,blink,gazeX,gazeY) {
    if (!part) return; // Flybit is already winking.
    const [x,y,w,h,roll]=part;
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(roll*rad);
    ctx.scale(side,1);
    const r=w*.5;
    // The iris stays under the painted lashes. Only move the interior.
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0,0,w*.31,h*.34,0,0,Math.PI*2);
    ctx.clip();
    ctx.translate(side*gazeX*2.6,gazeY*1.35);
    ctx.scale(side,1);
    ctx.rotate(-roll*rad);
    ctx.drawImage(image,x-w,y-w,2*w,2*w,-w,-w,2*w,2*w);
    ctx.restore();
    if (blink>.015) {
      // Upper lid rolls down to meet the lower lash. Use a custom palette
      // per face so a blink doesn't turn into a bright patch in shadow.
      const lid=-h*.58+blink*(h*.96);
      const wing=-h*.24+blink*h*.30;
      const cover=new Path2D();
      cover.moveTo(-r-2,0);
      cover.quadraticCurveTo(-r*.35,-h*1.35-5,r+7,-h*.72-3);
      cover.lineTo(r+5,wing+2);
      cover.quadraticCurveTo(0,lid*2+2,-r-2,0);
      ctx.globalAlpha=clamp(blink*4);
      ctx.fillStyle=gradient(-h-5,h*.68,skin+'40',skin,skin);
      ctx.fill(cover);
      // At full closure cover the last sliver of the original sclera.
      if (blink>.62) {
        ctx.globalAlpha=clamp((blink-.62)/.29);
        ctx.fillStyle=gradient(-h,h*.8,skin+'42',skin,skin+'22');
        ctx.beginPath();
        ctx.ellipse(0,0,r+1,h*.78,0,0,Math.PI*2);
        ctx.fill();
      }
      ctx.globalAlpha=clamp(blink*5);
      const lash=new Path2D();
      lash.moveTo(-r,0);
      lash.quadraticCurveTo(0,lid*2,r+6,wing-3);
      lash.quadraticCurveTo(r*.57,wing+4,r*.48,lid+2);
      lash.quadraticCurveTo(-r*.3,lid+3,-r,0);
      ctx.fillStyle=ink;
      ctx.fill(lash);
      stroke(lash,1.2,ink);
      for (let i=0;i<3;i++) {
        const flick=new Path2D();
        const start=r-3-i*4;
        flick.moveTo(start,wing+i*1.5);
        flick.lineTo(start+6-i,wing+i*1.5+(blink>.7?4:-5));
        stroke(flick,1.4,ink);
      }
    }
    ctx.restore();
  }
  function speak(open,round,blend) {
    const [x,y,w,h,angle]=lips;
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle*rad);
    const r=w*.5;
    if(h>=15) {
      // Keep the smile, teeth and tongue from the drawing, closing the jaw
      // between syllables around the two fixed corners.
      const gap=h*(1-blend*(.88-open*.88));
      ctx.save();
      ctx.scale(r*1.44,h*1.02);
      const fill=ctx.createRadialGradient(0,0,.65,0,0,1);
      fill.addColorStop(0,skin);
      fill.addColorStop(1,skin+'00');
      ctx.fillStyle=fill;
      ctx.fillRect(-1,-1,2,2);
      ctx.restore();
      ctx.scale(1-.14*round*blend,gap/h);
      ctx.beginPath();
      ctx.ellipse(0,0,r+3,h*.66,0,0,2*Math.PI);
      ctx.clip();
      ctx.rotate(-angle*rad);
      ctx.drawImage(image,x-w,y-w,2*w,2*w,-w,-w,2*w,2*w);
    } else {
      if(open<.06) {ctx.restore();return;}
      ctx.scale(1-.23*round,1);
      const gap=open*Math.min(w*.28,14);
      const mouth=new Path2D();
      mouth.moveTo(-r*.85,0);
      mouth.quadraticCurveTo(0,-gap*.49,r*.85,0);
      mouth.quadraticCurveTo(1,gap*1.55,-r*.85,0);
      ctx.fillStyle=gradient(-gap*.33,gap*.74,ink,'#933843','#ff9797');
      ctx.fill(mouth);
      stroke(mouth,.9,ink);
      if(open>.34) {
        ctx.clip(mouth);
        ctx.fillStyle='#ffefe5';
        ctx.globalAlpha=clamp((open-.34)*2);
        ctx.beginPath();
        ctx.ellipse(0,-gap*.21,r*.63,gap*.2,0,0,2*Math.PI);
        ctx.fill();
      }
    }
    ctx.restore();
  }
  function glint(x,y,size) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(size,size);
    const glow=ctx.createRadialGradient(0,0,0,0,0,1);
    glow.addColorStop(0,'#fff');
    glow.addColorStop(.29,accent+'b0');
    glow.addColorStop(1,accent+'00');
    ctx.fillStyle=glow;
    ctx.fillRect(-1,-1,2,2);
    ctx.fillStyle='#fff9da';
    ctx.fill(new Path2D('M0 -1Q.04 -.05 .72 0Q.04 .04 0 1Q-.04 .04 -.72 0Q-.04 -.05 0 -1'));
    ctx.restore();
  }
  // Ease pointer and camera movement, including mid-reaction changes.
  function spring(stiffness,damping) {
    let pos=0,v=0;
    return (target,dt)=>{
      v+=(target-pos)*stiffness*dt;
      v*=Math.exp(-damping*dt);
      pos+=v*dt;
      return pos;
    };
  }
  // Animate the entire painting as one surface. Never paste a second
  // head over a stationary portrait. The expression uses the same coordinates.
  const look=spring(215,22),raise=spring(215,22);
  const approach=spring(110,18),sway=spring(85,17);
  const tempo=1.28+(nx%17)*.029;
  let last=0,blinkAt=1.2+ny%10/8,clock=0;
  function draw(time,age,kind,tx,ty,viseme) {
    const dt=Math.min(.05,(time-last)/1000);
    last=time;
    clock+=dt;
    const t=clock;
    const breath=Math.sin(tempo*t);
    const beat=age<1.35 ? Math.sin(Math.PI*age/1.35)**2 : 0;
    const gx=look(tx,dt),gy=raise(ty,dt);
    const lean=approach(beat*[.021,.027,.017,.013][kind],dt);
    const dx=sway(.27*gx+.14*Math.sin(t*.84)+beat*(kind===2 ? .37 : -.28),dt);
    const dy=breath*.27+gy*.18+lean*(kind===1?23:-13);
    canvas.style.transform='translate('+dx+'%,'+dy+'%) scale('+(1.014+lean+.003*breath)+')';
    if(t>blinkAt+.32) blinkAt=t+2.5+Math.random()*3.2;
    const close=u=>clamp(Math.min(u*10,(.28-u)*7));
    const blink=Math.max(close(t-blinkAt),close(age),kind===1?close(age-.12):0);
    ctx.drawImage(image,0,0);
    ctx.save();
    eyes.forEach((p,i)=>eye(p,i?1:-1,blink,gx,gy));
    if(viseme) speak(viseme.open,viseme.round,viseme.blend);
    ctx.globalCompositeOperation='lighter';
    const shine=Math.pow(.5+.5*Math.cos(2.7*t),5);
    ctx.globalAlpha=.72;
    glint(...gem,6+shine*16+(kind===2?beat*36:0));
    if(beat>0) {
      // Reflected light travels down the original hair or fabric on touch.
      ctx.globalAlpha=beat*.52;
      const u=age/1.35;
      glint(ax+(bx-ax)*u,ay+(by-ay)*u,24);
    }
    ctx.restore();
  }
  return {canvas,draw};
}

// Only the frontmost, on-screen portrait runs. Releasing a hidden puppet
// also drops its canvas textures while browsing the gallery.
function attachCompanions() {
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let enabled=!reduce.matches;
  // One player across the stage and gallery. The clock belongs to the media,
  // so waiting for the network or interrupting a line also stops the lips.
  const player=new Audio();
  player.preload='none';
  let voiced=true,session=null;
  try {voiced=localStorage.getItem('guide-voice')!=='off'} catch {}
  const soundButtons=document.querySelectorAll('.voiceSwitch');
  function updateSound() {
    for(const b of soundButtons) {
      b.setAttribute('aria-pressed',String(voiced));
      b.title=voiced?'关闭角色语音':'开启角色语音';
      b.setAttribute('aria-label',b.title);
    }
  }
  function remaining() {
    return Number.isFinite(player.duration) ? Math.max(0,player.duration-player.currentTime) : 5;
  }
  function silence() {
    if(!session) return;
    session.node.parentElement.classList.remove('voicing');
    session=null;
    player.onplaying=player.onerror=player.onended=player.onwaiting=null;
    player.pause();
  }
  function playLine(node,key,expire) {
    silence();
    if(!voiced) return;
    const take={node,track:typeof speechCues==='undefined'?'':speechCues[key],playing:false};
    session=take;
    const fail=()=>{
      if(session!==take) return;
      silence();
      node.parentElement.querySelector('.voiceSwitch').title='音频未能播放，点角色重试';
      expire(4400);
    };
    player.onerror=fail;
    player.onwaiting=()=>{
      take.playing=false;
      node.parentElement.classList.remove('voicing');
    };
    player.onplaying=()=>{
      take.playing=true;
      node.parentElement.classList.add('voicing');
      expire(Math.max(4200,1000*remaining()+1400));
    };
    player.onended=()=>{
      silence();
      expire(1450);
    };
    player.src='voices/'+key+'.mp3';
    player.play().catch(fail);
  }
  function mouthAt(node) {
    if(!session?.playing || session.node!==node || !session.track || player.paused) return null;
    const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
    const phase=player.currentTime*25;
    const frame=Math.floor(phase), t=phase-frame;
    const a=alphabet.indexOf(session.track[frame]||'A');
    const b=alphabet.indexOf(session.track[frame+1]||'A');
    return {
      blend:Math.min(1,player.currentTime*10,remaining()*7),
      open:((a&15)*(1-t)+(b&15)*t)/15,
      round:((a>>4)*(1-t)+(b>>4)*t)/3
    };
  }
  for(const b of soundButtons) b.onclick=()=>{
    voiced=!voiced;
    try {localStorage.setItem('guide-voice',voiced?'on':'off')} catch {}
    if(!voiced) silence();
    updateSound();
  };
  updateSound();
  const views=[];
  function sync() {
    for(const view of views) view.refresh();
  }
  function mount(node) {
    const parent=node.parentElement;
    const dialog=node.closest('dialog');
    const toggle=parent.querySelector('.motionSwitch');
    const balloon=parent.querySelector('.talk');
    let c,rig,img,puppet,request,current=0,onscreen=false,timer;
    let tx=0,ty=0,lastTap=-Infinity,kind=0,reply=false,fx;
    function stop() {
      cancelAnimationFrame(request);
      if(puppet) puppet.canvas.remove();
      puppet=null;
      current=0;
      request=0;
    }
    function animate(now) {
      request=requestAnimationFrame(animate);
      if(now-current<1000/36) return;
      current=now;
      puppet.draw(now,(now-lastTap)/1000,kind,tx,ty,mouthAt(node));
    }
    function refresh() {
      toggle.setAttribute('aria-pressed',String(enabled));
      toggle.title=enabled?'暂停动态立绘':'开启动态立绘';
      toggle.setAttribute('aria-label',toggle.title);
      toggle.querySelector('span').textContent=enabled?'动态':'静止';
      const active=onscreen && !document.hidden &&
        (dialog ? dialog.open : !document.querySelector('dialog[open]'));
      if(!enabled || !active) {
        stop();
        if(!active) clearReply();
        return;
      }
      if(!request && rig && img.naturalWidth===920) {
        puppet=portraitPuppet(img,rig,c.color);
        if(!puppet) return;
        node.append(puppet.canvas);
        animate(performance.now());
      }
    }
    function clearReply() {
      if(session?.node===node) silence();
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
      node.setAttribute('aria-label','与'+c.name+'互动');
      image.addEventListener('load',refresh,{once:true});
      refresh();
    }
    toggle.onclick=()=>{enabled=!enabled; sync()};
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
      if(!rig || !img) return;
      const r=node.getBoundingClientRect();
      const center=!event.detail || event.currentTarget===balloon;
      const x=center?r.width*.5:event.clientX-r.left;
      const y=center?r.height*.48:event.clientY-r.top;
      // Undo CSS object-fit / object-position for accurate hit testing in
      // cropped, landscape and full-portrait modes.
      const bounds=puppet?.canvas.getBoundingClientRect()||r;
      const css=getComputedStyle(img);
      const scale=(css.objectFit==='contain'?Math.min:Math.max)(bounds.width/920,bounds.height/1380);
      const pan=parseFloat(css.objectPosition.split(' ')[1])/100;
      const u=(x+r.left-bounds.left-bounds.width/2)/scale+460;
      const v=(y+r.top-bounds.top-(bounds.height-1380*scale)*pan)/scale;
      const nearGem=Math.hypot(u-rig.gem[0],v-rig.gem[1])<Math.max(50,23/scale);
      const face=Math.hypot((u-rig.lips[0])/156,(v-rig.lips[1]+86)/174)<1;
      const now=performance.now();
      kind=now-lastTap<780?3:center?0:nearGem?2:face?1:0;
      if(reply && balloon.querySelector('span').textContent===rig.lines[kind]) {
        kind=kind===3?1:3;
      }
      lastTap=now;
      clearTimeout(timer);
      reply=true;
      balloon.querySelector('span').textContent=rig.lines[kind];
      balloon.classList.add('speaking');
      if(enabled) effect(x,y);
      const expire=ms=>{
        clearTimeout(timer);
        timer=setTimeout(clearReply,ms);
      };
      expire(voiced?8500:4400);
      playLine(node,c.id+'-'+kind,expire);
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
