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

const illustrationRigs = {
  "niva": {
    "eyes":[[369,224,24,12,-28],[444,185,31,12,-17]], "mouth":[425,258,25,13,-22], "head":[414,208,103,98],
    "neck":[469,330], "torso":[511,488,144,151], "pelvis":[533,713],
    "arm":[153,401,25,36,188,466,8], "prop":[150,258,92,87,7,-7,5], "gem":[525,279],
    "hair":[[254,396,23,35,-8,5],[592,328,26,45,7,5],[738,412,32,13,10,5]], "fabric":[[218,618,35,77,-8,7],[286,951,53,64,-10,8],[735,1090,42,69,9,8]], "ears":[],
    "pose":"莉薇娅微偏头抬掌托转星盘，另一掌朝外摊开，像在邀请来客连亮一颗星。"
  },
  "flybit": {
    "eyes":[[405,254,29,14,-30],[504,201,29,7,-22]], "mouth":[482,291,29,18,-25], "head":[469,218,109,122],
    "neck":[524,357], "torso":[595,535,139,151], "pelvis":[584,731],
    "arm":[688,312,21,31,852,524,2.5], "prop":[591,218,28,48,5,-5,4], "gem":[605,319],
    "hair":[[342,286,28,29,-8,5],[686,223,26,15,10,5]], "fabric":[[282,405,55,18,-7,6],[189,1137,59,46,-10,7],[845,735,39,24,8,8]], "ears":[],
    "pose":"飞羽歪头眨着一只眼，举手扶住翼形耳机致意，另一手向前摊掌请人签收。"
  },
  "sntp": {
    "eyes":[[418,220,27,13,-24],[507,182,31,13,-21]], "mouth":[489,255,23,7,-21], "head":[467,206,108,96],
    "neck":[520,326], "torso":[545,526,142,149], "pelvis":[555,729],
    "arm":[87,354,23,40,137,507,4.5], "prop":[106,173,52,65,6,-8,3], "gem":[571,275],
    "hair":[[405,536,18,28,-7,6],[670,391,21,42,7,5],[751,443,24,40,9,5]], "fabric":[[155,588,61,76,-8,6],[345,851,33,62,-10,8],[746,975,31,51,9,7]], "ears":[],
    "pose":"青翎侧身轻抬画面左侧的手，让白鸟在指尖振翅，另一臂顺着披风向下舒展。"
  },
  "ikuuu": {
    "eyes":[[429,221,25,14,-17],[513,197,28,13,-16]], "mouth":[486,266,29,17,-16], "head":[472,206,109,112],
    "neck":[503,342], "torso":[510,517,135,149], "pelvis":[499,734],
    "arm":[181,291,40,47,165,454,4.5], "prop":[850,867,65,38,5,6,5], "gem":[558,299],
    "hair":[[372,259,24,35,-7,5],[638,275,20,39,8,6]], "fabric":[[223,455,43,68,-8,6],[602,904,30,65,9,6],[718,1070,26,53,10,7]], "ears":[[343,73,26,33,-6,5],[552,57,24,29,6,5]],
    "pose":"琥珀侧身跟着鼓点，一手朝镜头比耶，另一手搭住打碟机的唱盘。"
  },
  "youtu": {
    "eyes":[[459,277,25,12,-19],[542,250,26,11,-20]], "mouth":[516,315,22,5,-17], "head":[499,243,99,104],
    "neck":[554,365], "torso":[562,559,127,148], "pelvis":[562,804],
    "arm":[711,434,25,34,773,608,4], "prop":[636,443,47,43,5,6,4], "gem":[553,407],
    "hair":[[245,280,38,52,-8,5],[159,450,36,55,-10,6],[388,326,18,22,-7,5]], "fabric":[[304,562,30,48,-7,6],[189,1150,51,57,-10,7],[770,1088,33,67,9,7]], "ears":[[376,53,34,35,-8,5],[551,47,26,38,8,5]],
    "pose":"弥悠屈肘把发条兔抱在胸前，一手轻抚兔子的头，自己的长兔耳随之轻颤。"
  },
  "boostnet": {
    "eyes":[[417,272,27,11,-12],[510,240,25,11,-27]], "mouth":[490,329,36,9,-21], "head":[466,245,105,120],
    "neck":[519,378], "torso":[491,575,172,224], "pelvis":[535,845],
    "arm":[258,226,48,48,87,453,2.4], "prop":[452,167,97,29,6,7,2], "gem":[715,465],
    "hair":[[411,72,75,26,5,-8],[546,204,20,26,6,6],[375,296,19,32,-6,7]], "fabric":[[221,766,65,20,-9,8],[92,980,49,39,-11,7],[716,955,24,49,7,8]], "ears":[],
    "pose":"凌彻向前迈步，画面左手抬到额前压稳护目镜，另一手搭在髋侧。"
  },
  "byg": {
    "eyes":[[446,261,27,12,-18],[522,236,25,11,-22]], "mouth":[506,308,22,8,-19], "head":[466,248,90,96],
    "neck":[493,375], "torso":[455,526,128,150], "pelvis":[416,706],
    "arm":[376,406,29,50,484,523,4], "prop":[105,569,16,89,6,9,3], "gem":[419,344],
    "hair":[[289,348,29,24,-8,6],[568,399,23,38,7,-6],[559,214,23,25,7,-6]], "fabric":[[171,703,38,70,-8,8],[658,691,60,89,9,8],[755,875,67,37,11,7]], "ears":[],
    "pose":"皎月双手把横笛举到唇边，靠脸的一手轻按笛孔，笛尾的蓝穗跟着晃动。"
  },
  "wgetcloud": {
    "eyes":[[420,234,22,10,-16],[498,220,23,10,-12]], "mouth":[470,288,24,6,-11], "head":[456,232,91,106],
    "neck":[468,349], "torso":[470,608,140,237], "pelvis":[505,883],
    "arm":[322,262,62,26,105,590,1.9], "prop":[667,664,164,67,7,8,1.5], "gem":[523,393],
    "hair":[[648,395,44,33,8,6],[738,437,35,22,10,6],[377,191,34,27,-6,7]], "fabric":[[113,564,50,73,-8,7],[219,1134,40,80,-9,8],[782,1132,46,76,9,8]], "ears":[],
    "pose":"维斯珀一手托住摊开的星典，另一手抬起两指扶镜框，将书页朝来客展开。"
  },
  "u1s1": {
    "eyes":[[409,218,25,9,-14],[483,194,24,9,-15]], "mouth":[452,260,29,6,-14], "head":[440,216,85,100],
    "neck":[469,332], "torso":[500,609,162,221], "pelvis":[548,877],
    "arm":[235,760,67,26,139,792,6], "prop":[354,665,55,39,8,10,3], "gem":[522,377],
    "hair":[[368,169,38,34,-7,6],[503,157,34,34,7,-7],[343,235,19,30,-6,6]], "fabric":[[192,418,57,43,-10,7],[827,933,46,57,11,8],[70,891,31,65,-9,7]], "ears":[],
    "pose":"弈星把画面左手摊向观众，掌上浮起透明棱晶，另一手抬高拈指操控上方的碎晶。"
  },
  "yuzhou": {
    "eyes":[[402,253,25,13,-15],[477,237,24,11,-7]], "mouth":[460,296,27,10,-13], "head":[435,240,101,112],
    "neck":[442,366], "torso":[483,576,142,184], "pelvis":[487,816],
    "arm":[766,384,30,46,698,675,2.3], "prop":[787,234,54,48,7,10,2.5], "gem":[521,345],
    "hair":[[350,271,26,42,-7,6],[542,245,29,37,8,6],[401,151,33,27,-5,-7]], "fabric":[[195,562,48,27,-8,7],[88,923,40,64,-10,8],[823,1239,45,54,10,8]], "ears":[],
    "pose":"遥光一手叉腰，另一手屈肘翻掌托起粉色环行星，胸口随昂头的姿势打开。"
  },
  "chuixue": {
    "eyes":[[428,192,23,10,14],[507,214,21,10,20]], "mouth":[465,253,21,7,12], "head":[446,196,98,108],
    "neck":[451,322], "torso":[483,491,122,145], "pelvis":[495,678],
    "arm":[216,730,73,66,311,619,6], "prop":[180,1005,85,128,8,6,4], "gem":[527,419],
    "hair":[[151,408,29,46,-8,7],[101,552,25,44,-9,7],[526,321,15,28,6,5]], "fabric":[[302,563,62,40,-6,7],[544,927,61,89,7,9],[320,1150,57,101,-10,8]], "ears":[[364,107,12,8,-6,-5],[570,120,14,6,6,-5]],
    "pose":"雪凛侧身低提冰晶灯，另一手拢住肩头披风，手腕带着冰灯轻轻一晃。"
  },
  "liangxin": {
    "eyes":[[399,229,23,11,-25],[485,199,24,11,-16]], "mouth":[466,272,24,12,-21], "head":[450,191,106,126],
    "neck":[473,341], "torso":[514,530,123,164], "pelvis":[507,751],
    "arm":[250,587,79,62,347,502,6], "prop":[239,522,58,70,7,8,4], "gem":[522,382],
    "hair":[[255,301,36,39,-7,7],[664,286,15,24,8,6],[550,311,15,33,6,6]], "fabric":[[174,727,39,91,-7,10],[483,1094,107,90,8,9],[724,713,43,59,7,8]], "ears":[],
    "pose":"暖晴一手把金色药瓶托向来客，另一手将向日葵纹书册抱在身侧。"
  },
  "tag": {
    "eyes":[[411,226,21,8,-17],[476,206,21,8,-15]], "mouth":[462,271,26,6,-16], "head":[446,210,96,108],
    "neck":[477,348], "torso":[491,557,139,180], "pelvis":[486,979],
    "arm":[193,799,77,94,164,659,6], "prop":[747,760,111,112,8,6,3], "gem":[529,281],
    "hair":[[290,351,29,18,-7,6],[536,236,9,19,7,5]], "fabric":[[244,507,89,67,-7,6],[605,579,49,72,9,7],[762,1134,64,79,10,7]], "ears":[],
    "pose":"罗盘一手抬高卷起的航图边，另一手向前拉开摊平的一角，低眼邀人选航向。"
  },
  "flowercloud": {
    "eyes":[[421,233,23,11,-19],[500,211,22,10,-16]], "mouth":[475,273,21,6,-17], "head":[447,190,105,118],
    "neck":[493,347], "torso":[519,502,105,128], "pelvis":[546,751],
    "arm":[631,525,86,38,513,596,6], "prop":[677,421,70,48,6,8,4], "gem":[543,275],
    "hair":[[280,382,32,10,-9,6],[187,411,15,18,-10,7],[555,305,12,26,7,6]], "fabric":[[367,742,87,61,-9,8],[599,943,80,95,7,10],[758,788,44,70,9,8]], "ears":[],
    "pose":"芙蕾侧过肩，用一手从下托住发光花朵，另一手护住花瓣，将花轻轻举近。"
  },
  "nexitally": {
    "eyes":[[439,235,24,11,-22],[521,208,23,10,-16]], "mouth":[499,274,25,12,-20], "head":[450,181,111,137],
    "neck":[504,342], "torso":[554,509,145,152], "pelvis":[544,761],
    "arm":[202,464,55,100,247,560,6], "prop":[198,352,49,111,7,8,4], "gem":[361,192],
    "hair":[[315,320,43,22,-8,7],[576,310,25,30,8,7],[101,628,26,7,-8,7]], "fabric":[[306,614,42,64,-7,9],[608,427,50,29,8,7],[674,986,90,67,7,10]], "ears":[],
    "pose":"蜜露一手叉腰，一手屈肘举起草莓奶昔，笑着把杯口往来客面前倾一点。"
  }
};

/*
 * Animate the original composition on one continuous triangle mesh. Neighboring
 * triangles share vertices, including across the collar, so they cannot reveal
 * a seam. Each movement has a compact influence field in illustration pixels.
 * A coarse field covers the body; finer subdivisions follow the eyes and lips.
 */
function illustrationMesh(rig,featured) {
  const W=920,H=1380;
  const smooth=t=>{ t=Math.max(0,Math.min(1,t));return t*t*(3-2*t); };
  const radians=Math.PI/180;
  const axes=(length,dimension)=>{
    const stops=new Set([0,length]);
    for(let p=14;p<length;p+=14) stops.add(p);
    for(const box of [...rig.eyes,rig.mouth].filter(Boolean)){
      const [x,y,w,h,angle]=box;
      const a=angle*radians;
      const extent=(dimension===0 ? w*Math.abs(Math.cos(a))+h*Math.abs(Math.sin(a)) :
        w*Math.abs(Math.sin(a))+h*Math.abs(Math.cos(a)))*1.8+12;
      const center=dimension===0?x:y;
      for(let p=Math.max(3,Math.floor((center-extent)/3)*3);p<Math.min(length,center+extent);p+=3) stops.add(p);
    }
    const sorted=[...stops].sort((a,b)=>a-b);
    return sorted.filter((p,i)=>i===0 || p===length || (p-sorted[i-1]>=2 && length-p>=2));
  };
  const xs=axes(W,0),ys=axes(H,1),count=xs.length*ys.length;
  const neutral=new Float32Array(count*2),uv=new Float32Array(count*2);
  const indices=new Uint16Array((xs.length-1)*(ys.length-1)*6);
  let triangle=0;
  for(let j=0;j<ys.length;j++) for(let i=0;i<xs.length;i++){
    const n=j*xs.length+i,x=xs[i],y=ys[j];
    neutral[2*n]=(x-460)/460; neutral[2*n+1]=(690-y)/460;
    uv[2*n]=x/W; uv[2*n+1]=y/H;
    if(i+1<xs.length && j+1<ys.length){
      const s=n+xs.length;
      indices.set([n,n+1,s,s,n+1,s+1],triangle);
      triangle+=6;
    }
  }

  const fields=[];
  // Store only vertices each channel actually moves. Featured cages can
  // overscan an outward-moving border. An inward border stays pinned.
  function field(strength,vector,overscan=false) {
    const vertices=[],offsets=[],reverse=[];
    const from=overscan?0:1;
    for(let j=from;j<ys.length-from;j++) for(let i=from;i<xs.length-from;i++){
      const x=xs[i],y=ys[j],delta=vector(x,y);
      if(!delta) continue;
      const [dx,dy]=delta;
      if(Math.abs(dx)+Math.abs(dy)<.008) continue;
      const edge=smooth(Math.min(x,W-x,y,H-y)/48);
      if(overscan){
        const left=smooth(x/122),right=smooth((W-x)/122);
        const top=smooth(y/115),bottom=smooth((H-y)/115);
        offsets.push(dx*(dx>0?left:right)/460,-dy*(dy>0?top:bottom)/460);
        reverse.push(dx*(dx>0?right:left)/460,-dy*(dy>0?bottom:top)/460);
      }else{
        if((Math.abs(dx)+Math.abs(dy))*edge<.008) continue;
        offsets.push(dx*edge/460,-dy*edge/460);
      }
      vertices.push(2*(j*xs.length+i));
    }
    if(vertices.length) fields.push({strength,vertices:Uint32Array.from(vertices),
      offsets:Float32Array.from(offsets),reverse:overscan?Float32Array.from(reverse):null});
  }
  const get=name=>v=>v[name]??0;
  const support=(box,x,y,inner=.25)=>{
    const distance=Math.hypot((x-box[0])/box[2],(y-box[1])/box[3]);
    return 1-smooth((distance-inner)/(1-inner));
  };
  const expand=([x,y,w,h],factor)=>[x,y,w*factor,h*factor];
  const move=(strength,box,dx,dy,inner)=>field(strength,(x,y)=>{
    const weight=support(box,x,y,inner);
    return weight?[dx*weight,dy*weight]:null;
  });
  const rotate=(strength,box,pivot,angle,inner)=>field(strength,(x,y)=>{
    const weight=support(box,x,y,inner);
    const r=angle*radians,u=x-pivot[0],v=y-pivot[1];
    return weight?[(-v*r)*weight,(u*r)*weight]:null;
  });

  const [nx,ny]=rig.neck;
  const [hx,hy,hw,hh]=rig.head;
  const [bx,by,bw,bh]=rig.torso;
  // The shoulder follows the torso; head movement blends to zero at the collar.
  const bodyReach=[bx,by-bh*.49,bw*1.85,Math.max(bh*1.86,(by-ny)*1.8)];
  rotate(get('ParamBodyAngleZ'),bodyReach,rig.pelvis,2.9,.49);
  move(get('ParamPose'),bodyReach,(hx-bx)*.055,-8,.45);
  const breathReach=expand(rig.torso,1.4);
  field(get('ParamBreath'),(x,y)=>{
    const w=support(breathReach,x,y,.4);
    return w?[(x-bx)*.016*w,-4*w]:null;
  });
  // Keep the bangs and jaw together without shifting the whole background.
  const headReach=[hx,hy-18,hw*1.65,Math.max(hh*1.75,(ny-hy+18)*1.15)];
  const headWeight=(x,y)=>support(headReach,x,y,.53)*(1-smooth((y-ny+16)/64));
  field(get('ParamAngleZ'),(x,y)=>{
    const w=headWeight(x,y)*.066;
    return w?[-(y-ny)*w,(x-nx)*w]:null;
  });
  field(get('ParamAngleX'),(x,y)=>{
    const w=headWeight(x,y);
    return w?[9*w,(x-hx)*w*.022]:null;
  });
  field(get('ParamAngleY'),(x,y)=>{
    const w=headWeight(x,y);
    return w?[(x-hx)*w*.025,8*w]:null;
  });

  if(rig.arm){
    const [x,y,w,h,px,py,degrees]=rig.arm;
    const arm=v=>.64*(v.ParamPose??0)+.58*(v.ParamProp??0);
    // Overlapping weights carry the bend into the sleeve, rather than sliding
    // the visible hand over the original arm like a separate sticker.
    const dx=x-px,dy=y-py;
    const maxAngle=Math.sign(degrees)*Math.min(Math.abs(degrees),24/Math.max(1,Math.hypot(dx,dy))/radians);
    const reach=[x,y,Math.max(85,w*2.1),Math.max(79,h*2.1)];
    rotate(arm,reach,[px,py],maxAngle,.48);
    rotate(arm,[(x+px)/2,(y+py)/2,w+Math.abs(dx)*.85,h+Math.abs(dy)*.85],
      [px,py],maxAngle*.26,.32);
  }
  if(rig.prop){
    const [x,y,w,h,dx,dy,degrees]=rig.prop;
    const prop=v=>.70*(v.ParamProp??0)+.22*(v.ParamPose??0)+.09*(v.ParamHover??0);
    const reach=[x,y,Math.max(54,w*1.7),Math.max(54,h*1.7)];
    move(prop,reach,dx,dy,.48);
    rotate(prop,reach,[x,y],degrees,.5);
  }
  for(const [list,channels] of [[rig.hair,['ParamHairTip','ParamHairBack','ParamHairFront']],
    [rig.fabric,['ParamCloth','ParamRibbon']], [rig.ears,['ParamEar']]]){
    list.forEach(([x,y,w,h,dx,dy],i)=>
      move(get(channels[i%channels.length]),[x,y,Math.max(w*1.65,30),Math.max(h*1.65,30)],dx,dy,.28));
  }

  // Local facial transforms happen in each feature's original tilted coordinates.
  function faceField(box,strength,vector,ex=1.9,ey=2.35) {
    const [cx,cy,w,h,a]=box,c=Math.cos(a*radians),s=Math.sin(a*radians);
    field(strength,(x,y)=>{
      const dx=x-cx,dy=y-cy,u=c*dx+s*dy,v=c*dy-s*dx;
      const q=Math.hypot(u/(w*ex),v/Math.max(h*ey,18));
      const weight=1-smooth((q-.32)/.68);
      if(!weight) return null;
      const [du,dv]=vector(u,v,w,h);
      return [(c*du-s*dv)*weight,(s*du+c*dv)*weight];
    });
  }
  rig.eyes.forEach((eye,i)=>{
    if(!eye) return;
    const name=i===0?'ParamEyeLOpen':'ParamEyeROpen';
    faceField(eye,v=>smooth((1-(v[name]??1))/.84),(_u,v,_w,h)=>[0,-v*.72+h*.13]);
    faceField(eye,get('ParamEyeBallX'),()=>[2.4,0],1,1.3);
    faceField(eye,get('ParamEyeBallY'),()=>[0,1.5],1,1.3);
    const [x,y,w,h,a]=eye;
    faceField([x,y-h*1.55-6,w,h,a],get('ParamBrow'),()=>[0,-2.8],1.35,1.8);
  });
  faceField(rig.mouth,get('ParamMouthOpenY'),(u,v,w,h)=>[u*.1,v*.47+h*.13]);
  faceField(rig.mouth,get('ParamSmile'),(u,_v,w)=>[u*.13,1.3-5.6*(u/w)**2],1.5,2.1);

  if(featured) gestureCages(featured,field);

  const positions=new Float32Array(neutral.length);
  function draw(values) {
    positions.set(neutral);
    for(const {strength,vertices,offsets,reverse} of fields){
      const factor=Math.max(-1.25,Math.min(1.25,strength(values)));
      if(!factor) continue;
      const vectors=factor<0 && reverse ? reverse : offsets;
      for(let i=0;i<vertices.length;i++){
        const n=vertices[i];
        positions[n]+=vectors[2*i]*factor;
        positions[n+1]+=vectors[2*i+1]*factor;
      }
    }
  }
  return {draw,positions,uv,indices};
}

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
  const {FileReferences:files,Interactions:legacyHits}=await get(id+'.model3.json');
  const rig=illustrationRigs[id];
  const performance=rig && typeof featurePerformance==='function' ? featurePerformance(id) : null;
  async function texture(path,sprite=new Image()) {
    if(!sprite.src) sprite.src=new URL(path,base).href;
    await sprite.decode();
    return sprite;
  }
  const enhanced=performance ? get('gesture.json').then(async data=>({
    data,sprites:await Promise.all(data.artwork.map(path=>texture(path)))
  })).catch(error=>{
    if(!signal.aborted) console.warn('专属互动资源未加载',error.message);
    return null;
  }) : null;
  const [binary,motions,art,feature]=await Promise.all([
    rig?null:get(files.Moc,true),
    Promise.all(['Tap','Pat','Magic','Encore'].map(group=>get(files.Motions[group][0].File))),
    rig?Promise.all([texture('../../art/'+id+'.webp',image||undefined)]):Promise.all(files.Textures.map(path=>texture(path))),
    enhanced
  ]);
  if(signal.aborted) return;
  const hits=feature?.data.hits||rig||legacyHits;
  const originalProp=feature?.data.hits.prop.slice(0,2);
  const model=rig?null:Mochi.loadMoc(binary);
  const actor=model?new Mochi.ModelInstance(model,{kernels:'js'}):null;
  const meshes=model?.meshes;
  const illustration=rig?illustrationMesh(rig,feature?.data):null;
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
    uniform sampler2D repairTex;
    uniform float repairMix;
    uniform float opacity;
    uniform vec2 jewelAt;
    uniform float glint;
    varying vec2 coord;
    void main(){
      vec4 color=texture2D(tex,coord);
      if(repairMix>.001){
        vec2 local=(coord*vec2(920.0,1380.0)-vec2(0.0,124.0))/vec2(290.0,252.0);
        if(all(greaterThanEqual(local,vec2(0.0))) && all(lessThanEqual(local,vec2(1.0)))){
          vec4 sky=texture2D(repairTex,local)*repairMix;
          color=sky+color*(1.0-sky.a);
        }
      }
      if(glint>.001){
        vec2 d=(coord-jewelAt)*vec2(920.0,1380.0);
        color.rgb=mix(color.rgb,vec3(1.0,.93,.78)*color.a,glint*exp(-dot(d,d)/72.0));
      }
      gl_FragColor=color*opacity;
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const pos=gl.getAttribLocation(program,'pos'),uv=gl.getAttribLocation(program,'uv');
  const opacity=gl.getUniformLocation(program,'opacity');
  const glint=gl.getUniformLocation(program,'glint');
  const repairMix=gl.getUniformLocation(program,'repairMix');
  if(rig) gl.uniform2f(gl.getUniformLocation(program,'jewelAt'),rig.gem[0]/920,rig.gem[1]/1380);
  gl.enableVertexAttribArray(pos);
  gl.enableVertexAttribArray(uv);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  const upload=source=>{
    const tex=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
    return tex;
  };
  const textures=art.map(upload),extra=feature?.sprites.map(upload)??[];
  const perform=feature && gesturePass(gl,{pos,uv,opacity,glint},performance,extra[0],upload);
  if(extra[1]){
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D,extra[1]);
    gl.uniform1i(gl.getUniformLocation(program,'repairTex'),1);
    gl.activeTexture(gl.TEXTURE0);
  }
  function buffer(data,type=gl.ARRAY_BUFFER,hint=gl.STATIC_DRAW) {
    const b=gl.createBuffer();
    gl.bindBuffer(type,b);
    gl.bufferData(type,data,hint);
    return b;
  }
  const batches=meshes?.ids.map((_,i)=>({
    uv:buffer(meshes.uvs[i]),position:buffer(actor.drawableVertices[i],gl.ARRAY_BUFFER,gl.DYNAMIC_DRAW),
    index:buffer(meshes.triangles[i],gl.ELEMENT_ARRAY_BUFFER),
    version:actor.drawableVertexVersion[i],i
  })).sort((a,b)=>actor.drawableRenderOrder[a.i]-actor.drawableRenderOrder[b.i]);
  const originalBatch=illustration && {
    uv:buffer(illustration.uv),position:buffer(illustration.positions,gl.ARRAY_BUFFER,gl.DYNAMIC_DRAW),
    index:buffer(illustration.indices,gl.ELEMENT_ARRAY_BUFFER)
  };
  function paint(active,frame){
    gl.clear(gl.COLOR_BUFFER_BIT);
    if(originalBatch){
      illustration.draw(values);
      gl.bindTexture(gl.TEXTURE_2D,textures[0]);
      gl.bindBuffer(gl.ARRAY_BUFFER,originalBatch.uv);
      gl.vertexAttribPointer(uv,2,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,originalBatch.position);
      gl.bufferSubData(gl.ARRAY_BUFFER,0,illustration.positions);
      gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,originalBatch.index);
      gl.uniform1f(opacity,1);
      if(extra[1]) gl.uniform1f(repairMix,gestureSeparation(frame));
      gl.uniform1f(glint,active ? .36*Math.max(0,values.ParamGleam??0) : 0);
      gl.drawElements(gl.TRIANGLES,illustration.indices.length,gl.UNSIGNED_SHORT,0);
      if(extra[1]) gl.uniform1f(repairMix,0);
      return;
    }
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
  const relic=meshes?.ids.indexOf('Relic0')??-1;
  const fan=meshes?.ids.indexOf('Fan')??-1;
  // Critically damped follow-through for gaze, eyelids and the neck.
  const lean=joint(54,13),incline=joint(88,15),nod=joint(105,16),ear=joint(175,7);
  const thread=joint(61,5.2),hem=joint(28,5.8),secondEar=joint(136,8);
  const hasFan=model?.parameters.ids.includes('ParamFan');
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
    if(actor){
      model.parameters.ids.forEach((name,i)=>actor.setParameter(i,values[name]??0));
      actor.evaluate();
    }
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
    const frame=feature && performance.read(values,age,kind,dt,clock);
    if(frame && id==='niva'){
      hits.prop[0]=originalProp[0]+frame.objectX;
      hits.prop[1]=originalProp[1]+frame.objectY;
    }
    paint(active,frame);
    if(perform) perform(frame);
  }
  return {canvas,draw,dispose,hits,featured:!!feature};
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
      if(illustrationRigs[c.id]) node.setAttribute('aria-description',illustrationRigs[c.id].pose);
      else node.removeAttribute('aria-description');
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
      const target=puppet?.hits||illustrationRigs[c.id]||rig;
      const inside=box=>box && (box[3] ? Math.hypot((u-box[0])/box[2],(v-box[1])/box[3])<1 :
        Math.hypot(u-box[0],v-box[1])<box[2]*.73);
      const near=point=>point && Math.hypot(u-point[0],v-point[1])<
        (target.head?Math.max(29,12/scale):Math.max(45,18/scale));
      const nearGem=near(target.gem) || near(target.extraGem) || inside(target.prop) || inside(target.extraProp);
      const face=target.head ?
        Math.hypot((u-target.head[0])/target.head[2],(v-target.head[1])/target.head[3])<1 :
        Math.hypot((u-target.lips[0])/187,(v-target.lips[1]+126)/214)<1 ||
        (target.ears && v<target.ears+125 && Math.abs(u-460)<240);
      const now=performance.now();
      kind=now-lastTap<780?3:center?0:nearGem?2:face?1:0;
      if(kind===3 && reply && balloon.querySelector('span').textContent===rig.lines[3]) kind=0;
      lastTap=now;
      clearTimeout(timer);
      reply=true;
      balloon.querySelector('span').textContent=rig.lines[kind];
      balloon.classList.add('speaking');
      if(enabled && !puppet?.featured) effect(x,y);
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
