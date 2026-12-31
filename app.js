{
const $=id=>document.getElementById(id), bn=n=>Number(n).toLocaleString('bn-BD'), pc=p=>bn(Math.round(p*100))+'%';
const el=(t,c,x)=>{const e=document.createElement(t); if(c)e.className=c; if(x!==undefined)e.textContent=x; return e;};
let mode='ecg', src=null, quad=null, rep='', job=0;
const TXT={
 ecg:{step:'কাগজের ইসিজির ছবি দিন',drop:'১২ লিডের পুরো কাগজ, সোজা উপর থেকে, ভালো আলোয় তোলা ছবি।',help:'লাল চারটি বিন্দু টেনে ইসিজি রেখার চার কোণে বসান: বাঁয়ে প্রথম লিড যেখানে শুরু (চারকোনা দাগের ঠিক পরে), ডানে রেখা যেখানে শেষ।'},
 cxr:{step:'বুকের এক্স-রের ছবি দিন',drop:'সামনের দিকের (PA বা AP) বুকের এক্স-রে। ফিল্ম হলে আলোর সামনে ধরে তুলুন।',help:'লাল চারটি বিন্দু টেনে ফিল্মের চার কোণে বসান, যেন শুধু বুকের অংশ থাকে।'}};

// ---- names and short clinical notes ----
const ECG={
 AMI:['Anterior MI pattern','সামনের দেয়ালে হার্ট অ্যাটাকের চিহ্ন','নতুন না পুরনো তা এই ছবি থেকে বলা যায় না। ব্যথা থাকলে জরুরি: V1–V4 এর ST দেখুন, ট্রোপোনিন ও আগের ইসিজির সাথে মেলান।',1],
 IMI:['Inferior MI pattern','নিচের দেয়ালে হার্ট অ্যাটাকের চিহ্ন','II, III, aVF এর Q ও ST দেখুন। ব্যথা থাকলে ডান দিকের লিড (V4R) ও ট্রোপোনিন করুন।',1],
 LMI:['Lateral MI pattern','পাশের দেয়ালে হার্ট অ্যাটাকের চিহ্ন','I, aVL, V5–V6 দেখুন।',1],
 ISC:['Ischaemic ST-T change','হার্টে রক্ত কম যাওয়ার (ইস্কেমিয়া) চিহ্ন','ST নামা বা T উল্টানো মিলিয়ে দেখুন। উপসর্গ থাকলে বারবার ইসিজি ও ট্রোপোনিন।',1],
 NST:['Non-specific ST-T change','অনির্দিষ্ট ST-T পরিবর্তন','একা দেখে রোগ বলা যায় না। ইলেক্ট্রোলাইট, ওষুধ ও উপসর্গ মিলিয়ে দেখুন।',0],
 AFIB:['Atrial fibrillation / flutter','এট্রিয়াল ফিব্রিলেশন বা ফ্লাটার','P তরঙ্গ নেই ও RR অনিয়মিত কি না দেখুন। স্ট্রোকের ঝুঁকি (CHA₂DS₂-VASc) হিসাব করুন।',1],
 STACH:['Sinus tachycardia','সাইনাস ট্যাকিকার্ডিয়া (দ্রুত গতি)','জ্বর, ব্যথা, রক্তশূন্যতা, পানিশূন্যতা, থাইরয়েড খুঁজুন।',0],
 SBRAD:['Sinus bradycardia','সাইনাস ব্র্যাডিকার্ডিয়া (ধীর গতি)','খেলোয়াড় বা বিটা-ব্লকারে স্বাভাবিক হতে পারে। মাথা ঘোরা বা অজ্ঞান হলে জরুরি।',0],
 PVC:['Ventricular ectopics (PVC)','ভেন্ট্রিকুলার এক্টোপিক','চওড়া, আগে আসা বিট খুঁজুন।',0],
 PAC:['Atrial ectopics (PAC)','এট্রিয়াল এক্টোপিক','সরু, আগে আসা বিট খুঁজুন।',0],
 PACE:['Paced rhythm','পেসমেকারের রিদম','পেসিং স্পাইক দেখুন। পেসড রিদমে অন্য ফলগুলো নির্ভরযোগ্য নয়।',0],
 LBBB:['Left bundle branch block','লেফট বান্ডল ব্রাঞ্চ ব্লক','QRS ≥ ১২০ ms নিশ্চিত করুন। বুকে ব্যথাসহ নতুন LBBB জরুরি।',1],
 RBBB:['Right bundle branch block','রাইট বান্ডল ব্রাঞ্চ ব্লক','V1 এ rSR′, QRS ≥ ১২০ ms দেখুন।',0],
 IRBBB:['Incomplete RBBB','অসম্পূর্ণ রাইট বান্ডল ব্লক','অনেক সুস্থ মানুষেও থাকে।',0],
 LAFB:['Left anterior fascicular block','লেফট অ্যান্টেরিয়র ফ্যাসিকুলার ব্লক','এক্সিস বাঁয়ে সরা (−৪৫° বা আরও) কি না দেখুন।',0],
 AVB1:['First-degree AV block','ফার্স্ট ডিগ্রি AV ব্লক','PR > ২০০ ms (৫ ছোট ঘর) মেপে দেখুন।',0],
 LVH:['Left ventricular hypertrophy','বাম নিলয় মোটা (LVH)','S V1 + R V5/V6 > ৩৫ mm মেপে দেখুন। রক্তচাপ মাপুন, ইকো ভাবুন।',0]};
const CXR={
 Cardiomegaly:['Cardiomegaly','হার্ট বড়','PA ফিল্মে CTR > ০.৫ মেপে দেখুন। AP ফিল্মে হার্ট এমনিতেই বড় দেখায়।'],
 Effusion:['Pleural effusion','ফুসফুসের পর্দায় পানি','কস্টোফ্রেনিক কোণ ভোঁতা কি না দেখুন। আল্ট্রাসাউন্ডে নিশ্চিত করুন।'],
 Consolidation:['Consolidation','কনসোলিডেশন (নিউমোনিয়া হতে পারে)','জ্বর-কাশি মিলিয়ে দেখুন। উপরের অংশে হলে বা দীর্ঘ কাশিতে কফে যক্ষ্মা পরীক্ষা (GeneXpert) করুন।'],
 'Lung Opacity':['Lung opacity','ফুসফুসে সাদা ছায়া','সংক্রমণ, যক্ষ্মা, পানি বা টিউমার, সবই হতে পারে।'],
 Pleural_Thickening:['Pleural thickening','প্লুরা মোটা','পুরনো যক্ষ্মা বা সংক্রমণের দাগ হতে পারে।'],
 Nodule:['Nodule / mass','গোটা বা চাকা','সিটি স্ক্যান ও আগের ফিল্মের সাথে তুলনা দরকার।'],
 Fibrosis:['Fibrosis','ফাইব্রোসিস (দাগ)','উপরের অংশে হলে পুরনো যক্ষ্মার কথা ভাবুন।']};

// ---- at most three findings: drop the vaguer twin of a finding, then keep the most important ----
const TWIN={ecg:{IRBBB:['RBBB'],NST:['ISC','MI'],LAFB:['LBBB']},cxr:{'Lung Opacity':['Consolidation','Effusion','Nodule'],Pleural_Thickening:['Effusion'],Fibrosis:['Consolidation']}};
// one card for infarction, naming every wall involved
function joinMI(hit){
  const w={AMI:['Anterior','সামনের'],IMI:['Inferior','নিচের'],LMI:['Lateral','পাশের']}, m=hit.filter(h=>w[h[0]]).sort((a,b)=>b[1]-a[1]); if(!m.length) return hit;
  ECG.MI=[m.map(h=>w[h[0]][0]).join(' + ')+' MI pattern',m.map(h=>w[h[0]][1]).join(', ')+' দেয়ালে হার্ট অ্যাটাকের চিহ্ন',m.length>1?'নতুন না পুরনো তা এই ছবি থেকে বলা যায় না। ব্যথা থাকলে জরুরি: ST দেখুন, ট্রোপোনিন ও আগের ইসিজির সাথে মেলান।':ECG[m[0][0]][2],1];
  return [['MI',m[0][1]],...hit.filter(h=>!w[h[0]])];
}
function top3(hit,urgent){
  const has=(k,c)=>hit.some(h=>h[0]===k&&h[1]>=Math.min(c,.8)), keep=hit.filter(([k,c])=>!(TWIN[mode][k]||[]).some(t=>has(t,c)));
  // urgent findings get a place first, even when only suspected; the three are then shown by strength
  const rank=h=>(urgent(h[0])?2:0)+(h[1]>=.8?1:0);
  return keep.sort((a,b)=>rank(b)-rank(a)||b[1]-a[1]).slice(0,3).sort((a,b)=>b[1]-a[1]);
}
function more(n){ return el('p','hint',`আরও ${bn(n)}টি কম গুরুত্বপূর্ণ বা একই ধরনের ইঙ্গিত ছিল, তালিকায় দেখানো হয়নি।`); }

// ---- models, fetched once, with real progress ----
const cache={}; let cfg=null;
async function bytes(url,size,tick){ const r=await fetch(url); if(!r.ok) throw Error(url+' '+r.status); if(!r.body) return new Uint8Array(await r.arrayBuffer());
  const rd=r.body.getReader(), parts=[]; let n=0; for(;;){const{done,value}=await rd.read(); if(done)break; parts.push(value); n+=value.length; tick(Math.min(1,n/size));}
  const o=new Uint8Array(n); let k=0; for(const p of parts){o.set(p,k);k+=p.length;} return o; }
async function model(name){
  if(!cfg) cfg=await (await fetch('config.json')).json();
  if(cache[name]) return cache[name];
  const bar=$('pg'), sz=cfg.sizes, tot=(cache.wasm?0:sz.wasm)+sz[name]; let a=0,b=0; const t=()=>{if(bar)bar.value=(a+b)/tot;};
  const [w,m]=await Promise.all([cache.wasm||bytes('ort-wasm-simd-threaded.wasm',sz.wasm,x=>{a=x*sz.wasm;t();}), bytes(cfg.files[name],sz[name],x=>{b=x*sz[name];t();})]);
  if(!cache.wasm){ cache.wasm=w; ort.env.wasm.wasmBinary=w.buffer; ort.env.wasm.numThreads=1; ort.env.wasm.wasmPaths=new URL('./',document.baseURI).href; }
  return cache[name]=await ort.InferenceSession.create(m,{executionProviders:['wasm']});
}
const sig=x=>1/(1+Math.exp(-x)), paint=()=>new Promise(r=>setTimeout(r,60));

// ---- picking and framing the photo ----
function show(){
  const c=$('cv'); c.width=src.width; c.height=src.height; c.getContext('2d').drawImage(src,0,0);
  $('drop').hidden=true; $('work').hidden=false; $('opts').hidden=mode!=='ecg'; $('help').textContent=TXT[mode].help;
  document.querySelectorAll('.hd').forEach(h=>h.remove());
  quad.forEach((p,i)=>{ const h=el('button','hd'); h.setAttribute('aria-label',['উপর-বাঁ','উপর-ডান','নিচ-ডান','নিচ-বাঁ'][i]+' কোণ'); 
    const set=(x,y)=>{p[0]=Math.max(0,Math.min(src.width,x));p[1]=Math.max(0,Math.min(src.height,y));place();};
    h.onpointerdown=e=>{h.setPointerCapture(e.pointerId);e.preventDefault();h.focus();};
    h.onpointermove=e=>{ if(!h.hasPointerCapture(e.pointerId))return; const r=c.getBoundingClientRect(); set((e.clientX-r.left)/r.width*src.width,(e.clientY-r.top)/r.height*src.height); };
    h.onkeydown=e=>{ const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]; if(d){e.preventDefault();const s=src.width/300;set(p[0]+d[0]*s,p[1]+d[1]*s);} };
    $('stage').append(h); });
  place();
}
function place(){
  document.querySelectorAll('.hd').forEach((h,i)=>{h.style.left=quad[i][0]/src.width*100+'%';h.style.top=quad[i][1]/src.height*100+'%';});
  const o=$('ov'); o.setAttribute('viewBox',`0 0 ${src.width} ${src.height}`); const at=(u,v)=>{const l=(a,b,t)=>a+(b-a)*t; return [l(l(quad[0][0],quad[1][0],u),l(quad[3][0],quad[2][0],u),v),l(l(quad[0][1],quad[1][1],u),l(quad[3][1],quad[2][1],u),v)];};
  let g=''; if(mode==='ecg'){ const rows=Digit.LAYOUTS[$('lay').value].rows; rows.forEach((r,i)=>{ if(i) g+=`M${at(0,i/rows.length)}L${at(1,i/rows.length)}`; r.forEach((_,j)=>{if(j)g+=`M${at(j/r.length,i/rows.length)}L${at(j/r.length,(i+1)/rows.length)}`;}); }); }
  o.innerHTML=`<path d="M${quad.join('L')}Z" fill="none" stroke="#c3163a" stroke-width="2.5" vector-effect="non-scaling-stroke"/><path d="${g}" fill="none" stroke="#c3163a" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="6 5" vector-effect="non-scaling-stroke"/>`;
}
function take(img,q){
  const s=Math.min(1,2800/Math.max(img.width,img.height)), c=el('canvas'); c.width=Math.round(img.width*s); c.height=Math.round(img.height*s); c.getContext('2d',{willReadFrequently:true}).drawImage(img,0,0,c.width,c.height); src=c;
  frame(q&&q.map(p=>[p[0]*s,p[1]*s])); $('out').replaceChildren();
}
function frame(q){ const w=src.width,h=src.height; quad=q||(mode==='ecg'?Digit.autoQuad(px()):[[0,0],[w,0],[w,h],[0,h]]); show(); }
const px=()=>src.getContext('2d').getImageData(0,0,src.width,src.height);
function load(url,q){ return new Promise((ok,no)=>{const i=new Image(); i.onload=()=>{try{take(i,q);ok();}catch(e){no(e);}}; i.onerror=()=>no(Error('img')); i.src=url;}); }
const say=(t,red)=>$('out').replaceChildren(el('div','note'+(red?' r':''),t));
async function file(f){ if(!f) return; const u=URL.createObjectURL(f); try{await load(u);}catch{say('ছবিটি খোলা গেল না। JPG বা PNG ছবি দিয়ে আবার চেষ্টা করুন।',1);} URL.revokeObjectURL(u); }

// ---- results ----
function finding(tag,info,p,strong,note){ const f=el(tag,'f'), t=el('div','t'); t.append(el('span','n',info[1]),el('span','',strong?'সম্ভাবনা বেশি':'সন্দেহ')); const b=el('div','bar'), i=el('i'); i.style.width=Math.round(p*100)+'%'; b.append(i); f.append(t,el('small','',info[0]),b,el('small','',note||info[2])); return f; }
// score on a common scale: 0.5 = suspicion threshold, 0.8 = strong threshold
const scale=(p,[lo,hi])=>p<lo?.5*p/lo:p<hi?.5+.3*(p-lo)/(hi-lo):.8+.2*(p-hi)/(1-hi+1e-6);
function others(list){ const d=el('details'); d.append(el('summary','','যা যা খোঁজা হয়েছে কিন্তু পাওয়া যায়নি')); d.append(el('p','hint',list.map(x=>x[0]).join(', ')||'নেই')); return d; }
function copyBtn(){ const b=el('button','b s','রিপোর্ট কপি করুন'); b.onclick=()=>navigator.clipboard.writeText(rep).then(()=>b.textContent='কপি হয়েছে',()=>b.textContent='কপি করা গেল না'); return b; }

async function runECG(my){
  const r=Digit.run(px(),quad,{layout:$('lay').value,speed:+$('spd').value,gain:+$('gain').value}), m=Digit.measure(r.sig,r.mask);
  const s=await model('ecg'); if(my!==job) return;
  const x=new Float32Array(12000), k=new Float32Array(12000);
  for(let l=0;l<12;l++){ const v=[]; for(let i=0;i<1000;i++) if(r.mask[l][i]) v.push(r.sig[l][i]); v.sort((a,b)=>a-b); const med=v[(v.length-1)>>1]||0; for(let i=0;i<1000;i++) if(r.mask[l][i]){ k[l*1000+i]=1; x[l*1000+i]=2*Math.max(-4,Math.min(4,r.sig[l][i]-med)); } }
  const o=await s.run({x:new ort.Tensor('float32',x,[1,12,1000]),m:new ort.Tensor('float32',k,[1,12,1000])}); if(my!==job) return;
  const P=[...o.logit.data].map(sig), out=$('out'), miss=[]; let norm=0, hit=[];
  cfg.ecg.labels.forEach((n,i)=>{ if(n==='NORM'){norm=scale(P[i],cfg.ecg.thr[i]);return;} if(!ECG[n]) return; const c=scale(P[i],cfg.ecg.thr[i]); (c>=.5?hit:miss).push([n,c]); });
  hit=joinMI(hit); const all=hit.length; hit=top3(hit,n=>ECG[n][3]); const strong=hit.filter(h=>h[1]>=.8), weak=hit.filter(h=>h[1]<.8);
  const bad=!r.gridOk||r.quality<.85||m.beats.length<3;
  out.replaceChildren();
  const head=strong.length?ECG[strong[0][0]][1]+(strong.length>1?` ও আরও ${bn(strong.length-1)}টি`:''):weak.length?'নিশ্চিত কিছু নয়, সন্দেহ আছে':norm>=.5?'বড় কোনো অস্বাভাবিকতা ধরা পড়েনি':'পরিষ্কার সিদ্ধান্ত দেওয়া যাচ্ছে না';
  out.append(el('h2','',head));
  if(bad) out.append(el('div','note r','ছবিটি ভালোভাবে পড়া যায়নি, তাই এই ফল ভরসা করবেন না। চার কোণ ও লিড সাজানো ঠিক করে, বা সোজা করে নতুন ছবি তুলে আবার দিন।'));
  if(strong.concat(weak).some(h=>ECG[h[0]][3])) out.append(el('div','note r','বুকে ব্যথা, শ্বাসকষ্ট, ঘাম বা অজ্ঞান হওয়ার লক্ষণ থাকলে এখনই হাসপাতালে যান।'));
  const ax=m.axis===null?'–':bn(m.axis)+'°', axn=m.axis===null?'এক্সিস':m.axis<-30?'এক্সিস, বাঁয়ে সরা':m.axis>90?'এক্সিস, ডানে সরা':'এক্সিস, স্বাভাবিক';
  const N=el('div','nums'); [[m.hr===null?'–':bn(m.hr),'হার্ট রেট / মিনিট'],[m.irr===null?'–':m.irr>.15?'অনিয়মিত মনে হচ্ছে':'নিয়মিত','ছন্দ'],[ax,axn]].forEach(([a,b])=>{const d=el('div');d.append(el('b','',a),el('span','',b));N.append(d);}); out.append(N);
  hit.forEach(([n,c])=>out.append(finding('div',ECG[n],c,c>=.8))); if(all>hit.length) out.append(more(all-hit.length));
  out.append(others(miss.map(x=>ECG[x[0]])),el('div','note','এই অ্যাপ লম্বা QT, WPW, ব্রুগাডা, সেকেন্ড ও থার্ড ডিগ্রি ব্লক, VT এবং ইলেক্ট্রোলাইটের সমস্যা খোঁজে না। হার্ট অ্যাটাকের চিহ্ন প্রতি ৫ জনে প্রায় ১ জনে বাদ পড়তে পারে।'));
  out.append(el('h3','','ছবি থেকে যে রেখা পড়া হয়েছে'),el('p','hint','লাল রেখা কালো দাগের উপর না বসলে কোণ ঠিক করে আবার চালান।'));
  const c=el('canvas'); c.width=r.W; c.height=r.H; c.style.cssText='width:100%;border-radius:8px'; const g=c.getContext('2d'), im=g.createImageData(r.W,r.H); for(let i=0;i<r.W*r.H;i++){for(let j=0;j<3;j++)im.data[i*4+j]=r.P[j][i];im.data[i*4+3]=255;} g.putImageData(im,0,0);
  g.strokeStyle='#e00030'; g.lineWidth=3; r.trace.forEach(t=>{g.beginPath();t.y.forEach((y,i)=>i?g.lineTo(t.x0+i,y):g.moveTo(t.x0,y));g.stroke();}); out.append(c);
  rep=['ECG (AI-assisted, needs physician review)',`Rate: ${m.hr??'-'} /min, ${m.irr===null?'':m.irr>.15?'irregular':'regular'}, axis: ${m.axis??'-'}°`,...hit.map(([n,c])=>`${c>=.8?'Likely':'Possible'}: ${ECG[n][0]}`),hit.length?'':'No major abnormality flagged'].filter(Boolean).join('\n');
  const w=el('div','row'); w.append(copyBtn()); out.append(w);
}

async function runCXR(my){
  const D=px(), R=Digit.rectify(D,quad,512); let sat=0; const n=R.W*R.H, G=new Float32Array(n);
  for(let i=0;i<n;i++){ const a=R.P[0][i],b=R.P[1][i],c=R.P[2][i]; sat+=Math.max(a,b,c)-Math.min(a,b,c); G[i]=.299*a+.587*b+.114*c; }
  sat/=n;
  const s=await model('cxr'); if(my!==job) return;
  const side=Math.min(R.W,R.H), ox=(R.W-side)>>1, oy=(R.H-side)>>1, x=new Float32Array(224*224);
  for(let y=0;y<224;y++) for(let u=0;u<224;u++){ const x0=Math.floor(u*side/224),x1=Math.max(x0+1,Math.ceil((u+1)*side/224)),y0=Math.floor(y*side/224),y1=Math.max(y0+1,Math.ceil((y+1)*side/224)); let t=0,c=0; for(let b=y0;b<y1&&b<side;b++) for(let a=x0;a<x1&&a<side;a++){t+=G[(b+oy)*R.W+a+ox];c++;} x[y*224+u]=(t/c/255*2-1)*1024; }
  const o=await s.run({x:new ort.Tensor('float32',x,[1,1,224,224])}); if(my!==job) return;
  const P=[...o.logit.data].map(sig), cam=o.cam.data, nm=cfg.cxr.labels, miss=[], out=$('out'); let hit=[]; out.replaceChildren();
  Object.keys(CXR).forEach(k=>{ let i=nm.indexOf(k); let c=scale(P[i],cfg.cxr.thr[k]); if(k==='Nodule'){const j=nm.indexOf('Mass'),d=scale(P[j],cfg.cxr.thr.Mass); if(d>c){c=d;i=j;}} (c>=.5?hit:miss).push([k,c,i]); });
  const all=hit.length; hit=top3(hit,()=>0); const strong=hit.filter(h=>h[1]>=.8);
  out.append(el('h2','',strong.length?CXR[strong[0][0]][1]+(strong.length>1?` ও আরও ${bn(strong.length-1)}টি`:''):hit.length?'নিশ্চিত কিছু নয়, সন্দেহ আছে':'বড় কোনো অস্বাভাবিকতা ধরা পড়েনি'));
  if(sat>30) out.append(el('div','note r','এটি বুকের এক্স-রে বলে মনে হচ্ছে না, বা ছবিতে রঙ বেশি। ফল ভরসা করবেন না।'));
  const c=el('canvas'); c.width=c.height=side; c.style.cssText='width:100%;max-width:460px;border-radius:8px;display:block'; const g=c.getContext('2d');
  const draw=i=>{ const im=g.createImageData(side,side); let mx=1e-6; if(i>=0) for(let k=0;k<49;k++) mx=Math.max(mx,cam[i*49+k]);
    for(let y=0;y<side;y++) for(let u=0;u<side;u++){ const v=G[(y+oy)*R.W+u+ox], q=(y*side+u)*4; let h=0; if(i>=0){ const a=Math.max(0,Math.min(5.999,(u+.5)*7/side-.5)),b=Math.max(0,Math.min(5.999,(y+.5)*7/side-.5)),A=a|0,B=b|0,f=a-A,e=b-B,z=(r,s)=>cam[i*49+r*7+s]; h=Math.max(0,Math.min(1,((z(B,A)*(1-f)+z(B,A+1)*f)*(1-e)+(z(B+1,A)*(1-f)+z(B+1,A+1)*f)*e)/mx)); h=Math.max(0,h-.35)/.65*.6; }
      im.data[q]=v*(1-h)+255*h; im.data[q+1]=v*(1-h)+40*h; im.data[q+2]=v*(1-h)+70*h; im.data[q+3]=255; } g.putImageData(im,0,0); };
  draw(hit.length?hit[0][2]:-1); out.append(c); if(hit.length) out.append(el('p','hint','লাল অংশ: মডেল যেখানে দেখে সিদ্ধান্ত নিয়েছে। অন্য ফলের জায়গা দেখতে সেটিতে চাপুন।'));
  const bs=hit.map(([k,v,i],j)=>{ const f=finding('button',CXR[k],v,v>=.8); f.setAttribute('aria-pressed',j===0); f.onclick=()=>{bs.forEach(b=>b.setAttribute('aria-pressed',b===f));draw(i);}; return f; }); out.append(...bs); if(all>hit.length) out.append(more(all-hit.length));
  out.append(el('div','note','এই অ্যাপ নিউমোথোরাক্স (ফুসফুসের বাইরে বাতাস), ফুসফুসে পানি জমা, হাড় ভাঙা ও ছোট ক্যান্সার ধরে না, আর যক্ষ্মা আলাদা করে চেনে না। হঠাৎ শ্বাসকষ্ট হলে এখনই হাসপাতালে যান। দুই সপ্তাহের বেশি কাশি থাকলে ফল যাই হোক কফ পরীক্ষা করান।'), others(miss.map(x=>CXR[x[0]])));
  rep=['Chest X-ray (AI-assisted, needs physician review)',...hit.map(([k,v])=>`${v>=.8?'Likely':'Possible'}: ${CXR[k][0]}`),hit.length?'':'No major abnormality flagged'].filter(Boolean).join('\n');
  const w=el('div','row'); w.append(copyBtn()); out.append(w);
}
async function go(){
  const my=++job; $('go').disabled=true; const d=el('div'); d.append(el('h2','','বিশ্লেষণ চলছে…')); const p=el('progress'); p.id='pg'; p.max=1; p.value=0; d.append(p,el('p','hint','প্রথমবার মডেল নামাতে কিছু সময় লাগবে।')); $('out').replaceChildren(d); if(innerWidth<=820) d.scrollIntoView({block:'center'}); await paint();
  try{ await (mode==='ecg'?runECG(my):runCXR(my)); if(my===job&&innerWidth<=820) $('out').scrollIntoView({block:'start'}); }catch(e){ console.error(e); if(my===job) say('বিশ্লেষণ করা গেল না। ইন্টারনেট দেখে আবার চেষ্টা করুন। ('+String(e.message||e).slice(0,120)+')',1); }
  if(my===job) $('go').disabled=false;
}
function reset(){ job++; src=null; $('go').disabled=false; $('file').value=''; $('drop').hidden=false; $('work').hidden=true; $('step').textContent=TXT[mode].step; $('dropt').textContent=TXT[mode].drop; acc(); }
function tab(m){ mode=m; for(const k of['ecg','cxr']) $('t-'+k).setAttribute('aria-selected',k===m); reset(); }
async function acc(){ // accuracy table, straight from the test results
  const out=$('out'), my=job; try{ if(!cfg) cfg=await (await fetch('config.json')).json(); }catch{return;} if(my!==job||src) return;
  const a=cfg[mode].acc, d=el('div'); d.append(el('h2','','কতটা নির্ভুল?'),el('p','hint',mode==='ecg'?cfg.ecg.about:cfg.cxr.about));
  const s=el('div','scroll'), t=el('table'), h=el('tr'); ['ফল','রোগ থাকলে ধরে','না থাকলে ঠিক বলে'].forEach(x=>h.append(el('th','',x))); t.append(h);
  a.forEach(r=>{const q=el('tr'); q.append(el('td','',(mode==='ecg'?ECG:CXR)[r[0]][1]),el('td','',pc(r[1])),el('td','',pc(r[2]))); t.append(q);}); s.append(t); d.append(s); out.replaceChildren(d);
}
$('file').onchange=e=>file(e.target.files[0]); $('new').onclick=reset; $('go').onclick=go;
$('demo').onclick=async()=>{ try{ if(!cfg) cfg=await (await fetch('config.json')).json(); const d=cfg.demo[mode]; if(d.lay) $('lay').value=d.lay; $('spd').value='25'; $('gain').value='10'; await load(d.file,d.quad); go(); }catch{say('নমুনা ছবি আনা গেল না।',1);} };
$('rot').onclick=()=>{ const c=el('canvas'); c.width=src.height; c.height=src.width; const g=c.getContext('2d',{willReadFrequently:true}); g.translate(c.width,0); g.rotate(Math.PI/2); g.drawImage(src,0,0); src=c; frame(); };
$('t-ecg').onclick=()=>tab('ecg'); $('t-cxr').onclick=()=>tab('cxr');
for(const k of['lay','spd','gain']){ try{const v=localStorage.getItem('ecg-'+k); if(v&&[...$(k).options].some(o=>o.value===v)) $(k).value=v;}catch{} $(k).onchange=()=>{try{localStorage.setItem('ecg-'+k,$(k).value);}catch{} if(src)place();}; }
const dz=$('drop'); dz.ondragover=e=>{e.preventDefault();dz.classList.add('over');}; dz.ondragleave=()=>dz.classList.remove('over'); dz.ondrop=e=>{e.preventDefault();dz.classList.remove('over');file(e.dataTransfer.files[0]);};
$('foot').innerHTML='<h3 style="margin-top:0">যা জেনে রাখা দরকার</h3><p>এটি গবেষণামানের সফটওয়্যার। কোনো ঔষধ প্রশাসনের অনুমোদিত চিকিৎসা যন্ত্র নয়। প্রতিটি ফল একজন চিকিৎসক মিলিয়ে দেখবেন। শিশুদের ইসিজি ও এক্স-রেতে যাচাই করা হয়নি।</p><p class="hint">ইসিজি মডেল এই অ্যাপের জন্য <a href="https://physionet.org/content/ptb-xl/">PTB-XL</a> (CC BY 4.0) ডেটায় তৈরি। এক্স-রে মডেল <a href="https://github.com/mlmed/torchxrayvision">TorchXRayVision</a>। নমুনা এক্স-রে: <a href="https://github.com/ml-workgroup/covid-19-image-repository">COVID-19 Image Repository</a>, Hannover (CC BY 3.0)।</p>';
reset();
}
