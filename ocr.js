// Text reader for printed pages (PP-OCRv5 mobile weights), runs in the browser with onnxruntime-web
const Ocr=(()=>{
  function grey(img){ const c=document.createElement('canvas'); c.width=img.width;c.height=img.height; const g=c.getContext('2d',{willReadFrequently:true}); g.drawImage(img,0,0); const W=c.width,H=c.height,p=g.getImageData(0,0,W,H).data,G=new Uint8Array(W*H); for(let i=0;i<G.length;i++) G[i]=.3*p[i*4]+.59*p[i*4+1]+.11*p[i*4+2]; return {G,W,H}; }
  function small(img,side){ const s=Math.min(1,side/Math.max(img.width,img.height)),c=document.createElement('canvas'); c.width=Math.round(img.width*s);c.height=Math.round(img.height*s); const g=c.getContext('2d'); g.imageSmoothingQuality='high'; g.drawImage(img,0,0,c.width,c.height); return {...grey(c),s}; }
  // the sheet of paper: largest bright blob whose extreme points make a well filled quadrilateral; else the whole photo
  function paper(img){
    const {G,W,H,s}=small(img,400), n=W*H, hs=new Uint32Array(256); for(const v of G) hs[v]++;
    let sum=0,sb=0,wb=0,best=0,th=128; for(let i=0;i<256;i++)sum+=i*hs[i]; for(let i=0;i<256;i++){wb+=hs[i]; if(!wb||wb===n)continue; sb+=i*hs[i]; const v=wb*(n-wb)*(sb/wb-(sum-sb)/(n-wb))**2; if(v>best){best=v;th=i;}}
    const full=[[0,0],[img.width,0],[img.width,img.height],[0,img.height]], seen=new Uint8Array(n); let top=null;
    for(let i=0;i<n;i++){ if(seen[i]||G[i]<=th)continue; const st=[i],q=[1e9,-1e9,-1e9,1e9],P=[];let a=0; seen[i]=1; while(st.length){const k=st.pop(),x=k%W,y=(k/W)|0;a++; if(x+y<q[0]){q[0]=x+y;P[0]=[x,y];} if(x-y>q[1]){q[1]=x-y;P[1]=[x+1,y];} if(x+y>q[2]){q[2]=x+y;P[2]=[x+1,y+1];} if(x-y<q[3]){q[3]=x-y;P[3]=[x,y+1];} for(const[j,ok]of[[k-1,x>0],[k+1,x<W-1],[k-W,y>0],[k+W,y<H-1]])if(ok&&!seen[j]&&G[j]>th){seen[j]=1;st.push(j);}} if(!top||a>top.a)top={a,P}; }
    if(!top) return full; const P=top.P, A=Math.abs(P.reduce((t,a,i)=>{const b=P[(i+1)%4];return t+a[0]*b[1]-b[0]*a[1];},0))/2;
    return A<.15*n||A>.97*n||top.a<.72*A||top.a>1.12*A?full:P.map(a=>[a[0]/s,a[1]/s]);
  }
  // photo + 4 corners -> flat grey page with even light
  function flatten(img,q,long){
    const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]), w0=Math.max(D(q[0],q[1]),D(q[3],q[2])), h0=Math.max(D(q[0],q[3]),D(q[1],q[2])), s=long/Math.max(w0,h0), W=Math.round(w0*s), H=Math.round(h0*s), {G:S,W:sw,H:sh}=grey(img);
    const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q, dx1=x1-x2,dx2=x3-x2,dy1=y1-y2,dy2=y3-y2,sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,de=dx1*dy2-dx2*dy1, g=(sx*dy2-dx2*sy)/de,h=(dx1*sy-sx*dy1)/de, a=x1-x0+g*x1,b=x3-x0+h*x3,d=y1-y0+g*y1,e=y3-y0+h*y3, G=new Uint8Array(W*H);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){ const u=(x+.5)/W,v=(y+.5)/H,z=g*u+h*v+1, X=Math.max(0,Math.min(sw-1.001,(a*u+b*v+x0)/z-.5)),Y=Math.max(0,Math.min(sh-1.001,(d*u+e*v+y0)/z-.5)),i=X|0,j=Y|0,f=X-i,t=Y-j,k=j*sw+i; G[y*W+x]=(S[k]*(1-f)+S[k+1]*f)*(1-t)+(S[k+sw]*(1-f)+S[k+sw+1]*f)*t; }
    const B=Math.max(8,Math.round(long/90)), w=Math.ceil(W/B)+1,hh=Math.ceil(H/B)+1, m=new Float32Array(w*hh), hist=new Uint32Array(256);
    for(let y=0;y<hh;y++)for(let x=0;x<w;x++){ hist.fill(0);let t=0; for(let r=Math.max(0,(y-1)*B);r<Math.min(H,(y+1)*B);r+=2)for(let o=Math.max(0,(x-1)*B);o<Math.min(W,(x+1)*B);o+=2){hist[G[r*W+o]]++;t++;} let k=255,l=t*.2; for(;k>0&&(l-=hist[k])>0;k--); m[y*w+x]=Math.max(40,k); }
    for(let y=0;y<H;y++){const v=y/B,r=v|0,f=v-r;for(let x=0;x<W;x++){const u=x/B,o=u|0,t=u-o,z=(m[r*w+o]*(1-t)+m[r*w+o+1]*t)*(1-f)+(m[(r+1)*w+o]*(1-t)+m[(r+1)*w+o+1]*t)*f; G[y*W+x]=Math.min(255,G[y*W+x]/z*245);}}
    return {G,W,H};
  }
  function turn({G,W,H},k){ k=(k+4)%4; if(!k) return {G,W,H}; const O=new Uint8Array(W*H), w=k%2?H:W, h=k%2?W:H; for(let y=0;y<h;y++)for(let x=0;x<w;x++){ const [a,b]=k===1?[y,H-1-x]:k===2?[W-1-x,H-1-y]:[W-1-y,x]; O[y*w+x]=G[b*W+a]; } return {G:O,W:w,H:h}; }
  function sample(P,x,y){ x=Math.max(0,Math.min(P.W-1.001,x));y=Math.max(0,Math.min(P.H-1.001,y)); const i=x|0,j=y|0,f=x-i,t=y-j,k=j*P.W+i,G=P.G; return (G[k]*(1-f)+G[k+1]*f)*(1-t)+(G[k+P.W]*(1-f)+G[k+P.W+1]*f)*t; }
  async function boxes(P,det,side){
    const s=Math.min(1,side/Math.max(P.W,P.H)), W=Math.max(32,Math.round(P.W*s/32)*32), H=Math.max(32,Math.round(P.H*s/32)*32), fx=P.W/W, fy=P.H/H, n=W*H, x=new Float32Array(3*n), M=[.485,.456,.406],S=[.229,.224,.225], q=Math.max(1,Math.round(Math.max(fx,fy)));
    for(let y=0;y<H;y++)for(let u=0;u<W;u++){ let v=0; for(let b=0;b<q;b++)for(let a=0;a<q;a++) v+=sample(P,(u+(a+.5)/q)*fx-.5,(y+(b+.5)/q)*fy-.5); v/=q*q*255; for(let c=0;c<3;c++) x[c*n+y*W+u]=(v-M[c])/S[c]; }
    const o=await det.run({[det.inputNames[0]]:new ort.Tensor('float32',x,[1,3,H,W])}), p=o[det.outputNames[0]].data, seen=new Uint8Array(n), C=[];
    for(let i=0;i<n;i++){ if(seen[i]||p[i]<.3)continue; const st=[i],pt=[];let sc=0;seen[i]=1; while(st.length){const k=st.pop(),a=k%W,b=(k/W)|0;pt.push(a,b);sc+=p[k];for(const[j,ok]of[[k-1,a>0],[k+1,a<W-1],[k-W,b>0],[k+W,b<H-1]])if(ok&&!seen[j]&&p[j]>=.3){seen[j]=1;st.push(j);}} if(pt.length>=16&&sc/(pt.length/2)>=.5)C.push(pt); }
    // page skew from the long text lines
    const sl=[]; for(const c of C){ let X=0,Y=0,XX=0,XY=0,m=c.length/2; for(let i=0;i<c.length;i+=2){X+=c[i];Y+=c[i+1];XX+=c[i]*c[i];XY+=c[i]*c[i+1];} const vx=XX/m-(X/m)**2; if(vx>200) sl.push([(XY/m-X/m*Y/m)/vx,Math.sqrt(vx)]); } sl.sort((a,b)=>a[0]-b[0]); let h=sl.reduce((t,a)=>t+a[1],0)/2,k=0; for(const a of sl){k=a[0];if((h-=a[1])<=0)break;} if(Math.abs(k)>.6)k=0;
    return {k:k*fy/fx, b:C.map(c=>{ let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9; for(let i=0;i<c.length;i+=2){const v=c[i+1]-k*c[i]; x0=Math.min(x0,c[i]);x1=Math.max(x1,c[i]+1);y0=Math.min(y0,v);y1=Math.max(y1,v+1);} const w=x1-x0,l=y1-y0,d=w*l*1.6/(2*(w+l)); return {x0:(x0-d)*fx,x1:(x1+d)*fx,y0:(y0-d)*fy,y1:(y1+d)*fy}; })};
  }
  async function lines(P,B,k,rec,dict,tick){
    const out=[], ord=B.map((b,i)=>[i,(b.x1-b.x0)/(b.y1-b.y0)]).sort((a,b)=>a[1]-b[1]); let done=0;
    for(let z=0;z<ord.length;){ const g=[]; let mw=0; while(z<ord.length&&g.length<8){ const w=Math.min(1600,Math.max(48,Math.ceil(ord[z][1]*48/16)*16)); if(g.length&&w>mw*1.35)break; mw=w; g.push(ord[z++][0]); }
      const n=48*mw, x=new Float32Array(g.length*3*n); g.forEach((id,q)=>{ const b=B[id],h=b.y1-b.y0,s=h/48,w=Math.min(mw,Math.round((b.x1-b.x0)/s)), r=Math.max(1,Math.min(3,Math.round(s))); for(let y=0;y<48;y++)for(let u=0;u<w;u++){ let v=0; for(let c=0;c<r;c++)for(let a=0;a<r;a++){ const X=b.x0+(u+(a+.5)/r)*s-.5; v+=sample(P,X,b.y0+(y+(c+.5)/r)*s-.5+k*X); } v=v/(r*r)/127.5-1; for(let c=0;c<3;c++) x[(q*3+c)*n+y*mw+u]=v; } });
      const o=(await rec.run({[rec.inputNames[0]]:new ort.Tensor('float32',x,[g.length,3,48,mw])}))[rec.outputNames[0]], [,T,K]=o.dims;
      g.forEach((id,q)=>{ const b=B[id],s=(b.y1-b.y0)/48; let last=0,ch=[]; for(let t=0;t<T;t++){ let m=0,v=-1; const f=(q*T+t)*K; for(let c=0;c<K;c++) if(o.data[f+c]>v){v=o.data[f+c];m=c;} if(m&&m!==last) ch.push([m>dict.length?' ':dict[m-1],v,b.x0+(t+.5)/T*mw*s]); last=m; } const t=ch.map(c=>c[0]).join(''); if(t.trim()) out.push({t,c:Math.min(...ch.filter(c=>c[0]!==' ').map(c=>c[1])),ch,...b}); });
      done+=g.length; tick&&tick(done/ord.length); await new Promise(r=>setTimeout(r));
    } return out;
  }
  // words of a page, in page pixels after removing the skew: {t text, c lowest letter confidence, x0 x1 y0 y1}
  async function read(P,S,opt={}){ const {k,b}=await boxes(P,S.det,opt.side||1280); return {k,lines:await lines(P,b,k,S.rec,S.dict,opt.tick)}; }
  return {paper,flatten,turn,read};
})();
