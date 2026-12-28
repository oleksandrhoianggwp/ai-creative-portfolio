import {createRequire} from 'node:module';import fs from 'node:fs';const sharp=createRequire(import.meta.url)('sharp');
const D=new URL('../images/',import.meta.url).pathname.replace(/^\/(\w:)/,'$1');
for(const n of ['autumn','snow','spring','summer','low']){
 const {data:d,info}=await sharp(D+'raw/squirrel-'+n+'.png').removeAlpha().raw().toBuffer({resolveWithObject:true}),w=info.width,h=info.height;
 const bl=await sharp(d,{raw:{width:w,height:h,channels:3}}).blur(1.6).raw().toBuffer();
 const row=[];let ref=[0,1,2].map(k=>{let s=0;for(let x=0;x<w;x++)s+=bl[x*3+k];return s/w});
 for(let y=0;y<h*.6;y++){let s=[0,0,0],c=0;for(let x=0;x<w;x++){const i=(y*w+x)*3;if(Math.abs(bl[i]-ref[0])+Math.abs(bl[i+1]-ref[1])+Math.abs(bl[i+2]-ref[2])<34){s[0]+=bl[i];s[1]+=bl[i+1];s[2]+=bl[i+2];c++}}if(c>w*.12){const m=s.map(v=>v/c);ref=ref.map((v,k)=>v*.7+m[k]*.3)}row[y]=ref.slice()}
 const H6=row.length,sky=new Uint8Array(w*h),q=[];const ok=(x,y)=>{if(y>=H6)return false;const i=(y*w+x)*3,r=row[y];return Math.abs(bl[i]-r[0])+Math.abs(bl[i+1]-r[1])+Math.abs(bl[i+2]-r[2])<44};
 for(let x=0;x<w;x+=5)if(ok(x,2)){sky[2*w+x]=1;q.push(2*w+x)}while(q.length){const i=q.pop(),x=i%w,y=(i-x)/w;for(const[a,b]of[[x-1,y],[x+1,y],[x,y-1],[x,y+1]])if(a>=0&&a<w&&b>=0&&b<h&&!sky[b*w+a]&&ok(a,b)){sky[b*w+a]=1;q.push(b*w+a)}}
 // non-sky components lying in the upper part = clouds
 const cl=new Uint8Array(w*h),seen=new Uint8Array(w*h),C=[];for(let i=0;i<w*h*.5;i++)if(!sky[i]&&!seen[i]){const st=[i],p=[];seen[i]=1;let y1=0,x0=w,x1=0,y0=h;while(st.length){const j=st.pop();p.push(j);const x=j%w,y=(j-x)/w;y1=Math.max(y1,y);y0=Math.min(y0,y);x0=Math.min(x0,x);x1=Math.max(x1,x);for(const k of[x?j-1:-1,x<w-1?j+1:-1,j-w,j+w])if(k>=0&&k<w*h&&!sky[k]&&!seen[k]){seen[k]=1;st.push(k)}}if(y1<h*.32){p.forEach(j=>cl[j]=1);if(p.length>9000)C.push({x0,x1,y0,y1})}}
 const land=new Uint8Array(w*h);for(let i=0;i<w*h;i++)land[i]=!sky[i]&&!cl[i]?255:0;
 const la=await sharp(Buffer.from(land),{raw:{width:w,height:h,channels:1}}).blur(.9).linear(1.3,-50).extractChannel(0).raw().toBuffer();
 // sky with the clouds painted out: texture taken from a mirrored clean row
 const far=await sharp(Buffer.from(sky.map(v=>v?0:255)),{raw:{width:w,height:h,channels:1}}).blur(4).extractChannel(0).raw().toBuffer();
 if(n!=='spring'){const o=row.map(r=>r.slice());for(let y=0;y<H6;y++)for(let k=0;k<3;k++){const v=[];for(let j=0;j<H6*.78;j+=9)v.push(o[j][k]);v.sort((a,b)=>a-b);row[y][k]=v[v.length>>1]}}const S=Buffer.alloc(w*h*3);const last=row[H6-1];const donors=[];for(let y=0;y<H6;y++){for(let x=0;x<w;x++){const o=(y*w+x)*3;let i=y*w+x;if(far[i]>3){let f=-1;for(let t=1;t<14&&f<0;t++){const yy=(y+t*97)%Math.floor(h*.34),xx=(x+t*211)%w;if(far[yy*w+xx]<=3)f=yy*w+xx}if(f<0)f=2*w+x;const yy=Math.floor(f/w);for(let k=0;k<3;k++)S[o+k]=Math.max(0,Math.min(255,d[f*3+k]-row[yy][k]+row[y][k]))}else for(let k=0;k<3;k++)S[o+k]=d[i*3+k]}}
 for(let y=H6;y<h;y++)for(let x=0;x<w;x++)for(let k=0;k<3;k++)S[(y*w+x)*3+k]=last[k];
 const L=Buffer.from(d);
 if(n==='spring')for(let i=0;i<w*Math.round(h*.545);i++){const r=L[i*3],g=L[i*3+1],b=L[i*3+2],l=(r*.45+g*.45+b*.1);if(r>128&&r>g+34&&!(r>215&&b>128)){const t=Math.min(1,Math.max(0,(l-80)/90));L[i*3]=118+t*78;L[i*3+1]=158+t*52;L[i*3+2]=62+t*30}else if(r>150&&g>150&&b<120){L[i*3]=222;L[i*3+1]=226;L[i*3+2]=128}}
 // autumn leaves have no business on a summer lawn: cover each with a clean patch from beside it
 if(n==='summer'||n==='autumn'){const B=[];const or=i=>{const r=d[i*3],g=d[i*3+1],b=d[i*3+2];return r>170&&g<140&&b<90};const sn=new Uint8Array(w*h);for(let y=Math.round(h*.6);y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(or(i)&&!sn[i]){const st=[i];sn[i]=1;let a=[x,y,x,y],c=0;while(st.length){const j=st.pop(),X=j%w,Y=(j-X)/w;c++;a=[Math.min(a[0],X),Math.min(a[1],Y),Math.max(a[2],X),Math.max(a[3],Y)];for(const k of[j-1,j+1,j-w,j+w])if(k<w*h&&!sn[k]&&or(k)){sn[k]=1;st.push(k)}}if(c>150)B.push(a)}}
  for(const[a,b,c,e]of B){const P=16,cx=(a+c)/2,W=c-a+2*P,dir=cx>w/2?-1:1;for(let y=b-P;y<e+P;y++)for(let x=a-P;x<c+P;x++){if(x<0||x>=w||y<0||y>=h)continue;const u=Math.min(1,Math.min(x-a+P,c+P-x,y-b+P,e+P-y)/12);const s=(y*w+Math.max(0,Math.min(w-1,x+dir*(W+4))))*3,o=(y*w+x)*3;for(let k=0;k<3;k++)L[o+k]=d[o+k]*(1-u)+d[s+k]*u}}console.log(n,'leaves',B.length)}
 const q0={quality:90,smartSubsample:true};
 await sharp(S,{raw:{width:w,height:h,channels:3}}).extract({left:0,top:0,width:w,height:Math.round(h*.62)}).webp(q0).toFile(D+`web/squirrel-${n}-sky.webp`);
 await sharp(L,{raw:{width:w,height:h,channels:3}}).joinChannel(la,{raw:{width:w,height:h,channels:1}}).webp({...q0,alphaQuality:95}).toFile(D+`web/squirrel-${n}-land.webp`);
 // one whole cloud from the visible half of the left one
 const c=C.sort((a,b)=>a.y0-b.y0)[0];console.log(n,JSON.stringify(C));if(n==='low')continue;const ca=Buffer.from(cl.map(v=>v?255:0));
 const cA=await sharp(ca,{raw:{width:w,height:h,channels:1}}).blur(1).linear(1.4,-60).extractChannel(0).raw().toBuffer();
 const px=235,cw=c.x1-px+8,ch=c.y1-c.y0+16;const whole=await sharp(d,{raw:{width:w,height:h,channels:3}}).joinChannel(cA,{raw:{width:w,height:h,channels:1}}).png().toBuffer();const half=await sharp(whole).extract({left:px,top:c.y0-8,width:cw,height:ch}).png().toBuffer();
 const lw=Math.round(cw*.72),left=await sharp(half).flop().resize({width:lw,height:ch,fit:'fill'}).png().toBuffer();
 await sharp({create:{width:lw+cw-1,height:ch,channels:4,background:{r:0,g:0,b:0,alpha:0}}}).composite([{input:left,left:0,top:0},{input:half,left:lw-1,top:0}]).webp({...q0,alphaQuality:95}).toFile(D+`web/squirrel-${n}-cloud.webp`);}
await sharp(D+'raw/squirrel-branch.png').webp({quality:90,smartSubsample:true}).toFile(D+'web/squirrel-branch.webp');
