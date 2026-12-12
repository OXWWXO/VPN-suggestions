// Original vector artwork for the README. Run with Node 20+, sharp 0.35,
// Noto Serif SC and Noto Sans SC installed: node scripts/atlas.cjs
// The committed WebP prints need no fonts, JavaScript or network at read time.
const sharp = require('sharp')
const { join } = require('node:path')
const ink = '#102f40', paper = '#fff2cf', red = '#dd4528', gold = '#f5ad46'
let seed
function rnd() {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
  return seed / 4294967296
}
const series = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('')
const group = (x,y,s,body,angle=0) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">${body}</g>`
const path = (d,fill,attr='') => `<path d="${d}" fill="${fill}" ${attr}/>`
const line = (d,c=ink,w=1,attr='') => path(d,'none',`stroke="${c}" stroke-width="${w}" ${attr}`)
const box = (x,y,w,h,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
const dot = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const serif='Noto Serif SC', sans='Noto Sans SC', latin='Arial'
const text = (x,y,t,size,c=ink,font=sans,weight=800,spacing=0) =>
  `<text x="${x}" y="${y}" fill="${c}" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="${spacing}">${t}</text>`
const gradient = (id,...colors) => `<linearGradient id="${id}" x2="0" y2="1">${colors.map((c,i) =>
  `<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
const sun = (x,y,r) => dot(x,y,r,'url(#sun)')
const glint = (x,y,s,c) => group(x,y,s,path('M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10',c))
const plane = () =>
  path('M0 91L405 0 154 154 108 232 84 134Z','#0c3245') +
  path('M0 91L405 0 85 139Z','#fff8df') +
  path('M85 139L405 0 108 232Z','#177181') +
  path('M108 232L136 155 405 0Z','#0e3247') +
  path('M126 146L405 0 252 211Z','#fff9e1') +
  path('M126 146L405 0 210 134Z','#f4dbac') +
  path('M126 146L210 134 252 211Z','#f9e6bb') +
  path('M205 187L405 0 218 194Z',red) +
  path('M53 121L405 0 66 129Z',red) +
  dot(261,149,16,red) + glint(261,149,1.1,paper) +
  line('M2 91L405 0 252 211 126 146',paper,1.5)

function clouds(x,y,scale,c) {
  return group(x,y,scale,
    path('M-218 0L-96-5Q-84-17-52-13Q-23-46 7-25Q38-72 77-39Q103-39 111-17Q149-24 164-9L240-6 95-4 44 0Z',c) +
    path('M-94 9L-3 4 146 6 39 10Z',c))
}
function birds(x,y,s,c) {
  return group(x,y,s,[[0,0,1], [32,-19,.56],[62,-6,.65],[-34,-19,.4]].map(([a,b,k]) =>
    group(a,b,k,path('M-21-5Q-7-6 0 1Q7-9 24-10Q9-6 1 6Q-7-2-21-5',c))).join(''))
}
function ridge(y,amp,c,phase) {
  let d='M-60 700'
  for(let x=-60;x<=1530;x+=4) {
    const z=x/amp+phase
    d+='L'+x+' '+(y+amp*(.56*Math.sin(z*.57)+.29*Math.sin(z*1.16)+.12*Math.cos(z*3)+rnd()*.09)).toFixed(1)
  }
  return path(d+'V700Z',c)
}
function peak(x,y,s,c,light,snow) {
  return group(x,y,s,
    path('M-398 173Q-232 153-143 103L-99 82-63 52-51 47-12 4 14 0 53 40 62 41 98 76 171 121 350 174Z',c)+
    path('M-398 173Q-232 153-143 103L-99 82-63 52-51 47-12 4 8 1-24 40-9 32-77 91-46 77-120 121-79 108-158 152Z',light)+
    path('M-144 104L-99 82-63 52-51 47-12 4 14 0 53 40 62 41 98 76 155 112 82 76 48 53 66 77 34 47 18 36 35 66 5 30-5 34-30 61-17 39-68 78-55 60Z',snow)+
    path('M-46 88L-11 49-24 70ZM-157 130L-71 90-110 112ZM55 72L122 116 89 99ZM14 58L49 101 36 91Z',light))
}
function sea(y,height,c,highlight,shine) {
  let body=box(-10,y,1470,height,c)
  const stroke=(x,a,w,thick,color) =>
    path(`M${x} ${a}l${w} ${-thick*.6} ${w*.35} ${thick*.6} -${w*.7} ${thick*.7}Z`,color)
  body+=series(165,()=>{
    const t=rnd()
    return stroke(rnd()*1470-70,y+t*height,8+rnd()*99,1+t*3,highlight)
  })
  if(shine) body+=series(72,()=> {
    const t=rnd()
    return stroke(shine+(rnd()-.5)*(60+240*t)-50,y+t*height,5+rnd()*89,1+t*5,t<.5?paper:'#ffc26f')
  })
  return body
}
function boat(x,y,k,cloth=paper) {
  return group(x,y,k,path('M-36 1H35L22 9H-24Z',ink)+line('M0 0V-74',ink,2)+
    path('M-4-70V-5H-32Q-11-36-4-70M4-53L28-6H4Z',cloth)+path('M1-74L-17-70 1-66Z',red)+
    path('M-61 12L9 10 55 12 1 14Z',cloth))
}
function town(x,y,s,n,c,roof) {
  return group(x,y,s,series(n,i=>{
    const h=9+rnd()*22
    return group(i*20,0,1,box(0,-h,22,h,c)+path(`M-3 ${-h}l9 -8h10l9 8Z`,roof)+
      box(4,4-h,4,5,gold)+box(13,4-h,4,5,paper))
  }))
}
function pine(x,y,k,c) {
  return group(x,y,k,path('M-2 0L0-93 3 0Z',c)+series(11,i=>{
    const w=(i+2)*1.7*(.7+.4*rnd())
    return path(`M0 ${i*7-100}l${-w*.6} 13 3 -1 -${w*.62} 8 ${w} -4 ${w*1.4} 5 -${w*.6} -8 3 1Z`,c)
  }))
}
function woods(x,y,s,n,dy,c) {
  return group(x,y,s,series(n,i=>pine(i*12,i*dy,.18+rnd()*.72,c))+
    path(`M0 0L${n*12} ${n*dy}v280H0Z`,c))
}
function tower(x,y,s,c) {
  return group(x,y,s,line('M0-190V0',c,3)+dot(0,-176,4,c)+
    series(5,i=>group(0,-128+i*29,.69+i*.09,
      box(-22,-3,44,35,c)+box(-16,6,32,10,gold)+line('M-10 6v10M0 6v10M10 6v10',c,4)+
      path('M-55-9Q-28-5 0-32Q28-5 55-9L44-1 36 3H-36L-44-1Z',c)+
      line('M-47-6Q-27-4 0-29',paper,1.5))))
}
function lighthouse(x,y,s) {
  return group(x,y,s,
    path('M-23 0L-13-109H13L23 0Z',paper)+path('M2 0L1-109H13L23 0Z','#c8b592')+
    path('M-20-30L-18-55H18L20-30ZM-16-79L-13-107H13L16-79Z',red)+
    box(-19,-111,38,7,ink)+box(-13,-139,26,30,ink)+box(-10,-135,20,23,'#ffbc4b')+
    box(-2,-135,4,25,ink)+path('M-20-138L0-154 20-138Z',red)+line('M0-167V-150',ink,3)+
    box(-5,-19,10,19,ink)+box(-3,-73,6,12,ink)+box(-3,-101,6,12,ink))
}
function cottage(x,y,s) {
  return group(x,y,s,box(0,-57,116,57,'#ddad6f')+box(78,-98,12,38,ink)+
    path('M-12-53L27-94H99L129-53Z',red)+path('M0 0V-56L28-90 58-56V0Z',paper)+
    path('M-10-52L27-98 66-52H57L27-86-1-52Z',ink)+
    box(20,-38,17,38,ink)+dot(28,-58,7,ink)+
    series(3,i=>box(66+i*16,-39,10,19,ink)+box(68+i*16,-37,6,15,gold)))
}
function balloon(x,y,s,c) {
  return group(x,y,s,
    line('M-18 76L-8 104H8L18 76',ink,3)+box(-10,100,20,15,ink)+
    path('M0-60C-68-60-85 13-16 81H16C85 13 68-60 0-60',c)+
    path('M0-60C-44-60-49 16-9 81H9C49 16 44-60 0-60',paper)+
    path('M0-60C-14-60-16 16-3 81H3C16 16 14-60 0-60',c)+box(-18,76,36,6,ink))
}

const routes = [
  ['daily','日常主力','DAILY','ChatGPT 首选','FlyBit','#b43220','#fce5bc'],
  ['backup','备用与大流量','BACKUP','日常主力','守候网络','#135b61','#c8e4d7'],
  ['regions','多地区与家宽','RESIDENTIAL','美国静态家宽','苏菲家宽','#873431','#f4d2b6'],
  ['premium','高预算','PREMIUM','多地区家宽','NIVA','#25486a','#cbdfe9'],
]
function panorama(i) {
  let b=box(0,0,1440,320,['#fac483','#144559','#f8c598','#98cbcf'][i])
  if (i===0) {
    b+=sun(1080,133,106)+clouds(1320,90,.7,paper)+clouds(833,132,.6,paper)+
      peak(860,87,1,'#3d8390','#76afa3',paper)+ridge(218,46,'#287887',3)+
      town(820,231,1.3,20,ink,red)+tower(1104,230,.97,ink)+woods(1200,228,1,23,-3,ink)+
      sea(230,95,'#237986','#82bdb0',1080)+boat(943,284,.68)+birds(965,100,.8,ink)
  } else if(i===1) {
    b+=series(120,()=>dot(rnd()*1440,rnd()*188,rnd()*1.7,paper))+
      dot(828,148,28,paper)+dot(838,137,25,'#144559')+
      path('M1080 85L531 0H315V146L1080 95Z','#ffecae','opacity=".44"')+
      ridge(206,49,'#21667b',5)+sea(226,105,'#117788','#61a5ac',838)+
      path('M883 279L993 234 1033 194 1152 192 1224 163 1440 187V320H886L1022 293Z',ink)+
      lighthouse(1080,205,.93)+cottage(1100,196,.6)+woods(1175,209,1.25,21,-4,ink)+
      boat(799,270,.64)+glint(940,43,1.2,paper)
  } else if(i===2) {
    b+=sun(963,145,117)+clouds(918,110,.54,paper)+ridge(206,56,'#61928a',0)+
      ridge(236,48,'#23777c',1)+sea(234,98,'#278795','#72c4b5',956)+
      path('M904 320Q1104 178 1440 125V320Z','#214f4d')+
      woods(1120,216,1.46,22,-2.9,ink)+cottage(1000,222,1.02)+
      path('M917 268Q1202 161 1440 228V320H855Z','#52907a')+
      path('M1040 218Q970 237 1082 246T1040 320H934Q1140 260 1042 250T1040 218Z',paper)+
      pine(1200,263,1.7,ink)+pine(1250,296,2.4,ink)+woods(1139,321,1,31,-3,ink)+
      birds(1143,59,.84,ink)+boat(863,285,.55)
  } else {
    b+=dot(1148,122,92,paper)+clouds(851,104,.72,paper)+ridge(188,54,'#6c9da2',2)+
      peak(1204,58,1.4,'#214c66','#438397',paper)+peak(835,133,1.14,'#2c6478','#85b6ad',paper)+
      ridge(300,60,'#17445e',3)+woods(1040,358,1.08,34,-3,ink)+
      balloon(1019,96,.93,red)+balloon(904,77,.4,ink)+birds(1304,87,.78,ink)
  }
  return b
}

function chapter(i,art) {
  const [,title,label,,,,bg]=routes[i]
  return art+path('M0 0H735L553 320H0Z',bg)+path('M708 0H720L538 320H526Z',ink)+
    emblem(51,72,1.28,ink)+text(147,93,'0'+(i+1)+'   /   '+label,30,ink,latin,800,3)+
    text(46,222,title,82,ink,serif,900)
}
function ticket(i,art) {
  const [,,,usage,name,c,bg]=routes[i]
  const center=[1062,1060,1053,1046][i]
  const rim=series(36,n=>{
    const a=n*Math.PI/18
    return dot(475+97*Math.cos(a),112+97*Math.sin(a),5,bg)
  })
  return box(0,0,600,224,bg)+box(0,0,15,224,c)+
    line('M350 0V224',c,2.4,'stroke-dasharray="6 7" opacity=".6"')+
    text(42,76,usage,[36,43,38,42][i],c,sans,750)+
    text(40,173,name,66,ink,name.match(/[A-Z]/)?latin:serif,900,1)+
    line('M295 58h31m-13-13 13 13-13 13',c,5)+
    dot(475,112,98,paper)+rim+
    '<clipPath id="stamp"><circle cx="475" cy="112" r="86"/></clipPath>'+
    '<g clip-path="url(#stamp)">'+group(475-center*.58,20,.58,art)+'</g>'
}
function emblem(x,y,s,c) {
  return group(x,y,s,series(3,i=>path(`M${i*6} ${i*7}h37l-5 5H${i*6+5}Z`,c))+
    path('M15 19L43-7H58L30 19Z',c))
}
function cover(mobile) {
  let scene=box(0,0,1440,536,'url(#sky)')+sun(1098,242,203)
  scene+=clouds(894,154,.82,paper)+clouds(1348,95,.55,paper)+clouds(1364,214,1,paper)
  scene+=path('M0 282L200 349 289 311 540 387 700 349 766 370 925 327 1169 390 1440 249V520H0Z','#efbc84')
  scene+=ridge(380,65,'#d88756',1)
  scene+=peak(1258,237,1.19,'#256176','#69a3a0',paper)
  scene+=ridge(411,63,'#438c8c',4)+ridge(430,46,'#105368',8)
  scene+=sea(434,110,'#178093','#71b7af',1070)
  scene+=path('M0 405L286 400 545 422 727 440 866 447 649 451 442 486 0 510Z','#174e60')
  scene+=town(408,434,.9,17,ink,red)+tower(571,433,.68,ink)
  scene+=woods(-20,362,1.12,40,3.7,ink)+woods(1200,538,1.05,24,-4.4,ink)
  scene+=path('M0 469Q322 441 600 536H0Z',ink)
  scene+=pine(1419,466,1.62,ink)+pine(1362,503,1.28,ink)+boat(965,480,.7)+boat(1134,458,.36)
  scene+=birds(1320,185,.85,ink)+birds(713,297,.69,ink)
  scene+=line('M-30 516C362 568 518 461 732 367S769 192 765 251S867 300 994 240',paper,6)+
    line('M-30 516C362 568 518 461 732 367S769 192 765 251S867 300 994 240',red,3.5,'stroke-dasharray="11 9"')
  scene+=group(850,131,1.14,plane(),-9)
  if (mobile) {
    return box(0,0,800,640,paper)+group(-715,85,1.06,scene)+
      box(0,0,800,118,'#fae9be')+emblem(40,57,1.45,red)+text(143,83,'机场选购指南',69,ink,serif,900,1)+
      text(624,80,'2026',47,red,latin,900)+line('M35 106H765',ink,2)
  }
  return scene+emblem(65,65,1.25,red)+text(153,85,'VPN   /   FIELD GUIDE',24,ink,latin,800,3.1)+
    line('M481 75H587',ink,2)+text(609,86,'2026',32,red,latin,900,2)+
    text(56,225,'机场选购指南',108,ink,serif,900,2)+
    text(68,289,'用途选择',29,ink,sans,650,3)+dot(222,277,4,red)+
    text(246,289,'套餐对照',29,ink,sans,650,3)+dot(400,277,4,red)+
    text(424,289,'评测档案',29,ink,sans,650,3)
}

// Simulate a lightly grainy ink print at production resolution.
async function print(name,w,h,body,scale=1.5) {
  const width=w*scale, height=h*scale
  const xml=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${w} ${h}">
    <defs>${gradient('sky','#fae9be','#ffedc4','#f7bb75')}${gradient('sun','#da371f','#f46232','#ffc654')}</defs>
    ${body}</svg>`
  const pixels=await sharp(Buffer.from(xml)).removeAlpha().raw().toBuffer()
  for(let i=0;i<pixels.length;i+=3) {
    const delta=(rnd()+rnd()+rnd()-1.5)*12
    for(let j=i;j<i+3;j++) pixels[j]=Math.max(0,Math.min(255,pixels[j]+delta))
  }
  await sharp(pixels,{raw:{width,height,channels:3}}).webp({quality:83,effort:5})
    .toFile(join(__dirname,'../assets',name+'.webp'))
}
async function main() {
  for (const mobile of [false,true]) {
    seed=2627
    await print(mobile?'pass-mobile':'pass-cover',mobile?800:1440,mobile?640:536,cover(mobile))
  }
  for (let i=0;i<routes.length;i++) {
    seed=41+i
    const art=panorama(i)
    await print('flight-'+routes[i][0],1440,320,chapter(i,art),1)
    await print('ticket-'+['flybit','sntp','sufe','niva'][i],600,224,ticket(i,art))
  }
}
main().catch(err=>{ console.error(err); process.exitCode=1 })
