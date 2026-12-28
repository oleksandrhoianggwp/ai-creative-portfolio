// raw green-screen sheets -> separate poses with alpha; tail split into its own layer; eyes located; plates split into sky, clouds, land.
import {createRequire} from 'node:module';import fs from 'node:fs';
const sharp=createRequire(import.meta.url)('sharp');
const D=new URL('../images/',import.meta.url).pathname.replace(/^\/(\w:)/,'$1'),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),meta={};
const load=async n=>{const {data,info}=await sharp(D+'raw/squirrel-'+n+'.png').removeAlpha().raw().toBuffer({resolveWithObject:true});return{d:data,w:info.width,h:info.height}};
const flood=(w,h,ok,seeds)=>{const s=new Uint8Array(w*h),q=[];let n=0,x0=w,x1=0,y0=h,y1=0;for(const i of seeds)if(!s[i]&&ok(i)){s[i]=1;q.push(i)}while(q.length){const i=q.pop(),x=i%w,y=(i-x)/w;n++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;for(const j of[x?i-1:-1,x<w-1?i+1:-1,y?i-w:-1,y<h-1?i+w:-1])if(j>=0&&!s[j]&&ok(j)){s[j]=1;q.push(j)}}return{s,n,x0,x1,y0,y1}};
const comps=(w,h,ok,min)=>{const seen=new Uint8Array(w*h),L=[];for(let i=0;i<w*h;i++)if(!seen[i]&&ok(i)){const c=flood(w,h,ok,[i]);for(let y=c.y0;y<=c.y1;y++)for(let x=c.x0;x<=c.x1;x++)if(c.s[y*w+x])seen[y*w+x]=1;if(c.n>=min)L.push(c)}return L};
const dil=async(m,w,h,r)=>{const b=await sharp(Buffer.from(m.map(v=>v?255:0)),{raw:{width:w,height:h,channels:1}}).blur(r/1.6).extractChannel(0).raw().toBuffer();return b};
function key({d,w,h}){const a=new Float32Array(w*h),c=Buffer.alloc(w*h*3);for(let i=0;i<w*h;i++){let r=d[i*3],g=d[i*3+1],b=d[i*3+2];const k=g-Math.max(r,b),al=cl((185-k)/165);a[i]=al;if(al>0&&al<1){r=cl(r/al,0,255);b=cl(b/al,0,255);g=cl((g-(1-al)*255)/al,0,255);if(g>r*.62)g=r*.62;const t=al<.9?.5:.2;r=r*(1-t)+80*t;g=g*(1-t)+26*t;b=b*(1-t)+16*t;}c[i*3]=r;c[i*3+1]=g;c[i*3+2]=b}return{a,c}}
async function save(name,c,a,w,h,box,up){const [x0,y0,x1,y1]=box,cw=x1-x0,ch=y1-y0,o=Buffer.alloc(cw*ch*4);for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const i=(y+y0)*w+x+x0,j=(y*cw+x)*4;o[j]=c[i*3];o[j+1]=c[i*3+1];o[j+2]=c[i*3+2];o[j+3]=a[i]*255}
 let p=sharp(o,{raw:{width:cw,height:ch,channels:4}});if(up!==1)p=p.resize({width:Math.round(cw*up),kernel:'lanczos3'});if(up>1)p=p.sharpen({sigma:1.4,m1:.5,m2:1.6});await p.webp({quality:92,alphaQuality:95,smartSubsample:true}).toFile(D+'web/squirrel-'+name+'.webp')}
async function sheet(src,names,{up=1,cols,rows,split=true,crop}={}){const im=await load(src),{w,h}=im,{a,c}=key(im);let L=comps(w,h,i=>a[i]>.5,3000);
 const cell=q=>Math.floor((q.y0+q.y1)/2/h*rows)*cols+Math.floor((q.x0+q.x1)/2/w*cols);
 for(let n=0;n<names.length;n++){const q=L.filter(o=>cell(o)===n).sort((p,q)=>q.n-p.n)[0];if(!q){console.log('no comp',names[n]);continue}
  const near=await dil(q.s,w,h,3),A=new Float32Array(w*h);for(let i=0;i<w*h;i++)A[i]=near[i]>30?a[i]:0;
  const P=10,box=[Math.max(0,q.x0-P),Math.max(0,q.y0-P),Math.min(w,q.x1+P),Math.min(h,q.y1+P)],W=box[2]-box[0],H=box[3]-box[1],m=meta[names[n]]={w:Math.round(W*up),h:Math.round(H*up)};
  if(split){const px=i=>[c[i*3],c[i*3+1],c[i*3+2]];
   // eyes: near-white blobs
   const E=comps(w,h,i=>{if(!q.s[i])return false;const[r,g,b]=px(i);return r>232&&g>222&&b>196},90).sort((p,q)=>q.n-p.n).slice(0,2).filter(e=>e.n>90);
   m.eyes=E.map(e=>{let sx=0,sy=0,n=0,xx=0,yy=0,xy=0;for(let y=e.y0;y<=e.y1;y++)for(let x=e.x0;x<=e.x1;x++)if(e.s[y*w+x]){n++;sx+=x;sy+=y}sx/=n;sy/=n;for(let y=e.y0;y<=e.y1;y++)for(let x=e.x0;x<=e.x1;x++)if(e.s[y*w+x]){xx+=(x-sx)**2;yy+=(y-sy)**2;xy+=(x-sx)*(y-sy)}xx/=n;yy/=n;xy/=n;const T=xx+yy,De=Math.sqrt((xx-yy)**2+4*xy*xy),l1=(T+De)/2,l2=(T-De)/2,th=.5*Math.atan2(2*xy,xx-yy);return[(sx-box[0]+.5)*up,(sy-box[1]+.5)*up,2*Math.sqrt(l1)*up,2*Math.sqrt(l2)*up,th].map(v=>+v.toFixed(2))}).sort((p,q)=>p[0]-q[0]);
   // tail: flood from the light stripe through anything that is not outline
   const S=comps(w,h,i=>{if(!q.s[i])return false;const[r,g,b]=px(i);return r>235&&g>125&&g<170&&b<95&&b>30},800).sort((p,q)=>q.n-p.n)[0];
   if(S){const seeds=[];for(let i=0;i<w*h;i++)if(S.s[i])seeds.push(i);const T=flood(w,h,i=>q.s[i]&&c[i*3]>165&&a[i]>.95&&!(c[i*3+1]>185),seeds);m.tail=+(T.n/q.n).toFixed(2);
    const ow=src==='close'?28:src==='ref'?19:src==='winter'?11:9,far=await dil(T.s,w,h,ow*1.05),tA=new Float32Array(w*h),bA=new Float32Array(w*h),tc=Buffer.from(c);
    const LB=comps(w,h,i=>q.s[i]&&!T.s[i]&&c[i*3]>120,1).filter(k=>k.n<200),loose=new Uint8Array(w*h);for(const k of LB)for(let y=k.y0;y<=k.y1;y++)for(let x=k.x0;x<=k.x1;x++)if(k.s[y*w+x])for(let v=-3;v<=3;v++)for(let u=-3;u<=3;u++)loose[(y+v)*w+x+u]=1;for(let i=0;i<w*h;i++){const inT=T.s[i];const t=inT||far[i]>34||(q.s[i]&&loose[i]);tA[i]=t?A[i]:0;bA[i]=A[i]}
    // body layer: remove tail interior and tail outline that is not touching the rest of the body
    const B=new Uint8Array(w*h);for(let i=0;i<w*h;i++)B[i]=q.s[i]&&!T.s[i]&&c[i*3]>120?1:0;const Bc=comps(w,h,i=>B[i],200),keep=new Uint8Array(w*h);for(const k of Bc)for(let i=0;i<w*h;i++)if(k.s[i])keep[i]=1;
    const nb=await dil(keep,w,h,ow*1.15);const dk=new Uint8Array(w*h);for(let i=0;i<w*h;i++)dk[i]=A[i]>.5&&!keep[i]&&!T.s[i]?1:0;const er=await dil(dk,w,h,ow*.62),core=new Uint8Array(w*h);for(let i=0;i<w*h;i++)core[i]=dk[i]&&er[i]>228?1:0;const th=await dil(core,w,h,ow*.8);
    for(let i=0;i<w*h;i++)if(T.s[i]||(!keep[i]&&nb[i]<26&&far[i]>8&&!(th[i]>20)))bA[i]=0;
    const big=comps(w,h,i=>bA[i]>.25,400).sort((p,q)=>q.n-p.n)[0];for(let i=0;i<w*h;i++)if(!big.s[i])bA[i]=0;
    // soften the cut and grow the tail colour under the body so a gap never opens
    const bs=await sharp(Buffer.from(Array.from(bA,v=>v*255)),{raw:{width:w,height:h,channels:1}}).blur(.7).extractChannel(0).raw().toBuffer();for(let i=0;i<w*h;i++)bA[i]=Math.min(A[i],bs[i]/255);
    const under=await dil(T.s,w,h,ow*(src==='close'?5:1.9));for(let i=0;i<w*h;i++)if(tA[i]<1&&keep[i]&&under[i]>20||(tA[i]>0&&keep[i])){tA[i]=1;tc[i*3]=217;tc[i*3+1]=84;tc[i*3+2]=26}
    // behind the ear and along the head the tail is whole, with no copy of their outline
    const RR=ow*(src==='close'?4:3.2),grow=await dil(T.s,w,h,RR),G1=new Uint8Array(w*h);for(let i=0;i<w*h;i++)G1[i]=grow[i]>12?0:1;const shr=await dil(G1,w,h,RR),nb3=await dil(keep,w,h,ow*3.6);
    for(let i=0;i<w*h;i++)if(q.s[i]&&!T.s[i]&&A[i]>.5&&shr[i]<=12&&nb3[i]>14){tA[i]=1;tc[i*3]=226;tc[i*3+1]=86;tc[i*3+2]=28}
    for(let i=0;i<w*h;i++)if(q.s[i]&&tA[i]<.6&&under[i]>20&&nb3[i]>14){tA[i]=1;tc[i*3]=226;tc[i*3+1]=86;tc[i*3+2]=28}
    const mis=comps(w,h,i=>A[i]>.3&&bA[i]<.5&&tA[i]<.5,16),ms=new Uint8Array(w*h);for(const k of mis)if(Math.min(k.x1-k.x0,k.y1-k.y0)>3)for(let y=k.y0;y<=k.y1;y++)for(let x=k.x0;x<=k.x1;x++)if(k.s[y*w+x])ms[y*w+x]=1;
    for(let i=0;i<w*h;i++)if(ms[i]){tA[i]=A[i];tc[i*3]=c[i*3];tc[i*3+1]=c[i*3+1];tc[i*3+2]=c[i*3+2]}
    await save(names[n]+'-tail',tc,tA,w,h,box,up);await save(names[n]+'-body',c,bA,w,h,box,up);}}
  await save(names[n],c,A,w,h,box,up);}}
await sheet('ref',['sit'],{cols:1,rows:1});await sheet('close',['face'],{cols:1,rows:1});
await sheet('run',['run1','run2','run3','run4','run5','run6'],{cols:3,rows:2,up:2});await sheet('act',['dig','pat','tall','proud','reach','eat'],{cols:3,rows:2,up:2});await sheet('winter',['sad','back','peek','curl'],{cols:2,rows:2,up:1.5});
await sheet('shoes',['boot','welly'],{cols:2,rows:1,split:false,up:1.4});await sheet('people',['granny','granny2','kid'],{cols:3,rows:1,split:false,up:1.6});await sheet('props',['acorn'],{cols:1,rows:1,split:false});
{const im=await load('props'),{w,h}=im,{a,c}=key(im),L=comps(w,h,i=>a[i]>.5,3000).filter(q=>q.x0>w*.5).sort((p,q)=>p.y0-q.y0);console.log('props',L.length);let k=0;for(const nm of['leaf','nut','bag']){const q=L[k++],A=new Float32Array(w*h);const near=await dil(q.s,w,h,3);for(let i=0;i<w*h;i++)A[i]=near[i]>30?a[i]:0;const b=[q.x0-6,q.y0-6,q.x1+6,q.y1+6];meta[nm]={w:b[2]-b[0],h:b[3]-b[1]};await save(nm,c,A,w,h,b,1)}}
for(const k in meta)console.log(k,JSON.stringify(meta[k]));
