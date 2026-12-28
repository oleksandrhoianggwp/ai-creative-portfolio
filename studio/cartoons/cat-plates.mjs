// raw -> web: plain webp, keyed cut-outs, and the cat-view grade (-v). node cartoons/cat-plates.mjs id id ...
import { createRequire } from 'node:module'; import fs from 'node:fs';
const root=new URL('../',import.meta.url).pathname.replace(/^\/(\w:)/,'$1'); const sharp=createRequire(root)('sharp');
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const ramp=(stops)=>{const s=stops.map(([p,c])=>[p,hex(c)]);return x=>{for(let i=1;i<s.length;i++)if(x<=s[i][0]){const k=(x-s[i-1][0])/(s[i][0]-s[i-1][0]);return s[i][1].map((v,j)=>s[i-1][1][j]+(v-s[i-1][1][j])*k)}return s.at(-1)[1]}};
const blue=ramp([[0,'#0e1030'],[.16,'#141a48'],[.32,'#33569f'],[.6,'#7ba8e2'],[1,'#eaf4ff']]), yel=ramp([[0,'#0e1030'],[.16,'#1d1c40'],[.34,'#8d7f46'],[.62,'#e9cd57'],[1,'#fff7cc']]);
const BL=[],YE=[];for(let i=0;i<=1000;i++){BL.push(blue(i/1000));YE.push(yel(i/1000))}
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
for(const id of process.argv.slice(2)){
  const cut=/hands|man$/.test(id), {data,info:{width:w,height:h}}=await sharp(root+`images/raw/${id}.png`).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  if(cut) for(let i=0;i<w*h*4;i+=4){let [r,g,b]=[data[i],data[i+1],data[i+2]];const k=g-Math.max(r,b);const a=1-Math.min(1,Math.max(0,(k-12)/(150-12)));data[i+3]=Math.round(255*a);if(k>0){data[i+1]=Math.max(r,b);if(a>0&&a<1){data[i]=Math.min(255,r*.3+30*.7);data[i+1]=Math.min(255,Math.max(r,b)*.2+16*.8);data[i+2]=Math.min(255,b*.3+38*.7)}}}
  await sharp(data,{raw:{width:w,height:h,channels:4}}).webp({quality:92,alphaQuality:100,smartSubsample:true}).toFile(root+`images/web/${id}.webp`);
  if(/morning|man$|ref|bed-up/.test(id))continue;
  const d=Buffer.from(data);
  for(let i=0;i<w*h*4;i+=4){const [r,g,b]=[d[i],d[i+1],d[i+2]],m=Math.max(r,g,b)/255+.02,L=(.35*r+.5*g+.15*b)/255,y=ss(-.02,.3,(g-b)/255/m),x=Math.round(1000*Math.min(1,Math.pow(L/.72,.8)));for(let j=0;j<3;j++)d[i+j]=BL[x][j]+(YE[x][j]-BL[x][j])*y}
  await sharp(d,{raw:{width:w,height:h,channels:4}}).webp({quality:92,alphaQuality:100,smartSubsample:true}).toFile(root+`images/web/${id}-v.webp`);
}
