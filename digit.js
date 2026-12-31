// Paper ECG photo -> 12-lead signal (mV, 100 Hz). No dependencies: runs in the browser and in Node.
const Digit = (() => {
  const LEADS = ['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
  // rows of the printout: each row is a list of leads that share the width equally
  const LAYOUTS = {
    '3x4r':  { rows: [[0,3,6,9],[1,4,7,10],[2,5,8,11],[1]], sec: 10 },
    '3x4':   { rows: [[0,3,6,9],[1,4,7,10],[2,5,8,11]], sec: 10 },
    '3x4r3': { rows: [[0,3,6,9],[1,4,7,10],[2,5,8,11],[6],[1],[10]], sec: 10 },
    '6x2':   { rows: [[0,6],[1,7],[2,8],[3,9],[4,10],[5,11]], sec: 10 },
    '12x1':  { rows: LEADS.map((_, i) => [i]), sec: 10 }
  };

  // Homography that maps the unit square to a quad [tl,tr,br,bl] of [x,y]
  function homography(q) {
    const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]] = q;
    const dx1=x1-x2, dx2=x3-x2, sx=x0-x1+x2-x3, dy1=y1-y2, dy2=y3-y2, sy=y0-y1+y2-y3;
    const d=dx1*dy2-dx2*dy1, g=(sx*dy2-dx2*sy)/d, h=(dx1*sy-sx*dy1)/d;
    return [x1-x0+g*x1, x3-x0+h*x3, x0, y1-y0+g*y1, y3-y0+h*y3, y0, g, h];
  }
  // img: {data(RGBA), width, height}. Returns flattened planes R,G,B of the quad.
  function rectify(img, quad, W = 2000) {
    const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
    const wq=(len(quad[0],quad[1])+len(quad[3],quad[2]))/2, hq=(len(quad[0],quad[3])+len(quad[1],quad[2]))/2;
    const H=Math.max(60,Math.min(2600,Math.round(W*hq/wq))), m=homography(quad);
    const P=[0,1,2].map(()=>new Float32Array(W*H)), D=img.data, iw=img.width, ih=img.height;
    for (let y=0;y<H;y++) for (let x=0;x<W;x++) {
      const u=(x+.5)/W, v=(y+.5)/H, z=m[6]*u+m[7]*v+1;
      const X=(m[0]*u+m[1]*v+m[2])/z-.5, Y=(m[3]*u+m[4]*v+m[5])/z-.5;
      const xi=Math.floor(X), yi=Math.floor(Y), fx=X-xi, fy=Y-yi, o=y*W+x;
      if (xi<0||yi<0||xi>=iw-1||yi>=ih-1) { P[0][o]=P[1][o]=P[2][o]=255; continue; }
      const i=(yi*iw+xi)*4, j=i+iw*4;
      for (let c=0;c<3;c++) P[c][o]=(D[i+c]*(1-fx)+D[i+4+c]*fx)*(1-fy)+(D[j+c]*(1-fx)+D[j+4+c]*fx)*fy;
    }
    return { P, W, H };
  }
  // Divide out uneven light: local bright level from tiles, interpolated
  function flatten(ch, W, H, tile = 60) {
    const nx=Math.max(2,Math.ceil(W/tile)), ny=Math.max(2,Math.ceil(H/tile)), T=new Float32Array(nx*ny);
    for (let b=0;b<ny;b++) for (let a=0;a<nx;a++) {
      const v=[], x0=Math.floor(a*W/nx), x1=Math.floor((a+1)*W/nx), y0=Math.floor(b*H/ny), y1=Math.floor((b+1)*H/ny);
      for (let y=y0;y<y1;y+=3) for (let x=x0;x<x1;x+=3) v.push(ch[y*W+x]);
      v.sort((p,q)=>p-q); T[b*nx+a]=Math.max(20,v[Math.floor(v.length*.85)]||255);
    }
    const out=new Float32Array(W*H);
    for (let y=0;y<H;y++) {
      const v=Math.min(ny-1,Math.max(0,(y+.5)*ny/H-.5)), b=Math.min(ny-2,Math.floor(v)), fv=v-b;
      for (let x=0;x<W;x++) {
        const u=Math.min(nx-1,Math.max(0,(x+.5)*nx/W-.5)), a=Math.min(nx-2,Math.floor(u)), fu=u-a, i=b*nx+a;
        const g=(T[i]*(1-fu)+T[i+1]*fu)*(1-fv)+(T[i+nx]*(1-fu)+T[i+nx+1]*fu)*fv;
        out[y*W+x]=Math.max(0,Math.min(1,1-ch[y*W+x]/g));           // 0 = paper, 1 = black
      }
    }
    return out;
  }
  // 5 mm period of a grid along one axis, searched around a prior
  function gridPeriod(dark, W, H, axis, prior) {
    const n=axis?H:W, win=Math.min(n,Math.round(prior*9)), other=axis?W:H, bands=4; let best=null;
    const S=[];
    for (let b=0;b<bands;b++) {
      const s=new Float32Array(n), lo=Math.floor(b*other/bands), hi=Math.floor((b+1)*other/bands);
      for (let i=0;i<n;i++) { let t=0; for (let j=lo;j<hi;j+=2) t+=Math.min(.35,dark[axis?i*W+j:j*W+i]); s[i]=t; }
      const k=Math.round(prior*.8), r=new Float32Array(n); let acc=0,c=0;
      for (let i=-k;i<n;i++) { if (i+k<n){acc+=s[i+k];c++;} if (i-k-1>=0){acc-=s[i-k-1];c--;} if (i>=0) r[i]=s[i]-acc/c; }
      S.push(r);
    }
    const mag=(r,o,p)=>{ let a=0,q=0,e=1e-9; for (let i=0;i<win;i++){ const w=.5-.5*Math.cos(2*Math.PI*i/win), v=r[o+i]*w, t=2*Math.PI*i/p; a+=v*Math.cos(t); q+=v*Math.sin(t); e+=v*v; } return Math.hypot(a,q)/Math.sqrt(e*win/2); };
    const res=[], step=Math.max(1,Math.floor((n-win)/3));
    for (let p=prior*.6;p<prior*1.6;p*=1.004) {
      let t=0,c=0; for (const r of S) for (let o=0;o+win<=n;o+=step){ t+=mag(r,o,p)+mag(r,o,p/5); c++; }
      res.push([p,t/c]);
    }
    const med=res.map(r=>r[1]).sort((a,b)=>a-b)[res.length>>1];
    for (const r of res) if (!best||r[1]>best[1]) best=r;
    return { period: best[0], conf: best[1]/(med+1e-6), score: best[1] };
  }

  // Time axis of one row: x -> mm, allowing for leftover perspective. Fits a projective comb to the grid lines.
  function timeAxis(dark, W, y0, y1, mm) {
    const s=new Float32Array(W); for (let x=0;x<W;x++){let t=0;for(let y=y0;y<y1;y+=2)t+=Math.min(.35,dark[y*W+x]);s[x]=t;}
    const k=Math.round(mm*4), r=new Float32Array(W); let acc=0,c=0,en=1e-9;
    for (let i=-k;i<W;i++){ if(i+k<W){acc+=s[i+k];c++;} if(i-k-1>=0){acc-=s[i-k-1];c--;} if(i>=0) r[i]=s[i]-acc/c; }
    const q=[...r].map(Math.abs).sort((a,b)=>a-b)[Math.floor(W*.95)]||1; for(let i=0;i<W;i++){r[i]=Math.max(-q,Math.min(q,r[i]));en+=r[i]*r[i];}
    let best=[0,0,1]; const total=W/mm/5, step=W>1200?2:1;
    const test=(a,f)=>{ const N=total*f; let A=0,B=0; for(let i=0;i<W;i+=step){ const u=i/W, t=2*Math.PI*N*u*(1+a)/(1+a*u); A+=r[i]*Math.cos(t); B+=r[i]*Math.sin(t); } const v=Math.hypot(A,B)*step/Math.sqrt(en*W/2); if(v>best[0]) best=[v,a,f]; };
    for (let a=-.16;a<=.161;a+=.01) for (let f=.96;f<=1.041;f+=.005) test(a,f);
    const [,a0,f0]=best; for (let a=a0-.008;a<=a0+.0081;a+=.002) for (let f=f0-.004;f<=f0+.0041;f+=.001) test(a,f);
    const [v,a,f]=best, T=W/mm*f; return { ok: v>.25, score: v, T, toMm: x=>{const u=x/W;return T*u*(1+a)/(1+a*u);}, toX: m=>{const z=m/T;return W*z/(1+a-a*z);} };
  }

  // Mark ink blobs too narrow to be a trace (lead names, dust): 1 = small
  function smallBlobs(ink, W, H, th, minW) {
    const seen=new Uint8Array(W*H), small=new Uint8Array(W*H), st=new Int32Array(W*H);
    for (let o=0;o<W*H;o++) {
      if (seen[o]||ink[o]<=th) continue;
      let n=0, k=0, x0=W, x1=0; st[n++]=o; seen[o]=1;
      while (k<n) { const p=st[k++], x=p%W, y=(p-x)/W; if(x<x0)x0=x; if(x>x1)x1=x;
        for (let dy=-1;dy<=1;dy++) for (let dx=-1;dx<=1;dx++) { const X=x+dx, Y=y+dy; if(X<0||Y<0||X>=W||Y>=H) continue; const q=Y*W+X; if(!seen[q]&&ink[q]>th){seen[q]=1;st[n++]=q;} } }
      if (x1-x0<minW) for (let i=0;i<n;i++) small[st[i]]=1;
    }
    return small;
  }

  // Follow one trace through columns x0..x1 near baseline yb. Viterbi over dark runs.
  function follow(ink, W, H, x0, x1, yb, reach, th, thick, small) {
    const lo=Math.max(0,Math.round(yb-reach)), hi=Math.min(H-1,Math.round(yb+reach)), n=x1-x0;
    const cols=new Array(n); let prev=null;
    for (let i=0;i<n;i++) {
      const x=x0+i, runs=[]; let s=-1, w=0;
      for (let y=lo;y<=hi+1;y++) {
        const v=y<=hi?ink[y*W+x]:0;
        if (v>th){ if(s<0){s=y;w=0;} w+=v; }
        else if (s>=0){ if (w>th*1.2) runs.push({a:s,b:y-1,w,c:0,p:null}); s=-1; }
      }
      cols[i]=runs; if (!runs.length) continue;
      for (const r of runs) {
        const mid=(r.a+r.b)/2, home=.35*small[Math.round(mid)*W+x0+i]+.02*Math.max(0,Math.abs(mid-yb)-reach*.25)/thick;
        if (!prev) { r.c=home*4+Math.abs(mid-yb)/thick*.3; continue; }
        let bc=Infinity,bp=null; const gap=i-prev.i;
        for (const q of prev.runs) {
          const jump=Math.max(0,r.a-q.b,q.a-r.b)/thick;
          const c=q.c+(jump<=.7?jump*.2:.3+jump*(gap>3?.5:1))+Math.min(3,(gap-1)*.02);
          if (c<bc){bc=c;bp=q;}
        }
        r.c=bc+home-.05*Math.min(4,(r.b-r.a+1)/thick); r.p=bp;
      }
      prev={i,runs}; for (const r of runs) r.i=i;
    }
    const y=new Float32Array(n).fill(NaN); if (!prev) return { y, found: 0 };
    let r=prev.runs.reduce((a,b)=>b.c<a.c?b:a), k=0; const path=[];
    while (r) { path.push(r); r=r.p; k++; }
    const mids=path.map(r=>(r.a+r.b)/2).sort((a,b)=>a-b), base=mids[mids.length>>1]??yb;
    // Undo the pen width: shrink both edges of the stroke sideways, then keep the edge farther from baseline
    const U=new Float32Array(n).fill(NaN), L=new Float32Array(n).fill(NaN), e=Math.max(1,Math.round(thick*.45));
    for (const r of path) { U[r.i]=r.a; L[r.i]=r.b; }
    for (const r of path) {
      let u=-1, d=1e9; for (let j=Math.max(0,r.i-e);j<=Math.min(n-1,r.i+e);j++) if (!isNaN(U[j])) { u=Math.max(u,U[j]); d=Math.min(d,L[j]); }
      const up=base-(u+thick/2), dn=(d-thick/2)-base, m=(r.a+r.b)/2;
      y[r.i]= r.b-r.a+1<=thick*1.6 ? m : (up>=dn ? Math.min(u+thick/2,r.b) : Math.max(d-thick/2,r.a));
    }
    return { y, found: k/n };
  }
  function fill(y) {                                                 // linear gaps
    let last=-1; const n=y.length;
    for (let i=0;i<n;i++) if (!isNaN(y[i])) { if (last<0) y.fill(y[i],0,i); else for (let j=last+1;j<i;j++) y[j]=y[last]+(y[i]-y[last])*(j-last)/(i-last); last=i; }
    if (last>=0) y.fill(y[last],last+1); return last>=0;
  }

  function run(img, quad, opt = {}) {
    const lay=LAYOUTS[opt.layout||'3x4r'], speed=opt.speed||25, gain=opt.gain||10;
    const { P, W, H } = rectify(img, quad, opt.W||2000);
    const mean=P.map(p=>{let s=0,c=0;for(let i=0;i<p.length;i+=17){s+=p[i];c++;}return s/c;});
    const hiC=mean.indexOf(Math.max(...mean)), loC=mean.indexOf(Math.min(...mean));
    const ink=flatten(P[hiC],W,H), gridD=hiC===loC?ink:flatten(P[loC],W,H);
    // px per mm: prior from the layout, refined on the grid
    const priorX=W/(lay.sec*25)*5;
    let gx=gridPeriod(gridD,W,H,0,priorX), okX=gx.conf>1.6;
    const mmx=(okX?gx.period:priorX)/5;
    let gy=gridPeriod(gridD,W,H,1,mmx*5), okY=gy.conf>1.6&&Math.abs(gy.period/(mmx*5)-1)<.35;
    const mmy=(okY?gy.period:mmx*5)/5;
    // ink threshold from the darkest strokes
    const smp=[]; for (let i=0;i<ink.length;i+=7) smp.push(ink[i]); smp.sort((a,b)=>a-b);
    const top=smp[Math.floor(smp.length*.995)], th=Math.max(.16,top*.5);
    // stroke thickness = common vertical run length
    const hist=new Uint32Array(30); for (let x=0;x<W;x+=5){let r=0;for(let y=0;y<H;y++){if(ink[y*W+x]>th)r++;else{if(r>1&&r<30)hist[r]++;r=0;}}}
    let thick=3,mx=0; hist.forEach((v,i)=>{if(v>mx){mx=v;thick=i;}}); thick=Math.max(2,Math.min(thick,mmx*1.2));
    const small=smallBlobs(ink,W,H,th,mmx*4);
    const R=lay.rows.length, rowH=H/R, pxs=mmx*speed, sig=[], mask=[], trace=[], axes=[]; let quality=0, qn=0;
    for (let l=0;l<12;l++){sig.push(new Float32Array(1000));mask.push(new Float32Array(1000));}
    // baselines: strongest smoothed ink line near each expected row centre
    const prof=new Float32Array(H); for (let y=0;y<H;y++){let t=0;for(let x=0;x<W;x+=2)if(ink[y*W+x]>th)t++;prof[y]=t;}
    const sm=new Float32Array(H), k=Math.max(2,Math.round(mmy*1.5)); for (let y=0;y<H;y++){let t=0;for(let j=-k;j<=k;j++)t+=prof[Math.min(H-1,Math.max(0,y+j))]*(k+1-Math.abs(j));sm[y]=t;}
    lay.rows.forEach((row,ri)=>{
      const c=(ri+.5)*rowH; let yb=c,bv=-1;
      for (let y=Math.max(0,Math.round(c-rowH*.5));y<Math.min(H,c+rowH*.5);y++){const v=sm[y]*(1-.6*Math.abs(y-c)/rowH);if(v>bv){bv=v;yb=y;}}
      const ya=Math.max(0,Math.round(yb-rowH/2)), yz=Math.min(H,Math.round(yb+rowH/2));
      let ax=timeAxis(gridD,W,ya,yz,mmx); axes.push(ax.score); if(!ax.ok||!okX) ax={T:W/mmx,toMm:x=>x/mmx,toX:m=>m*mmx};
      row.forEach((lead,ci)=>{
        const x0=Math.round(ax.toX(ax.T*ci/row.length)), x1=Math.min(W,Math.round(ax.toX(ax.T*(ci+1)/row.length))), mm0=ax.T*ci/row.length;
        const f=follow(ink,W,H,x0,x1,yb,Math.max(rowH*.95,mmy*12),th,thick,small); if(!fill(f.y)) return;
        quality+=f.found; qn++; trace.push({lead,x0,y:f.y});
        const s=[...f.y].sort((a,b)=>a-b), med=s[s.length>>1];
        const max=Math.round(1000/row.length), N=Math.min(max,Math.floor(ax.T/row.length/speed*100)), t0=ci*max;
        if (row.length===1&&row!==lay.rows[0]&&R<12) { mask[lead].fill(0); sig[lead].fill(0); }
        for (let i=0;i<N;i++) {                                       // area sample to 100 Hz, keep the peak
          const a=ax.toX(mm0+i*speed/100)-x0, b=ax.toX(mm0+(i+1)*speed/100)-x0; let v=0,c=0,e=0;
          for (let j=Math.max(0,Math.floor(a));j<=Math.min(f.y.length-1,Math.ceil(b)-1);j++){const d=med-f.y[j];v+=d;c++;if(Math.abs(d)>Math.abs(e))e=d;}
          const m=c?v/c:0; sig[lead][t0+i]=(Math.abs(e)>mmy*3?e*.5+m*.5:m)/mmy/gain; mask[lead][t0+i]=1;
        }
      });
    });
    return { sig, mask, trace, W, H, P, mmx, mmy, gridOk: okX, gridConf:[gx.conf,gy.conf], axes, quality: qn?quality/qn:0, sec: W/pxs };
  }

  // Default frame: extent of the ink that looks like traces
  function autoQuad(img) {
    const w=img.width,h=img.height,s=Math.max(1,Math.round(w/500)),W=Math.floor(w/s),H=Math.floor(h/s),D=img.data,p=[0,1,2].map(()=>new Float32Array(W*H));
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)for(let c=0;c<3;c++){let m=255;for(let j=0;j<s;j++)for(let i=0;i<s;i++)m=Math.min(m,D[((y*s+j)*w+x*s+i)*4+c]);p[c][y*W+x]=m;}
    const mean=p.map(q=>q.reduce((a,b)=>a+b,0)/q.length), ink=flatten(p[mean.indexOf(Math.max(...mean))],W,H,25);
    const smp=[...ink].sort((a,b)=>a-b), th=Math.max(.2,smp[Math.floor(smp.length*.985)]*.6), cx=new Float32Array(W), ry=new Float32Array(H);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(ink[y*W+x]>th){cx[x]++;ry[y]++;}
    const ext=(a,min)=>{let i=0,j=a.length-1;while(i<j&&a[i]<min)i++;while(j>i&&a[j]<min)j--;return[i,j];};
    const [x0,x1]=ext(cx,2), [y0,y1]=ext(ry,W*.08), py=(y1-y0)*.12;
    if (x1-x0<W*.4||y1-y0<H*.2) return [[w*.04,h*.1],[w*.96,h*.1],[w*.96,h*.95],[w*.04,h*.95]];
    const a=x0*s,b=(x1+1)*s,c=Math.max(0,(y0-py)*s),d=Math.min(h,(y1+py)*s); return [[a,c],[b,c],[b,d],[a,d]];
  }

  // Heart rate, regularity and axis from the digitised signal
  function measure(sig, mask) {
    let best=-1,n=0; [1,10,6,0,7,8,9,11,2,3,4,5].forEach(l=>{const c=mask[l].reduce((a,b)=>a+b,0);if(c>n+20){n=c;best=l;}});
    const use=mask.map((m,l)=>[l,m.indexOf(1),m.reduce((a,b)=>a+b,0)]).filter(u=>u[1]>=0);
    // slope energy pooled over every lead visible at that instant
    const E=new Float32Array(1000), C=new Float32Array(1000);
    for (const [l,s,c] of use) { const d=[]; for(let i=s+1;i<s+c-1;i++) d.push(Math.abs(sig[l][i+1]-sig[l][i-1])); const q=[...d].sort((a,b)=>a-b)[Math.floor(d.length*.98)]||1; if (q<.04) continue; d.forEach((v,i)=>{E[s+1+i]+=Math.min(1.5,v/q);C[s+1+i]++;}); }
    const F=new Float32Array(1000); for(let i=0;i<1000;i++){let t=0;for(let j=-4;j<=4;j++){const k=i+j;if(k>=0&&k<1000&&C[k])t+=E[k]/C[k];}F[i]=t/9;}
    const s=[...F].filter((_,i)=>C[i]).sort((a,b)=>a-b), th=(s[Math.floor(s.length*.98)]||0)*.45, pk=[];
    for(let i=2;i<998;i++) if(F[i]>th&&F[i]>=F[i-1]&&F[i]>F[i+1]){ const p=pk[pk.length-1]; if(p!==undefined&&i-p<25){if(F[i]>F[p])pk[pk.length-1]=i;} else pk.push(i); }
    const rr=pk.slice(1).map((v,i)=>v-pk[i]), sr=[...rr].sort((a,b)=>a-b), med=sr[sr.length>>1];
    const hr=rr.length>1?Math.round(6000*rr.length/(pk[pk.length-1]-pk[0])):null;
    const irr=rr.length>3?Math.sqrt(rr.slice(1).reduce((a,v,i)=>a+(v-rr[i])**2,0)/(rr.length-1))/med:null;
    const net=l=>{ const v=[]; for(const p of pk){ let a=9,b=-9,ok=1; const w=[]; for(let i=p-7;i<=p+7;i++){ if(i<0||i>999||!mask[l][i]){ok=0;break;} w.push(sig[l][i]); } if(!ok)continue; const z=(w[0]+w[1]+w[14]+w[13])/4; w.forEach(x=>{a=Math.min(a,x-z);b=Math.max(b,x-z);}); v.push(a+b);} v.sort((x,y)=>x-y); return v.length?v[v.length>>1]:null; };
    const I=net(0), F2=net(5); let axis=null; if(I!==null&&F2!==null&&Math.hypot(I,F2)>.15) axis=Math.round(Math.atan2(F2*2/Math.sqrt(3),I)*180/Math.PI);
    return { hr, irr, axis, beats: pk };
  }
  return { LEADS, LAYOUTS, run, rectify, autoQuad, measure };
})();
if (typeof module!=='undefined') module.exports=Digit;
