{
const $=id=>document.getElementById(id), bnd=s=>s.replace(/\d/g,c=>'০১২৩৪৫৬৭৮৯'[c]), bn=n=>bnd(Number(n).toLocaleString('en-IN')), pc=p=>bn(Math.round(p*100))+'%';
const el=(t,c,x)=>{const e=document.createElement(t); if(c)e.className=c; if(x!==undefined)e.textContent=x; return e;};
let mode='ecg', src=null, quad=null, rep='', job=0;
const TXT={
 pt:{step:'Patient details and symptoms (রোগীর তথ্য ও সমস্যা লিখুন)',drop:'',help:''},
 ecg:{step:'Upload ECG photo (কাগজের ইসিজির ছবি দিন)',drop:'১২ লিডের পুরো কাগজ, সোজা উপর থেকে, ভালো আলোয় তোলা ছবি।',help:'লাল চারটি বিন্দু টেনে ইসিজি রেখার চার কোণে বসান: বাঁয়ে প্রথম লিড যেখানে শুরু (চারকোনা দাগের ঠিক পরে), ডানে রেখা যেখানে শেষ।'},
 blood:{step:'Upload blood reports (রোগীর সব রক্তের রিপোর্ট দিন)',drop:'একজন রোগীর সব রিপোর্ট একসাথে দিন (সর্বোচ্চ ১৫টি ছবি)। প্রতিটি ছবিতে একটি পাতা, সোজা উপর থেকে, কাছ থেকে ও ভালো আলোয়। হাতে লেখা রিপোর্ট পড়তে পারে না।',help:'প্রতিটি ছবিতে চাপ দিয়ে দেখুন লাল চারটি বিন্দু কাগজের চার কোণে আছে কি না। না থাকলে টেনে বসান।'},
 cxr:{step:'Upload chest X-ray photo (বুকের এক্স-রের ছবি দিন)',drop:'সামনের দিকের (PA বা AP) বুকের এক্স-রে। ফিল্ম হলে আলোর সামনে ধরে তুলুন।',help:'লাল চারটি বিন্দু টেনে ফিল্মের চার কোণে বসান, যেন শুধু বুকের অংশ থাকে।'}};

// ---- names and short clinical notes ----
const ECG={
 AMI:['Anterior MI pattern','সামনের দেয়ালে হার্ট অ্যাটাকের চিহ্ন','নতুন না পুরনো তা এই ছবি থেকে বলা যায় না। ব্যথা থাকলে জরুরি: V1–V4 এর ST দেখুন, ট্রোপোনিন ও আগের ইসিজির সাথে মেলান।',1],
 IMI:['Inferior MI pattern','নিচের দেয়ালে হার্ট অ্যাটাকের চিহ্ন','II, III, aVF এর Q ও ST দেখুন। ব্যথা থাকলে ডান দিকের লিড (V4R) ও ট্রোপোনিন করুন।',1],
 LMI:['Lateral MI pattern','পাশের দেয়ালে হার্ট অ্যাটাকের চিহ্ন','I, aVL, V5–V6 দেখুন।',1],
 ISC:['Ischaemic ST-T change','হার্টে রক্ত কম যাওয়ার (ইস্কেমিয়া) চিহ্ন','ST নামা বা T উল্টানো মিলিয়ে দেখুন। উপসর্গ থাকলে বারবার ইসিজি ও ট্রোপোনিন।',1],
 NST:['Non-specific ST-T change','অনির্দিষ্ট ST-T পরিবর্তন','একা দেখে রোগ বলা যায় না। ইলেক্ট্রোলাইট, ওষুধ ও উপসর্গ মিলিয়ে দেখুন।',0],
 AFIB:['Atrial fibrillation / flutter','এট্রিয়াল ফিব্রিলেশন বা ফ্লাটার','P তরঙ্গ নেই ও RR অনিয়মিত কি না দেখুন। স্ট্রোকের ঝুঁকি (CHA₂DS₂-VASc) হিসাব করুন।',1],
 STACH:['Sinus tachycardia','হার্টের দ্রুত গতি','জ্বর, ব্যথা, রক্তশূন্যতা, পানিশূন্যতা, থাইরয়েড খুঁজুন।',0],
 SBRAD:['Sinus bradycardia','হার্টের ধীর গতি','খেলোয়াড় বা বিটা-ব্লকারে স্বাভাবিক হতে পারে। মাথা ঘোরা বা অজ্ঞান হলে জরুরি।',0],
 PVC:['Ventricular ectopics (PVC)','ভেন্ট্রিকুলার এক্টোপিক','চওড়া, আগে আসা বিট খুঁজুন।',0],
 PAC:['Atrial ectopics (PAC)','এট্রিয়াল এক্টোপিক','সরু, আগে আসা বিট খুঁজুন।',0],
 PACE:['Paced rhythm','পেসমেকারের রিদম','পেসিং স্পাইক দেখুন। পেসড রিদমে অন্য ফলগুলো নির্ভরযোগ্য নয়।',0],
 LBBB:['Left bundle branch block','লেফট বান্ডল ব্রাঞ্চ ব্লক','QRS ≥ ১২০ ms নিশ্চিত করুন। বুকে ব্যথাসহ নতুন LBBB জরুরি।',1],
 RBBB:['Right bundle branch block','রাইট বান্ডল ব্রাঞ্চ ব্লক','V1 এ rSR′, QRS ≥ ১২০ ms দেখুন।',0],
 IRBBB:['Incomplete RBBB','অসম্পূর্ণ রাইট বান্ডল ব্লক','অনেক সুস্থ মানুষেও থাকে।',0],
 LAFB:['Left anterior fascicular block','লেফট অ্যান্টেরিয়র ফ্যাসিকুলার ব্লক','এক্সিস বাঁয়ে সরা (−৪৫° বা আরও) কি না দেখুন।',0],
 AVB1:['First-degree AV block','ফার্স্ট ডিগ্রি AV ব্লক','PR > ২০০ ms (৫ ছোট ঘর) মেপে দেখুন।',0],
 LVH:['Left ventricular hypertrophy','বাম নিলয় মোটা','S V1 + R V5/V6 > ৩৫ mm মেপে দেখুন। রক্তচাপ মাপুন, ইকো ভাবুন।',0]};
const CXR={
 Cardiomegaly:['Cardiomegaly','হার্ট বড়','PA ফিল্মে CTR > ০.৫ মেপে দেখুন। AP ফিল্মে হার্ট এমনিতেই বড় দেখায়।'],
 Effusion:['Pleural effusion','ফুসফুসের পর্দায় পানি','কস্টোফ্রেনিক কোণ ভোঁতা কি না দেখুন। আল্ট্রাসাউন্ডে নিশ্চিত করুন।'],
 Consolidation:['Consolidation','ফুসফুসে সাদা দাগ, নিউমোনিয়া হতে পারে','জ্বর-কাশি মিলিয়ে দেখুন। উপরের অংশে হলে বা দীর্ঘ কাশিতে কফে যক্ষ্মা পরীক্ষা (GeneXpert) করুন।'],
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
  if(!cache.wasm){ cache.wasm=w; ort.env.wasm.wasmBinary=w.buffer; ort.env.wasm.numThreads=1; ort.env.logLevel='error'; ort.env.wasm.wasmPaths=new URL('./',document.baseURI).href; }
  return cache[name]=await ort.InferenceSession.create(m,{executionProviders:['wasm'],logSeverityLevel:3});
}
const sig=x=>1/(1+Math.exp(-x)), paint=()=>new Promise(r=>setTimeout(r,60));

// ---- picking and framing the photo ----
function show(){
  const c=$('cv'); c.width=src.width; c.height=src.height; c.getContext('2d').drawImage(src,0,0);
  $('drop').hidden=true; $('work').hidden=false; $('opts').hidden=mode!=='ecg'; $('help').textContent=TXT[bm()?'blood':mode].help;
  document.querySelectorAll('.hd').forEach(h=>h.remove());
  quad.forEach((p,i)=>{ const h=el('button','hd'); h.setAttribute('aria-label',['উপর-বাঁ','উপর-ডান','নিচ-ডান','নিচ-বাঁ'][i]+' কোণ'); 
    const set=(x,y)=>{p[0]=Math.max(0,Math.min(src.width,x));p[1]=Math.max(0,Math.min(src.height,y));place();if(bm()&&cur&&cur.read){cur.read=null;thumbs();}};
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
function frame(q){ const w=src.width,h=src.height; quad=q||(mode==='ecg'?Digit.autoQuad(px()):bm()?Ocr.paper(src):[[0,0],[w,0],[w,h],[0,h]]); show(); }
const px=()=>src.getContext('2d').getImageData(0,0,src.width,src.height);
function load(url,q){ return new Promise((ok,no)=>{const i=new Image(); i.onload=()=>{try{take(i,q);ok();}catch(e){no(e);}}; i.onerror=()=>no(Error('img')); i.src=url;}); }
// blood reports are read at the foot of the patient's page; ro: where the reading shows
const bm=()=>mode==='pt', ro=()=>$(mode==='pt'?'rout':'out');
const say=(t,red)=>ro().replaceChildren(el('div','note'+(red?' r':''),t));
async function file(f){ if(!f) return; const u=URL.createObjectURL(f); try{await load(u);}catch{say('ছবিটি খোলা গেল না। JPG বা PNG ছবি দিয়ে আবার চেষ্টা করুন।',1);} URL.revokeObjectURL(u); }

// ---- results ----
function finding(tag,info,p,strong,note){ const f=el(tag,'f'), t=el('div','t'); t.append(el('span','n',two(info[1],info[0])),el('span','',strong?SURE.y:SURE.m)); const b=el('div','bar'), i=el('i'); i.style.width=Math.round(p*100)+'%'; b.append(i); f.append(t,b,el('small','',note||info[2])); return f; }
// score on a common scale: 0.5 = suspicion threshold, 0.8 = strong threshold
const scale=(p,[lo,hi])=>p<lo?.5*p/lo:p<hi?.5+.3*(p-lo)/(hi-lo):.8+.2*(p-hi)/(1-hi+1e-6);
// a name in both languages on one line
// no bracket inside the bracket: an ending one becomes a dash, one in the middle is left out
const flat=b=>b.replace(/ \(([^()]*)\)$/,' – $1').replace(/ \([^()]*\)/g,''), two=(b,e)=>e&&e!==b?`${e} (${flat(b)})`:b;
// labels of the copied report, English first like the names
const SURE={y:'Likely (সম্ভাবনা বেশি)',m:'Possible (সন্দেহ)',x:'To exclude (বাদ দেওয়া দরকার)'}, AIR='AI-assisted, needs physician review (চিকিৎসক মিলিয়ে দেখবেন)', NONE='No major abnormality flagged (বড় কোনো অস্বাভাবিকতা ধরা পড়েনি)';
const syn=s=>two(Clinic.SY[s].bn,Clinic.SY[s].en);
function others(list){ const d=el('details'); d.append(el('summary','','Looked for, not found (যা যা খোঁজা হয়েছে কিন্তু পাওয়া যায়নি)')); d.append(el('p','hint',list.map(x=>two(x[1],x[0])).join(', ')||'নেই')); return d; }
function copyBtn(){ const b=el('button','b s','Copy report (রিপোর্ট কপি করুন)'); b.onclick=()=>navigator.clipboard.writeText(rep).then(()=>b.textContent='Copied (কপি হয়েছে)',()=>b.textContent='Copy failed (কপি করা গেল না)'); return b; }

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
  const head=strong.length?two(ECG[strong[0][0]][1],ECG[strong[0][0]][0])+(strong.length>1?` ও আরও ${bn(strong.length-1)}টি`:''):weak.length?'Nothing definite (নিশ্চিত কিছু নয়, সন্দেহ আছে)':norm>=.5?NONE:'No clear answer (পরিষ্কার সিদ্ধান্ত দেওয়া যাচ্ছে না)';
  out.append(el('h2','',head));
  if(bad) out.append(el('div','note r','ছবিটি ভালোভাবে পড়া যায়নি, তাই এই ফল ভরসা করবেন না। চার কোণ ও লিড সাজানো ঠিক করে, বা সোজা করে নতুন ছবি তুলে আবার দিন।'));
  if(strong.concat(weak).some(h=>ECG[h[0]][3])) out.append(el('div','note r','বুকে ব্যথা, শ্বাসকষ্ট, ঘাম বা অজ্ঞান হওয়ার লক্ষণ থাকলে এখনই হাসপাতালে যান।'));
  const ax=m.axis===null?'–':bn(m.axis)+'°', axn=m.axis===null?'':m.axis<-30?'Left deviation (বাঁয়ে সরা)':m.axis>90?'Right deviation (ডানে সরা)':'Normal (স্বাভাবিক)', rh=m.irr===null?'':m.irr>.15?'Irregular (অনিয়মিত)':'Regular (নিয়মিত)';
  const N=el('div','nums'); [[m.hr===null?'–':bn(m.hr),'Heart rate (হার্ট রেট), /min'],[rh||'–','Rhythm (ছন্দ)'],[ax,'Axis (এক্সিস)'+(axn?': '+axn:'')]].forEach(([a,b])=>{const d=el('div');d.append(el('b','',a),el('span','',b));N.append(d);}); out.append(N);
  hit.forEach(([n,c])=>out.append(finding('div',ECG[n],c,c>=.8))); if(all>hit.length) out.append(more(all-hit.length));
  out.append(others(miss.map(x=>ECG[x[0]])),el('div','note'+(BL.me.age<18?' r':''),'মডেলটি বড়দের ECG দিয়ে শেখানো। ১৮ বছরের কম হলে ফল ভরসা করবেন না।'),el('div','note','এই অ্যাপ লম্বা QT, WPW, ব্রুগাডা, সেকেন্ড ও থার্ড ডিগ্রি ব্লক, VT এবং ইলেক্ট্রোলাইটের সমস্যা খোঁজে না। হার্ট অ্যাটাকের চিহ্ন প্রতি ৫ জনে প্রায় ১ জনে বাদ পড়তে পারে।'));
  out.append(el('h3','','Traced lines (ছবি থেকে যে রেখা পড়া হয়েছে)'),el('p','hint','লাল রেখা কালো দাগের উপর না বসলে কোণ ঠিক করে আবার চালান।'));
  const c=el('canvas'); c.width=r.W; c.height=r.H; c.style.cssText='width:100%;border-radius:8px'; const g=c.getContext('2d'), im=g.createImageData(r.W,r.H); for(let i=0;i<r.W*r.H;i++){for(let j=0;j<3;j++)im.data[i*4+j]=r.P[j][i];im.data[i*4+3]=255;} g.putImageData(im,0,0);
  g.strokeStyle='#e00030'; g.lineWidth=3; r.trace.forEach(t=>{g.beginPath();t.y.forEach((y,i)=>i?g.lineTo(t.x0+i,y):g.moveTo(t.x0,y));g.stroke();}); out.append(c);
  rep=['ECG (ইসিজি)',AIR,`Heart rate (হার্ট রেট): ${m.hr===null?'-':m.hr+' /min'}`,`Rhythm (ছন্দ): ${rh||'-'}`,`Axis (এক্সিস): ${m.axis===null?'-':m.axis+'°, '+axn}`,...hit.map(([n,c])=>`${c>=.8?SURE.y:SURE.m}: ${two(ECG[n][1],ECG[n][0])}`),hit.length?'':NONE].filter(Boolean).join('\n');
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
  out.append(el('h2','',strong.length?two(CXR[strong[0][0]][1],CXR[strong[0][0]][0])+(strong.length>1?` ও আরও ${bn(strong.length-1)}টি`:''):hit.length?'Nothing definite (নিশ্চিত কিছু নয়, সন্দেহ আছে)':NONE));
  if(sat>30) out.append(el('div','note r','এটি বুকের এক্স-রে বলে মনে হচ্ছে না, বা ছবিতে রঙ বেশি। ফল ভরসা করবেন না।'));
  const c=el('canvas'); c.width=c.height=side; c.style.cssText='width:100%;max-width:460px;border-radius:8px;display:block'; const g=c.getContext('2d');
  const draw=i=>{ const im=g.createImageData(side,side); let mx=1e-6; if(i>=0) for(let k=0;k<49;k++) mx=Math.max(mx,cam[i*49+k]);
    for(let y=0;y<side;y++) for(let u=0;u<side;u++){ const v=G[(y+oy)*R.W+u+ox], q=(y*side+u)*4; let h=0; if(i>=0){ const a=Math.max(0,Math.min(5.999,(u+.5)*7/side-.5)),b=Math.max(0,Math.min(5.999,(y+.5)*7/side-.5)),A=a|0,B=b|0,f=a-A,e=b-B,z=(r,s)=>cam[i*49+r*7+s]; h=Math.max(0,Math.min(1,((z(B,A)*(1-f)+z(B,A+1)*f)*(1-e)+(z(B+1,A)*(1-f)+z(B+1,A+1)*f)*e)/mx)); h=Math.max(0,h-.35)/.65*.6; }
      im.data[q]=v*(1-h)+255*h; im.data[q+1]=v*(1-h)+40*h; im.data[q+2]=v*(1-h)+70*h; im.data[q+3]=255; } g.putImageData(im,0,0); };
  draw(hit.length?hit[0][2]:-1); out.append(c); if(hit.length) out.append(el('p','hint','লাল অংশ: মডেল যেখানে দেখে সিদ্ধান্ত নিয়েছে। অন্য ফলের জায়গা দেখতে সেটিতে চাপুন।'));
  const bs=hit.map(([k,v,i],j)=>{ const f=finding('button',CXR[k],v,v>=.8); f.setAttribute('aria-pressed',j===0); f.onclick=()=>{bs.forEach(b=>b.setAttribute('aria-pressed',b===f));draw(i);}; return f; }); out.append(...bs); if(all>hit.length) out.append(more(all-hit.length));
  out.append(el('div','note'+(BL.me.age<18?' r':''),'মডেলটি মূলত বড়দের এক্স-রে দিয়ে শেখানো। শিশুর এক্স-রেতে হার্ট ও থাইমাস বড় দেখায়, তাই ১৮ বছরের কম হলে ফল ভরসা করবেন না।'),el('div','note','এই অ্যাপ নিউমোথোরাক্স (ফুসফুসের বাইরে বাতাস), ফুসফুসে পানি জমা, হাড় ভাঙা ও ছোট ক্যান্সার ধরে না, আর যক্ষ্মা আলাদা করে চেনে না। হঠাৎ শ্বাসকষ্ট হলে এখনই হাসপাতালে যান। দুই সপ্তাহের বেশি কাশি থাকলে ফল যাই হোক কফ পরীক্ষা করান।'), others(miss.map(x=>CXR[x[0]])));
  rep=['Chest X-ray (বুকের এক্স-রে)',AIR,...hit.map(([k,v])=>`${v>=.8?SURE.y:SURE.m}: ${two(CXR[k][1],CXR[k][0])}`),hit.length?'':NONE].filter(Boolean).join('\n');
  const w=el('div','row'); w.append(copyBtn()); out.append(w);
}
// ---- blood report: read, let the doctor check, then diagnose ----
// BL.pages: one entry per photo {id,f file,rot,quad,th thumbnail,read result}; BL.man: what the doctor typed
const fresh=()=>({pages:[],man:{id:0,manual:true,vals:{},qual:{},who:{}},me:{},choice:{},vals:{},qual:{},okv:{},okq:{},wait:false,who:{},warn:[],n:0,sy:[],no:[],skip:[],ask:0,on:'',pid:0,dur:{},vit:{},fnd:{},pick:{},extra:[],tests:null,base:null,dx:'',rx:[]}); let BL=fresh(), cur=null;
const withSy=()=>mode==='pt';
const MAXP=15, dt=n=>{ if(!n) return ''; const [d,m,y]=Blood.dayOf(n); return `${bn(d)}/${bn(m)}/${bnd(String(y))}`; }, no=id=>BL.pages.findIndex(p=>p.id===id)+1, pgName=id=>`রিপোর্ট ${bn(no(id))}`;
const decode=f=>new Promise((ok,bad)=>{ const u=URL.createObjectURL(f), i=new Image(); i.onload=()=>{ const s=Math.min(1,2800/Math.max(i.width,i.height)), c=el('canvas'); c.width=Math.round(i.width*s); c.height=Math.round(i.height*s); c.getContext('2d',{willReadFrequently:true}).drawImage(i,0,0,c.width,c.height); URL.revokeObjectURL(u); ok(c); }; i.onerror=()=>{URL.revokeObjectURL(u);bad(Error('img'));}; i.src=u; });
const spin=c=>{ const d=el('canvas'); d.width=c.height; d.height=c.width; const g=d.getContext('2d',{willReadFrequently:true}); g.translate(d.width,0); g.rotate(Math.PI/2); g.drawImage(c,0,0); return d; };
// full-size pictures are heavy for a phone: only the page on screen or being read is kept decoded
const open=async p=>{ let c=await decode(p.f); for(let i=0;i<p.rot;i++) c=spin(c); return c; }, free=c=>{ if(c&&c!==src){c.width=c.height=0;} };
const thumb=c=>{ const t=el('canvas'), s=200/c.width; t.width=200; t.height=Math.round(c.height*s); t.getContext('2d').drawImage(c,0,0,t.width,t.height); return t; };
async function addPages(files){
  files=[...files]; if(!files.length) return;  const my=++job, room=MAXP-BL.pages.length, skip=Math.max(0,files.length-room); let bad=0, first=null; files=files.slice(0,room); $('go').disabled=true;
  const note=el('p','hint',''); note.setAttribute('role','status'); ro().replaceChildren(note);
  for(const [i,f] of files.entries()){ note.textContent=`ছবি খোলা হচ্ছে: ${bn(i+1)}/${bn(files.length)}`; try{ const c=await decode(f); if(my!==job) return; const p={id:++BL.n,f,rot:0,quad:Ocr.paper(c),th:thumb(c),read:null}; BL.pages.push(p); first=first||p; free(c); }catch{ bad++; } if(my!==job) return; await paint(); }
  $('go').disabled=false; $('file').value=''; if(first) await view(first); if(my!==job) return; else if(!BL.pages.length){ say('ছবি খোলা গেল না। JPG বা PNG ছবি দিয়ে আবার চেষ্টা করুন।',1); return; }
  const msg=[bad?`${bn(bad)}টি ছবি খোলা যায়নি।`:'',skip?`একসাথে সর্বোচ্চ ${bn(MAXP)}টি ছবি, তাই ${bn(skip)}টি নেওয়া হয়নি।`:''].filter(Boolean).join(' '); msg?say(msg,1):ro().replaceChildren(el('p','hint','সব রিপোর্ট যোগ হলে "পড়ুন" চাপুন। একই রোগীর রিপোর্ট কি না দেখে নিন।'));
}
async function view(p){ const c=await open(p); if(!BL.pages.includes(p)){c.width=0;return;} const o=src; src=c; free(o); cur=p; quad=p.quad; show(); thumbs(); }
function thumbs(){ const box=$('pages'), todo=BL.pages.filter(p=>!p.read).length; box.hidden=!bm(); if(!bm()) return; const g=el('div','pgs');
  BL.pages.forEach((p,i)=>{ const d=el('div','pg'), b=el('button','p'), n=p.read?Object.keys(p.read.vals).length+Object.keys(p.read.qual).length:0; b.setAttribute('aria-pressed',p===cur); b.append(p.th,el('span','',`${bn(i+1)}. ${!p.read?'পড়া হয়নি':n?bn(n)+'টি মান':'কিছু পড়া যায়নি'}`)); b.onclick=()=>view(p); const x=el('button','x'); x.append(el('span','','×')); x.setAttribute('aria-label',`রিপোর্ট ${bn(i+1)} বাদ দিন`); x.onclick=()=>drop(p); d.append(b,x); g.append(d); });
  const a=el('button','b s','+ Add more reports (আরও রিপোর্ট যোগ করুন)'); a.onclick=more2; const w=el('div','row'); w.append($('go'),a); box.replaceChildren(g,w); $('go').hidden=!todo; $('go').textContent=`Read ${todo} report${todo>1?'s':''} (${bn(todo)}টি রিপোর্ট পড়ুন)`; lab(); }
const more2=()=>{ $('file').value=''; $('file').click(); };
function drop(p){ if($('go').disabled) return; const i=BL.pages.indexOf(p), wasRead=!!p.read; BL.pages.splice(i,1); if(!BL.pages.length&&!Object.keys(BL.man.vals).length&&!Object.keys(BL.man.qual).length){ job++; src=null; cur=null; BL.wait=false; $('work').hidden=true; $('drop').hidden=false; gather(); rep1(); lab(); if(BL.on&&BL.sy.length) verdict(1); else if(BL.on){ BL.on=''; ptbox(); ptlist(); } return; } if(wasRead) check(); if(!BL.pages.length){ src=null; cur=null; $('work').hidden=true; $('drop').hidden=false; return; } p===cur?view(BL.pages[Math.min(i,BL.pages.length-1)]):thumbs(); }
// ---- symptoms: typed with the photos, two letters are enough ----
function symbox(){
  const box=$('sym'); box.hidden=!withSy(); box.replaceChildren(); if(!withSy()) return;
  const l=el('label','sl',mode==='pt'?'Symptoms (রোগী কী সমস্যা বলছেন? ৩–৪টি দিলে ফল ভালো হয়)':'রোগীর উপসর্গ (৩–৪টি দিলে ফল ভালো হয়)'), i=el('input'), ls=el('div','sug'), ch=el('div','srs'), no=el('p','hint'); i.id='symi'; l.htmlFor='symi'; i.type='text'; i.autocomplete='off'; i.setAttribute('autocorrect','off'); i.setAttribute('autocapitalize','off'); i.spellcheck=false; i.enterKeyHint='done'; i.placeholder='যেমন: fever, জ্বর বা jor'; i.setAttribute('role','combobox'); i.setAttribute('aria-autocomplete','list'); i.setAttribute('aria-expanded','false'); i.setAttribute('aria-controls','sugl'); ls.id='sugl'; ls.setAttribute('role','listbox'); ls.setAttribute('aria-label','উপসর্গের তালিকা'); no.setAttribute('role','status'); let at=0, cur=[];
  const chips=()=>{ ch.replaceChildren(...BL.sy.map(s=>{ const r=el('div','sr'), nm=Clinic.SY[s].bn, b=el('button','rm'); r.append(el('span','',syn(s))); b.append(el('span','','×')); b.setAttribute('aria-label',nm+' বাদ দিন'); b.onclick=()=>{BL.sy=BL.sy.filter(x=>x!==s);delete BL.dur[s];chips();fresh2();};
    if(!NOTIME.has(s)){ const q=el('select'), min=s==='diarlong'?4:/^(feverlong|coughlong)$/.test(s)?3:0; if(min&&!BL.dur[s]) BL.dur[s]=min; q.setAttribute('aria-label',nm+' কতদিন ধরে'); SPAN.filter(x=>min?+x[0]>=min:1).forEach(([v,x])=>{ const o=el('option','',x); o.value=v; q.append(o); }); q.value=BL.dur[s]||''; q.className=BL.dur[s]?'':'un0'; q.onchange=()=>{ if(q.value) BL.dur[s]=+q.value; else delete BL.dur[s]; q.className=q.value?'':'un0'; if(BL.on==='v'){ gather(); verdict(1); } }; r.append(q); } r.append(b); return r; })); ch.hidden=!BL.sy.length; };
  const close=()=>{ ls.replaceChildren(); cur=[]; at=0; i.setAttribute('aria-expanded','false'); i.removeAttribute('aria-activedescendant'); }, take=s=>{ BL.sy.push(s.id); BL.no=BL.no.filter(x=>x!==s.id); i.value=''; no.textContent=''; close(); chips(); i.focus(); fresh2(); };
  const mark=()=>{ [...ls.children].forEach((b,n)=>b.setAttribute('aria-selected',n===at)); if(cur[at]) i.setAttribute('aria-activedescendant','sg'+at); };
  const show2=()=>{ close(); const q=i.value.trim(); no.textContent=''; if(!q) return; cur=Clinic.find(q,BL.sy).slice(0,6); if(!cur.length){ no.textContent='তালিকায় পাওয়া যায়নি। অন্য শব্দে বা ইংরেজিতে লিখে দেখুন।'; return; } cur.forEach((s,n)=>{ const b=el('button'); b.type='button'; b.id='sg'+n; b.tabIndex=-1; b.setAttribute('role','option'); b.append(el('span','',two(s.bn,s.en))); b.onpointerdown=e=>e.preventDefault(); b.onclick=()=>take(s); ls.append(b); }); i.setAttribute('aria-expanded','true'); mark(); };
  i.oninput=show2; i.onkeydown=e=>{ if(e.isComposing) return; if(e.key==='Enter'){ e.preventDefault(); if(cur[at]) take(cur[at]); } else if(e.key==='ArrowDown'&&cur.length){ e.preventDefault(); at=(at+1)%cur.length; mark(); } else if(e.key==='ArrowUp'&&cur.length){ e.preventDefault(); at=(at+cur.length-1)%cur.length; mark(); } else if(e.key==='Escape') close(); else if(e.key==='Backspace'&&!i.value&&BL.sy.length){ delete BL.dur[BL.sy.pop()]; chips(); fresh2(); } }; i.onblur=()=>setTimeout(close,150); i.onfocus=()=>{ if(i.value) show2(); if(innerWidth<=820) setTimeout(()=>l.scrollIntoView({block:'start'}),250); };
  box.append(l,i,ls,no,ch); chips();
}
// symptoms changed after a result was shown: work it out again
function fresh2(){ BL.ask=0; if(BL.on==='v') verdict(1); }
function gather(){ const m=Blood.merge([...BL.pages.filter(p=>p.read).map(p=>({id:p.id,...p.read})),BL.man],BL.choice); BL.vals=m.vals; BL.qual=m.qual; BL.warn=m.warn; BL.found=m.who; BL.who={sex:m.who.sex,age:m.who.age,...BL.me,dur:BL.dur}; }
const UN={hb:['g/dL','g/L'],mchc:['g/dL','g/L'],rbc:['×10¹²/L','/cumm'],hct:['%','L/L'],plt:['×10⁹/L','/cumm','lac/cumm'],crp:['mg/L','mg/dL'],a1c:['%','mmol/mol'],alb:['g/dL','g/L'],tp:['g/dL','g/L'],glob:['g/dL','g/L'],trop:['ng/L','ng/mL'],ft4:['pmol/L','ng/dL'],ft3:['pmol/L','pg/mL'],t4:['nmol/L','µg/dL'],t3:['nmol/L','ng/mL','ng/dL'],iron:['µmol/L','µg/dL'],tibc:['µmol/L','µg/dL'],b12:['pg/mL','pmol/L'],fol:['ng/mL','nmol/L'],vitd:['ng/mL','nmol/L'],pth:['pg/mL','pmol/L'],acr:['mg/mmol','mg/g']};
for(const k of['wbc','neutA','lymA','monoA','eosA','basoA']) UN[k]=['×10⁹/L','/cumm']; for(const k of['fbs','ppg','rbs','urea','cr','ua','ca','phos','mg','bil','dbil','chol','tg','ldl','hdl']) UN[k]=['mg/dL',Blood.T[k][1]];
// the listed unit that converts the same way as the printed one
const unitOf=o=>{ const l=UN[o.k]; if(!l) return Blood.T[o.k][1]; return l.find(u=>Math.abs(Blood.build(o.k,o.raw,u,null,1).v-o.v)<=1e-6*Math.abs(o.v)+1e-9)||l[0]; };
const WHY={range:'এই মান অসম্ভব মনে হচ্ছে',point:'দশমিক বাদ পড়েছে মনে হচ্ছে',unit:'একক পড়া যায়নি',blur:'সংখ্যাটি অস্পষ্ট',cross:'অন্য মানের সাথে মেলে না',two:'দুই রিপোর্টে দুই রকম'}, fmt=x=>String(+(+x).toPrecision(4));
async function runBlood(my){
  const det=await model('ocrdet'), rec=await model('ocrrec'); if(!cache.dict) cache.dict=await (await fetch('ocr-dict.json')).json(); if(my!==job) return;
  const S={det,rec,dict:cache.dict}, bar=$('pg'); if(bar) bar.value=0; await paint();
  const todo=BL.pages.filter(p=>!p.read), cap=$('pgt'); let done=0;
  for(const p of todo){ if(cap) cap.textContent=`রিপোর্ট পড়া হচ্ছে: ${bn(done+1)}/${bn(todo.length)}`; await paint(); if(my!==job) return;
  const pic=p===cur?src:await open(p), base=Ocr.flatten(pic,p.quad,2200); free(pic); let best=null;
  for(const t of[0,2,1,3]){ const P=Ocr.turn(base,t), o=await Ocr.read(P,S,{side:1280,tick:x=>{if(my===job&&bar)bar.value=(done+x)/todo.length;}}); if(my!==job) return; const r=Blood.parse(o.lines), n=Object.keys(r.vals).length+Object.keys(r.qual).length; if(!best||n>best.n) best={n,P,k:o.k,r}; if(n>=2) break; }
  const {P,k,r}=best; for(const q in r.vals) if(r.vals[q].box) r.vals[q].strip=strip(P,k,r.vals[q].box); for(const q in r.vals) delete BL.choice[q]; p.read={...r,lost:r.lost.map(l=>strip(P,k,l.box))}; done++; }
  thumbs(); check();
}
// the printed line itself, cut from the page, so the number can be compared at a glance
function strip(P,k,[x0,y0,x1,y1]){ const p=4,W=Math.round(x1-x0)+2*p,H=Math.round(y1-y0)+2*p,c=el('canvas'); c.width=W;c.height=H; const g=c.getContext('2d'),im=g.createImageData(W,H); for(let y=0;y<H;y++)for(let x=0;x<W;x++){ const X=Math.round(x0-p+x),Y=Math.round(y0-p+y+k*X),v=X<0||Y<0||X>=P.W||Y>=P.H?255:P.G[Y*P.W+X],i=(y*W+x)*4; im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255; } g.putImageData(im,0,0); c.className='strip'; return c; }
function pick(label,opts,val,on){ const d=el('div'), l=el('label','',label), s=el('select'); s.id='p'+(pick.n=(pick.n||0)+1); l.htmlFor=s.id; opts.forEach(([v,t])=>{const o=el('option','',t);o.value=v;s.append(o);}); s.value=val??''; s.onchange=()=>on(s.value); d.append(l,s); return d; }
function check(){
  BL.wait=true; gather();
  if(!BL.pid){ const F=BL.found, a=BL.me.sex===undefined&&F.sex, g=BL.me.age===undefined&&F.age!==undefined; if(a) BL.me.sex=F.sex; if(g) BL.me.age=F.age; if(a||g){ BL.auto=1; ptbox(); gather(); } }
  const out=ro(), W=BL.who, rd=BL.pages.filter(p=>p.read), nil=rd.filter(p=>!Object.keys(p.read.vals).length&&!Object.keys(p.read.qual).length), left=BL.pages.filter(p=>!p.read).length; out.replaceChildren(el('h2','','Check the values (মানগুলো মিলিয়ে দেখুন)'));
  if(BL.auto&&!BL.pid&&W.sex&&W.age!==undefined) out.append(el('p','hint',`রিপোর্ট থেকে নেওয়া: ${WHO(W)}। ভুল হলে উপরে ঠিক করুন।`));
  if(rd.length>1) out.append(el('p','hint',`${bn(rd.length)}টি রিপোর্ট একসাথে মেলানো হয়েছে। `+rd.map(p=>`${pgName(p.id)}: ${p.read.date?dt(p.read.date):'তারিখ পাওয়া যায়নি'}`).join(', ')+'। একই পরীক্ষা একাধিক রিপোর্টে থাকলে সবচেয়ে নতুনটি নেওয়া হয়।'));
  if(nil.length) out.append(el('div','note r',nil.map(p=>pgName(p.id)).join(', ')+' থেকে কোনো মান পড়া গেল না। কাছ থেকে সোজা করে, ভালো আলোয় আবার তুলুন, বা নিচে নিজে মান লিখে দিন।'));
  if(left) out.append(el('div','note r',`${bn(left)}টি রিপোর্ট এখনো পড়া হয়নি। উপরে "পড়ুন" চাপুন।`));
  const odd=BL.warn.filter(w=>w.t==='who'); if(odd.length) out.append(el('div','note r',`${odd.map(w=>pgName(w.id)).join(', ')}-এর নাম, বয়স বা লিঙ্গ অন্য রিপোর্টের সাথে মেলে না। অন্য রোগীর রিপোর্ট হলে উপরে × চেপে বাদ দিন।`));
  { const bad=rd.filter(p=>p.read.who.sex&&BL.me.sex&&p.read.who.sex!==BL.me.sex||p.read.who.age!==undefined&&BL.me.age!==undefined&&Math.abs(p.read.who.age-BL.me.age)>2); if(bad.length) out.append(el('div','note r',`${bad.map(p=>pgName(p.id)).join(', ')}-এ ছাপা বয়স বা লিঙ্গ এই রোগীর সাথে মেলে না। অন্য রোগীর রিপোর্ট হলে উপরে × চেপে বাদ দিন।`)); }
  const old=BL.warn.find(w=>w.t==='old'); if(old) out.append(el('div','note',`রিপোর্টগুলোর মধ্যে ${bn(old.n)} দিনের ব্যবধান আছে। পুরনো মান এখন বদলে গিয়ে থাকতে পারে। পুরনো রিপোর্ট ব্যবহার করতে না চাইলে উপরে × চেপে বাদ দিন।`));
  BL.warn.filter(w=>w.t==='qual').forEach(w=>out.append(el('div','note r',`${Blood.Q[w.q]?Blood.Q[w.q][0]:w.q} এক রিপোর্টে পজিটিভ, আরেকটিতে নেগেটিভ। পজিটিভ ধরা হয়েছে, নিচে দেখে ঠিক করুন।`)));
  const box=el('div'); out.append(box);
  const put=(o,b)=>{ if(o.pg===0) BL.man.vals[o.k]=b; else { const p=BL.pages.find(p=>p.id===o.pg); b.strip=o.strip; b.box=o.box; p.read.vals[o.k]=b; BL.choice[o.k]=o.pg; } again(); }, again=()=>{ gather(); BL.who=W; list(); };
  const row=o=>{ const d=el('div','bv'), t=Blood.T[o.k], st=Blood.state(o,W), h=el('div','t'); h.append(el('span','n',t[0]),el('span',st&&!o.why?'hot':'',o.why&&o.why!=='ok'?WHY[o.why]:st>0?'High ↑ (বেশি)':st<0?'Low ↓ (কম)':'Normal (স্বাভাবিক)')); d.append(h); if(o.strip) d.append(o.strip); if(rd.length>1&&o.pg) d.append(el('small','hint',`${pgName(o.pg)}${o.date?', '+dt(o.date):''}`));
    (o.others||[]).forEach(x=>{ const r=el('div','bi'), b=el('button','b s','Use this (এটি নিন)'); r.append(el('span','hint',`${pgName(x.pg)}${x.date?', '+dt(x.date):''}: ${fmt(x.o.raw)}${UN[o.k]?' '+unitOf(x.o):t[1]?' '+t[1]:''}`),b); r.firstChild.style.flex='1'; b.onclick=()=>{BL.choice[o.k]=x.pg;again();}; if(o.pg) d.append(r); });
    const f=el('div','bi'), i=el('input'); i.type='text'; i.inputMode='decimal'; i.value=o.raw; i.setAttribute('aria-label',t[0]+' মান'); let u=null; const un=unitOf(o), redo=()=>{ const n=parseFloat(i.value.replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c)).replace(/,/g,'')); if(!isFinite(n)) return; const b=Blood.build(o.k,n,u?u.value:Blood.T[o.k][1],u&&u.value!==un?null:o.ref,1); if(b.why!=='range') b.why=''; put(o,b); }; i.onchange=redo; f.append(i);
    if(UN[o.k]){ u=el('select'); u.setAttribute('aria-label',t[0]+' একক'); UN[o.k].forEach(x=>{const q=el('option','',x);q.value=x;u.append(q);}); u.value=un; u.onchange=redo; f.append(u); } else f.append(el('span','un',t[1]));
    { const [a,b]=Blood.limits(o,W), z=x=>bnd(String(+(+x).toFixed(2))); if((W.age<18||W.preg||o.k==='esr')&&(o.k in Blood.T)&&Blood.own(o.k,W)) d.append(el('small','hint',`এই রোগীর স্বাভাবিক সীমা: ${a===null||a===undefined?'০':z(a)}–${b===null||b===undefined?'':z(b)} ${t[1]}`)); }
    if(o.why&&o.why!=='range'){ const ok=el('button','b s','OK (ঠিক আছে)'); ok.onclick=()=>{o.src.why='';put(o,o.src);}; f.append(ok); } const x=el('button','b s x','Remove (বাদ)'); x.setAttribute('aria-label',t[0]+' বাদ দিন'); x.onclick=()=>{delete BL.man.vals[o.k];BL.pages.forEach(p=>p.read&&delete p.read.vals[o.k]);again();}; f.append(x); d.append(f); return d; };
  function list(){
    const all=Object.keys(Blood.T).filter(k=>BL.vals[k]).map(k=>BL.vals[k]), bad=all.filter(o=>o.why), ab=all.filter(o=>!o.why&&Blood.state(o,W)), ok=all.filter(o=>!o.why&&!Blood.state(o,W)); box.replaceChildren();
    if(bad.length) box.append(el('h3','',`Not sure (দেখে ঠিক করুন): ${bn(bad.length)}টি`),...bad.map(row)); if(ab.length) box.append(el('h3','',`Abnormal (অস্বাভাবিক): ${bn(ab.length)}টি`),...ab.map(row));
    if(ok.length){ const d=el('details'); d.append(el('summary','',`Normal (স্বাভাবিক): ${bn(ok.length)}টি`),...ok.map(row)); box.append(d); }
    if(!BL.vals.hb&&['mcv','mch','rbc','hct','wbc','plt'].some(k=>BL.vals[k])) box.append(el('div','note r','হিমোগ্লোবিন পাওয়া যায়নি। রিপোর্টে থাকলে নিচ থেকে যোগ করুন, না হলে রক্তশূন্যতা ধরা পড়বে না।'));
    const lost=rd.flatMap(p=>p.read.lost); if(lost.length){ const d=el('details'); d.append(el('summary','',`Unread lines (যে লাইনগুলো বোঝা যায়নি): ${bn(lost.length)}টি`),el('p','hint','দরকারি মান থাকলে নিচ থেকে যোগ করুন।'),...lost); box.append(d); }
    const Qs=Object.keys(Blood.Q), qd=el('details'), g=el('div','opts'); qd.open=Object.keys(BL.qual).length>0; qd.append(el('summary','','Positive / negative tests (পজিটিভ / নেগেটিভ পরীক্ষা)'),g); Qs.forEach(q=>g.append(pick(Blood.Q[q][0],[['','Not done (করা হয়নি)'],['1','Positive (পজিটিভ)'],['0','Negative (নেগেটিভ)']],BL.qual[q]?(BL.qual[q].pos?'1':'0'):'',v=>{ if(v===''){ delete BL.man.qual[q]; BL.pages.forEach(p=>p.read&&delete p.read.qual[q]); } else BL.man.qual[q]={k:q,pos:v==='1'}; gather(); BL.who=W; }))); box.append(qd);
    if(BL.qual.blast) box.append(el('div','note r','রিপোর্টে blast cell লেখা আছে বলে মনে হচ্ছে। মিলিয়ে দেখুন।'));
    const add=pick('Add a missing value (বাদ পড়া মান যোগ করুন)',[['','Choose a test (পরীক্ষা বাছুন)'],...Object.keys(Blood.T).filter(k=>!BL.vals[k]&&k!=='bun').map(k=>[k,Blood.T[k][0]])],'',k=>{ if(!k) return; const n=el('div','bi'), i=el('input'); i.type='text'; i.inputMode='decimal'; i.placeholder='মান'; i.setAttribute('aria-label','মান'); let u=null; n.append(i); if(UN[k]){u=el('select');u.setAttribute('aria-label','একক');UN[k].forEach(x=>{const q=el('option','',x);q.value=x;u.append(q);});n.append(u);} else n.append(el('span','un',Blood.T[k][1])); const b=el('button','b','Add (যোগ)'); b.onclick=()=>{ const v=parseFloat(i.value.replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c)).replace(/,/g,'')); if(!isFinite(v)){i.focus();return;} BL.man.vals[k]=Blood.build(k,v,u?u.value:Blood.T[k][1],null,1); again(); }; n.append(b); add.querySelectorAll('.bi').forEach(e=>e.remove()); add.append(n); i.focus(); }); add.style.marginTop='16px'; box.append(add);
  }
  list();
  out.append(el('p','hint','মানগুলো ছাপা রিপোর্টের সাথে মিলিয়ে নিন। ঠিক থাকলে নিচের বড় বোতাম চাপুন।')); lab();
}
function verdict(still){
  BL.on='v'; if(BL.wait){ BL.vals=BL.okv; BL.qual=BL.okq; } else { BL.okv=BL.vals; BL.okq=BL.qual; } const W=BL.who, S=BL.sy.length>0, V=Invest.vital(BL.vit,W), SL=S?Invest.full(BL.sy,BL.dur,BL.vit,W):[], R=S?Clinic.diagnose(SL,BL.no,BL.vals,BL.qual,W,BL.skip,BL.fnd):Blood.diagnose(BL.vals,BL.qual,W), out=$('out'), arrow=k=>{const o=BL.vals[k],s=Blood.state(o,W);return `${Blood.T[k][0]} ${fmt(o.raw)}${UN[k]?' '+unitOf(o):Blood.T[k][1]?' '+Blood.T[k][1]:''}${s>0?' ↑':s<0?' ↓':''}`;};
  const nv=Object.values(BL.vals), okn=nv.filter(o=>!Blood.state(o,W)).length, fd=Object.values(BL.fnd).some(a=>a.length), calm=!R.top.length&&!R.red.length&&nv.length>=5&&okn/nv.length>=.8;
  out.replaceChildren(el('h2','',R.top.length?(S?(nv.length||fd||Object.keys(BL.qual).length?'Possible diagnoses (উপসর্গ ও রিপোর্ট মিলিয়ে সম্ভাব্য রোগ)':'Possible diagnoses (সম্ভাব্য রোগ)'):'Possible diagnoses (সম্ভাব্য রোগ)'):S&&!nv.length?'No specific disease found (এই উপসর্গে নির্দিষ্ট রোগ মেলেনি)':calm?'No disease pattern (রোগের ধরন মেলেনি, প্রায় সব মান স্বাভাবিক)':'No disease pattern (নির্দিষ্ট কোনো রোগের ধরন মেলেনি)'));
  if(R.red.length) out.append(el('div','note r','বিপজ্জনক মান, আজই ব্যবস্থা দরকার: '+R.red.join(', ')+'।'));
  if(S) Invest.odd(BL.sy,W).forEach(x=>out.append(el('div','note r',x)));
  if(V.bad.length) out.append(el('div','note r',V.bad.join(', ')+'। পরীক্ষার জন্য অপেক্ষা না করে এখনই ব্যবস্থা নিন।'));
  if(W.age<18&&nv.length) out.append(el('p','hint',(W.age===0?'মাস দেওয়া হয়নি, তাই প্রথম বছরের মোটা সীমা ধরা হয়েছে। মাস দিলে ফল আরও ঠিক হবে। ':'শিশুর বয়স অনুযায়ী স্বাভাবিক মান ধরা হয়েছে। ')+'ল্যাবভেদে সীমা একটু আলাদা হয়।'));
  if(W.preg&&nv.length) out.append(el('p','hint','গর্ভাবস্থার স্বাভাবিক মান ধরা হয়েছে, রিপোর্টে ছাপা সাধারণ সীমা নয়।'));
  R.top.forEach((d,i)=>{ const f=el('div','f'), t=el('div','t'); t.append(el('span','n',`${bn(i+1)}. ${two(d.bn,d.en)}`),el('span','',d.watch?SURE.x:(S?d.sure:d.p>=.8)?SURE.y:SURE.m)); const b=el('div','bar'), j=el('i'); j.style.width=Math.round(d.p*100)+'%'; b.append(j); f.append(t,b); if(d.sub&&d.sub.length) { const u=el('ul','subs'); d.sub.forEach(x=>{ const l=el('li'); l.append(el('span','',two(x.bn,x.en))); u.append(l); }); f.append(el('p','','Consider (এর মধ্যে ভাবুন):'),u); } const qs=Object.values(BL.qual).filter(q=>q.pos&&Blood.Q[q.k]&&new RegExp({hbsag:'hepatitis B',hcv:'hepatitis C',ns1:'Dengue',dengm:'Dengue',mp:'Malaria',hiv:'HIV',ana:'lupus',hev:'hepatitis E',hav:'hepatitis A'}[q.k]||'^$','i').test(d.en)).map(q=>Blood.Q[q.k][0]+' পজিটিভ'), ev=[...(d.es||[]).map(syn),...qs,...d.ks.filter(k=>BL.vals[k]).map(arrow),...(d.ef||[]).map(f=>fname(f))]; if(ev.length) f.append(el('p','ev','Because (যে কারণে): '+ev.join('; '))); if(d.sign) f.append(el('p','ev','Blood pattern (রক্তের ধরন): '+two(...d.sign))); f.append(el('p','ev','Next (এরপর): '+d.next)); if(d.pg) f.append(el('p','hint',`Read more (আরও পড়তে): Davidson ২৫তম সংস্করণ, পৃষ্ঠা ${bnd(d.pg)}`)); if(d.urgent) f.append(el('p','ev hot','Urgent (জরুরি)')); out.append(f); });
  if(S&&BL.base) moved(out,R); if(S) followup(out,R); if(S) invlist(out,R,SL,W);
  if(!R.top.length&&nv.length) out.append(el('p','',`${bn(nv.length)}টি মান দেখা হয়েছে, ${bn(okn)}টি স্বাভাবিক। রোগীর উপসর্গ থাকলে এতে রোগ বাদ যায় না, অন্য পরীক্ষার রিপোর্ট থাকলে যোগ করুন।`));
  if(R.more>0) out.append(more(R.more)); if(R.left.length) out.append(el('p','hint',(R.top.length?'উপরের ফলে ব্যাখ্যা হয়নি এমন অস্বাভাবিক মান: ':'স্বাভাবিক সীমার বাইরে: ')+R.left.map(arrow).join(', ')+(!R.top.length&&R.left.every(k=>/^(mono|baso|eos)/.test(k)&&Blood.state(BL.vals[k],W)<0)?'। একা এটি কম থাকলে সাধারণত গুরুত্ব নেই।':'')));
  if(R.egfr!==undefined) out.append(el('p','hint',`ক্রিয়েটিনিন থেকে হিসাব করা eGFR: ${bn(Math.round(R.egfr))} mL/min/1.73 m² (CKD-EPI 2021)`));
  out.append(el('div','note',S?(nv.length||fd?'উপসর্গ ও রিপোর্ট মিলিয়ে':'শুধু উপসর্গ দেখে')+' এই তালিকা তৈরি। শারীরিক পরীক্ষা ও ইতিহাসের বাকি অংশ অ্যাপ জানে না, তাই চূড়ান্ত diagnosis চিকিৎসকের।':'শুধু রক্তের মান দেখে এই তালিকা তৈরি। উপসর্গ যোগ করলে ফল আরও নির্দিষ্ট হবে। চূড়ান্ত diagnosis চিকিৎসকের।'));
  const used=BL.pages.filter(p=>p.read); if(used.length>1) out.append(el('p','hint',`${bn(used.length)}টি রিপোর্ট মিলিয়ে এই ফল।`));
  const un=BL.pages.length-used.length; if(un) out.append(el('div','note r',`${bn(un)}টি রিপোর্ট পড়া হয়নি, তাই এই ফলে ধরা হয়নি।`));
  const names=A=>A.map(syn).join('; ');
  rep=[S&&!nv.length?'Clinical assessment (উপসর্গ দেখে ফল)':'Blood report (রক্তের রিপোর্ট)',AIR,`Patient (রোগী): ${W.preg?'pregnant female (গর্ভবতী নারী)':W.sex==='F'?'female (নারী)':'male (পুরুষ)'}, ${ageE(W.age)}`,S?'Symptoms (উপসর্গ): '+names(SL):'',S&&BL.no.length?'Absent (নেই): '+names(BL.no):'',
    ...R.top.flatMap((d,i)=>{ const ev=[...(d.es||[]).map(syn),...d.ks.filter(k=>BL.vals[k]).map(arrow),...(d.ef||[]).map(fname)]; return [`${i+1}. ${d.watch?SURE.x:(S?d.sure:d.p>=.8)?SURE.y:SURE.m}: ${two(d.bn,d.en)}`,d.sub&&d.sub.length?'   Consider (এর মধ্যে ভাবুন): '+d.sub.map(x=>two(x.bn,x.en)).join('; '):'',d.sign?'   Blood pattern (রক্তের ধরন): '+two(...d.sign):'',ev.length?'   Because (যে কারণে): '+ev.join('; '):'']; }),
    R.top.length?'':'No recognised disease pattern (চেনা কোনো রোগের ধরন মেলেনি)'].filter(Boolean).join('\n');
  const w=el('div','row'), e=el('button','b s','Edit values (মান বদলান)'); e.onclick=()=>{ check(); $('rout').scrollIntoView({block:'start'}); }; w.append(copyBtn()); if(nv.length||Object.keys(BL.qual).length) w.append(e); if(BL.pid) keep(R); out.append(w); treat(out,R); if(BL.pid) ticks(R); else $('rtick').replaceChildren(); if(innerWidth<=820&&!still) out.scrollIntoView({block:'start'});
}
// ask only when the answer would change the list, twice at most
function followup(out,R){
  if(R.miss.length) out.append(el('p','hint','উপরের ফলে মেলেনি এমন উপসর্গ: '+R.miss.map(syn).join('; ')));
  const q=R.ask.sy, lab=R.ask.lab; if(!q.length&&(!lab.length||BL.pid)||BL.ask>=2) return;
  const d=el('div','ask'); d.append(el('h3','','A few more questions (আরেকটু তথ্য দিলে ফল নির্দিষ্ট হবে)'));
  if(q.length){ const a={}; d.append(el('p','hint','রোগীর কি এগুলো আছে?')); const b=el('button','b','Match again (আবার মেলান)'); b.disabled=true;
    q.forEach(s=>{ const r=el('div','q'), t=el('span','',syn(s)), g=el('div','yn'); g.setAttribute('role','group'); g.setAttribute('aria-label',Clinic.SY[s].bn); [['1','Yes (আছে)'],['0','No (নেই)'],['','Not sure (জানি না)']].forEach(([v,x])=>{ const k=el('button','',x); k.setAttribute('aria-pressed','false'); k.onclick=()=>{ a[s]=v; [...g.children].forEach(z=>z.setAttribute('aria-pressed',z===k)); b.disabled=false; }; g.append(k); }); r.append(t,g); d.append(r); });
    b.onclick=()=>{ const n=BL.ask+1; for(const s of q){ if(a[s]==='1') BL.sy.push(s); else if(a[s]==='0') BL.no.push(s); else BL.skip.push(s); } symbox(); BL.ask=n; verdict(); }; d.append(el('div','row')); d.lastChild.append(b); }
  if(lab.length&&!BL.pid){ d.append(el('p','','এই পরীক্ষার রিপোর্ট থাকলে যোগ করুন: '+lab.join(', ')+'।')); }
  out.append(d);
}
// ---- patient visit: complaint -> likely diseases -> investigations -> reports -> again ----
const KEY='ecg-pts', book=()=>{ try{ return JSON.parse(localStorage.getItem(KEY))||[]; }catch{ return []; } }, put=L=>{ try{ localStorage.setItem(KEY,JSON.stringify(L.slice(0,400))); return true; }catch{ return false; } };
const ageT=a=>a>0&&a<1?a<.05?'নবজাতক':bn(Math.max(1,Math.round(a*12)))+' মাস':bn(Math.floor(a))+' বছর', ageE=a=>a>0&&a<1?a<.05?'newborn':Math.max(1,Math.round(a*12))+' mo':Math.floor(a)+' y', months=(a,on)=>pick('Age in months (মাস)',[['','Choose (বাছুন)'],['.01','Under 1 month (১ মাসের কম)'],...[1,2,3,4,5,6,7,8,9,10,11].map(m=>[String(Math.round(m/.12)/100),`${m} month${m>1?'s':''} (${bn(m)} মাস)`])],a>0&&a<1?(a<.05?'.01':String(Math.round(Math.round(a*12)/.12)/100)):'',v=>on(v===''?0:+v)),
  day=t=>{ const d=new Date(t); return bnd(`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`); }, WHO=w=>`${w.preg?'Pregnant (গর্ভবতী)':w.sex==='F'?'Female (নারী)':'Male (পুরুষ)'}, ${ageT(w.age)}`, fname=f=>`${Invest.T[Clinic.FD[f].t].name}: ${two(Clinic.FD[f].bn,Clinic.FD[f].en)}`;
// history and exposure: "how long" makes no sense for these
const NOTIME=new Set([...Clinic.HIST,'dysmen']); // period pain: days per cycle say nothing about how old the problem is
const SPAN=[['','How long? (কতদিন?)'],['1','1–5 days (১–৫ দিন)'],['2','6–14 days (৬–১৪ দিন)'],['3','2–4 weeks (২–৪ সপ্তাহ)'],['4','>4 weeks (৪+ সপ্তাহ)']];
function ptbox(){
  const a=$('pt1'), b=$('pt2'), c=$('pt3'); a.replaceChildren(); b.replaceChildren(); c.replaceChildren(); a.hidden=!(mode==='pt'||BL.pid); b.hidden=c.hidden=mode!=='pt'; $('step').hidden=mode==='pt'&&!!BL.base;
  if(BL.pid&&mode!=='pt'){ const d=el('div','note'), k=el('button','b s','Back to patient (রোগীর পাতায় ফিরুন)'); d.append(el('b','',`রোগী নং ${bnd(String(BL.sl))}`),el('span','',` (${WHO(BL.me)})`),el('div','row')); d.lastChild.append(k); k.onclick=()=>tab('pt'); d.append(el('p','hint','ছবির ফল দেখে রোগীর পাতায় গিয়ে ওই পরীক্ষার ঘরে টিক দিন।')); a.append(d); return; }
  if(mode!=='pt') return;
  const num=(id,t,v,on,ph)=>{ const d=el('div'), l=el('label','',t), i=el('input'); i.type='text'; i.inputMode=id==='sl'?'text':'decimal'; i.id=id; l.htmlFor=id; i.value=v??''; if(ph) i.placeholder=ph; i.autocomplete='off'; i.onchange=()=>on(i.value.replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c)).trim()); d.append(l,i); return d; }, n=x=>x===''||!isFinite(+x)?undefined:+x;
  const back=$('out'), re=()=>{ if(BL.on==='v'){ gather(); verdict(1); } if(BL.wait) check(); };
  if(BL.sl===undefined) BL.sl=String(Math.max(0,...book().map(p=>parseInt(p.sl)||0))+1);
  if(BL.base) a.append(el('h2','',`Patient no. ${BL.sl} (রোগী নং ${bnd(String(BL.sl))})`),el('p','hint',`প্রথম দেখা: ${day(BL.pid)}`));
  const o=el('div','opts'); o.append(num('sl','Serial no. (সিরিয়াল, নাম নয়)',BL.sl,v=>{BL.sl=v.slice(0,20)||BL.sl;if(BL.pid)save();}),pick('Patient (রোগী)',[['','Choose (বাছুন)'],['M','Male (পুরুষ)'],['F','Female (নারী)'],['P','Pregnant (গর্ভবতী)']],BL.me.preg?'P':BL.me.sex||'',v=>{BL.me.preg=v==='P';BL.me.sex=v==='P'?'F':v||undefined;re();}),num('page_','Age in years (বয়স)',BL.me.age===undefined?undefined:Math.floor(BL.me.age),v=>{ const was=BL.me.age<1; BL.me.age=n(v); re(); if(was||BL.me.age<1) ptbox(); })); if(BL.me.age<1) o.append(months(BL.me.age,v=>{BL.me.age=v;re();})); a.append(o);
  const det=el('details'), g=el('div','opts'), sv=(k,lo,hi)=>v=>{ const x=n(v); if(x===undefined||x<lo||x>hi) delete BL.vit[k]; else BL.vit[k]=x; re(); }; det.open=Object.keys(BL.vit).length>0;
  g.append(num('v-t','Temperature, °F (তাপমাত্রা)',BL.vit.temp,sv('temp',85,112),'98.6'),num('v-b','Blood pressure (রক্তচাপ)',BL.vit.sys?BL.vit.sys+'/'+(BL.vit.dia||''):'',v=>{ const m=v.match(/^(\d{2,3})\s*[\/ -]\s*(\d{2,3})$/); delete BL.vit.sys; delete BL.vit.dia; if(m&&+m[1]>=40&&+m[1]<=300&&+m[2]<+m[1]){BL.vit.sys=+m[1];BL.vit.dia=+m[2];} re(); },'120/80'),num('v-p','Pulse, /min (পালস)',BL.vit.pulse,sv('pulse',20,260),'80'),num('v-o','SpO₂, % (অক্সিজেন)',BL.vit.spo2,sv('spo2',40,100),'98')); det.append(el('summary','','Vital signs (জ্বর, রক্তচাপ, পালস, SpO₂ থাকলে দিন)'),g);
  const w=el('div','row'), k=el('button','b',BL.base?'Match again (আবার মেলান)':'See diagnoses and tests (সম্ভাব্য রোগ ও পরীক্ষা দেখুন)'), nw=el('button','b s','New patient (নতুন রোগী)'), msg=el('p','hint hot'); k.id='ptgo'; msg.setAttribute('role','alert');
  k.onclick=()=>work(msg);
  nw.onclick=()=>{ tab('pt',null); scrollTo(0,0); }; w.append(k,nw); nw.hidden=!BL.pid&&!BL.on; b.append(det); c.append(w,msg); lab();
  if(!BL.pid&&!BL.on&&book().length){ const f=el('button','b s','Open previous patient (আগের রোগী খুলুন)'); f.onclick=()=>$('out').scrollIntoView({block:'start'}); a.prepend(f); }
  if(BL.base){ const r=el('div','ask'), rw=el('div','row'), x=el('button','b','Add blood report (রক্তের রিপোর্ট দিন)'); r.append(el('h3','','Reports ready? (রিপোর্ট এসেছে?)'),el('p','hint','রক্তের রিপোর্টের ছবি "রক্ত রিপোর্ট" অংশে দিন। ECG, এক্স-রে, USG ও অন্য ফল পাতার শেষে।'),rw); { const y=el('button','b s','Add other results (অন্য পরীক্ষার ফল দিন)'); y.onclick=()=>$('rtick').scrollIntoView({block:'start'}); rw.append(x,y); } x.onclick=()=>$('rep').scrollIntoView({block:'start'}); a.append(r); }
}
// the one button: symptoms only, a blood report only, or both together
const todoN=()=>BL.pages.filter(p=>!p.read).length;
function lab(){ const k=$('ptgo'); if(!k) return; const n=todoN(); k.textContent=n?`Read ${n} report${n>1?'s':''} (${bn(n)}টি রিপোর্ট পড়ুন)`:BL.wait?'Values OK, see diagnoses (মান ঠিক আছে, সম্ভাব্য রোগ ও পরীক্ষা দেখুন)':BL.base?'Match again (আবার মেলান)':'See diagnoses and tests (সম্ভাব্য রোগ ও পরীক্ষা দেখুন)'; }
function work(msg){ if(document.activeElement) document.activeElement.blur(); const no=(t,e)=>{ msg.textContent=t; if(e) $(e).scrollIntoView({block:'start'}); }; msg.textContent='';
  if($('go').disabled) return no('রিপোর্ট পড়া হচ্ছে, একটু অপেক্ষা করুন।'); if(todoN()) return void go();
  gather(); const V=Object.values(BL.vals), has=V.length||Object.keys(BL.qual).length;
  if(!BL.sy.length&&!has) return no('রোগীর অন্তত একটি সমস্যা লিখুন, বা রক্তের রিপোর্ট দিন। সমস্যা লিখে নিচের তালিকা থেকে বাছুন।');
  if(!BL.me.sex||!(BL.me.age>=0&&BL.me.age<=120)) return no('উপরে রোগী (পুরুষ/নারী) ও বয়স দিন। রোগ ও স্বাভাবিক মান এর উপর নির্ভর করে।');
  const bad=V.filter(o=>o.why); if(bad.length){ if(!BL.wait) check(); return no(`রক্তের ${bn(bad.length)}টি মান এখনো নিশ্চিত করা হয়নি (${bad.map(o=>Blood.T[o.k][0]).join(', ')})। উপরে ঠিক করুন, "ঠিক আছে" চাপুন বা বাদ দিন।`); }
  BL.wait=false; BL.ask=0; if(BL.pid&&has&&!BL.had) back2(); if(!BL.pid&&BL.sy.length){ BL.pid=Date.now(); BL.had=!!has; } BL.on='v'; ptbox(); gather(); rep1(); verdict(); }
// the first result turns the visit into a return visit: keep the first-day diseases and the tests ordered, to compare with
function back2(){ if(BL.base) return; BL.base=BL.top0||[]; BL.tests=(BL.now||[]).slice(); ptbox(); }
// foot of the patient's page: photos of blood reports, then the other results to tick
function rep1(){ const o=$('rout'), n=Object.keys(BL.vals).length+Object.keys(BL.qual).length; if(!n){ o.replaceChildren(); return; } const w=el('div','row'), e=el('button','b s','View or edit values (মান দেখুন বা বদলান)'); e.onclick=()=>{ check(); $('rout').scrollIntoView({block:'start'}); }; w.append(e); if(!BL.pages.length){ const m=el('button','b s','Add report photos (রিপোর্টের ছবি দিন)'); m.onclick=more2; w.append(m); } o.replaceChildren(el('p','',`রক্তের ${bn(n)}টি মান ধরা হয়েছে।`),w); }
function ticks(R){ const box=$('rtick'), W=BL.who, dn=t=>Invest.done(t,BL.vals,BL.qual,BL.fnd), open=!!box.querySelector('.oth[open]'), L=[...new Set(BL.base?BL.tests:BL.now||[])].filter(t=>Invest.T[t]), left=L.filter(t=>!dn(t)).length, any=Object.keys(BL.vals).length||Object.keys(BL.qual).length||Object.values(BL.fnd).some(a=>a.length); box.replaceChildren();
  box.append(el('h2','','Other test results (অন্য পরীক্ষার ফল এলে এখানে দিন)'),el('h3','','ECG, X-ray, USG etc. (ইসিজি, এক্স-রে, আল্ট্রাসাউন্ড ইত্যাদি)'),el('p','hint',L.length?left?`রিপোর্টে যা লেখা আছে তা চাপুন। ${bn(L.length)}টির মধ্যে ${bn(left)}টির ফল বাকি।`:'সব পরীক্ষার ফল দেওয়া হয়েছে।':'রিপোর্টে যা লেখা আছে তা চাপুন।')); L.forEach(t=>box.append(result(t,dn(t)))); if(BL.extra.length) box.append(el('p','hint','আপনার যোগ করা পরীক্ষা: '+BL.extra.join(', ')+'। এগুলোর ফল নিজে মিলিয়ে দেখুন।'));
  const m=el('details','oth'), g=el('div'); m.open=open; m.append(el('summary','','Tests not on the list (তালিকার বাইরের পরীক্ষার ফল দিন)'),g); Object.keys(Invest.F).filter(t=>!L.includes(t)&&Invest.allow(t,W)).forEach(t=>g.append(result(t,dn(t)))); box.append(m);
  if(any&&R&&R.top.length){ const d=el('div','ask'), w=el('div','row'), b=el('button','b','See full result (পুরো ফল দেখুন)'); d.append(el('h3','','Possible now (রিপোর্ট মিলিয়ে এখন সম্ভাব্য)')); R.top.forEach((x,i)=>{ const q=el('p','',`${bn(i+1)}. ${two(x.bn,x.en)}`); d.append(q); }); b.onclick=()=>$('out').scrollIntoView({block:'start'}); w.append(b); d.append(w); box.append(d); } }
// saved on this phone only, by serial number; no name is asked for
function save(R){ const L=book(), old=L.find(p=>p.id===BL.pid), first=!BL.base;
  const p={...(old||{}),id:BL.pid,sl:BL.sl,me:BL.me,sy:BL.sy,no:BL.no,skip:BL.skip,dur:BL.dur,vit:BL.vit,fnd:BL.fnd,extra:BL.extra,dx:BL.dx,rx:BL.rx,at:Date.now()};
  if(R&&first) BL.top0=p.top=R.top.filter(d=>R.pm[d.id]!==undefined).map(d=>({id:d.id,bn:d.bn,en:d.en,p:R.pm[d.id]})); p.tests=first?(BL.now||[]):BL.tests; if(R&&!first) p.last=R.top.map(d=>({bn:d.bn,en:d.en}));
  return put([p,...L.filter(x=>x!==old)]); }
function keep(R){ if(!save(R)) $('out').append(el('div','note r','এই ফোনে রোগীর তথ্য রাখা গেল না (প্রাইভেট মোড বা জায়গা শেষ)। পরীক্ষার তালিকা কপি করে রাখুন।')); else $('out').append(el('p','hint',`রোগী নং ${bnd(String(BL.sl))} এই ফোনে রাখা হয়েছে। রিপোর্ট নিয়ে এলে "রোগী দেখা" ট্যাবে নম্বর চেপে খুলে রিপোর্ট দিন।`)); }
// ticks kept before the English names came in: find the same line by what is left without names
const rkey=s=>s.replace(/[ঀ-৿\s()-]/g,''), ticked=(A,id)=>{ const P=Rx.get(id), full=y=>y.replace(/[A-Z][a-z-]+(?: [a-z]+){0,4} \([^()A-Za-z]+\)/g,''); return P?A.map(x=>P.drugs.includes(x)?x:P.drugs.find(y=>[x,full(x)].some(z=>rkey(full(y))===rkey(z)))||x):A; };
function openPt(p){ BL=fresh(); Object.assign(BL,{pid:p.id,sl:p.sl,me:p.me,sy:p.sy,no:p.no,skip:p.skip||[],dur:p.dur||Object.fromEntries(p.span?p.sy.filter(s=>!NOTIME.has(s)).map(s=>[s,p.span]):[]),vit:p.vit||{},fnd:p.fnd||{},extra:p.extra||[],dx:p.dx||'',rx:ticked(p.rx||[],p.dx),tests:p.tests||[],base:p.top||[],on:'v',ask:2}); tab('pt'); scrollTo(0,0); }
// patients kept before both names were stored: look the English one up
const named=d=>{ const b=d.bn||d, z=d.en?d:Clinic.DZ.find(x=>x.id===d.id||x.bn===b); return two(b,z&&z.en); };
function ptlist(){ const out=$('out'), L=book(); out.replaceChildren(el('h2','','Treatment (চিকিৎসা)'),el('p','hint','উপরের বোতাম চাপলে সম্ভাব্য রোগ ও পরীক্ষার নিচে এই অংশ খুলবে। চূড়ান্ত রোগটি চাপলে তার প্রথম ধাপের চিকিৎসা আসবে।'),el('h2','',L.length?'Previous patients (আগের রোগী)':'How it works (যেভাবে কাজ করে)')); out.firstChild.id='rxsoon';
  if(!L.length){ const o=el('ol'); ['রোগীর বয়স, সমস্যা ও প্রতিটি সমস্যা কতদিন ধরে তা লিখুন।','রক্তের রিপোর্ট সাথে থাকলে "রক্ত রিপোর্ট" অংশে ছবি দিন। না থাকলে এই ধাপ বাদ দিন।','বোতাম চাপুন। রিপোর্ট থাকলে অ্যাপ সমস্যা ও রিপোর্ট মিলিয়ে, না থাকলে শুধু সমস্যা দেখে সর্বোচ্চ তিনটি সম্ভাব্য রোগ ও দরকারি পরীক্ষার ছোট তালিকা দেবে। আপনি বাদ বা যোগ করে কপি করুন।','ফলের নিচে "চিকিৎসা" অংশে চূড়ান্ত রোগটি চাপুন। প্রথম ধাপের ওষুধ, ডোজ ও সতর্কতা আসবে।','পরে রিপোর্ট এলে একই পাতায় দিন (অন্য দিন এলে "আগের রোগী" থেকে রোগীকে খুলুন)। অ্যাপ আগের উপসর্গের সাথে মিলিয়ে নতুন ফল দেখাবে।'].forEach(x=>o.append(el('li','',x))); out.append(o,el('p','hint','রোগীর তথ্য শুধু আপনার ফোনে থাকে, কোথাও যায় না। ব্রাউজারের ডেটা মুছলে তা হারিয়ে যাবে। নামের বদলে সিরিয়াল নম্বর ব্যবহার করুন।')); return; }
  const i=el('input'), box=el('div'), l=el('label','','Search by serial no. (সিরিয়াল নম্বর দিয়ে খুঁজুন)'); i.type='text'; i.id='ptq'; l.htmlFor='ptq'; i.autocomplete='off';
  const show=()=>{ const q=i.value.replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c)).trim().toLowerCase(), M=L.filter(p=>!q||String(p.sl).toLowerCase().includes(q)); box.replaceChildren(...M.slice(0,30).map(p=>{ const d=el('div','ptr'), b=el('button','f'), x=el('button','del','Delete (মুছুন)'), t=el('div','t'); t.append(el('span','n',`নং ${bnd(String(p.sl))}`),el('span','',day(p.id))); b.append(t,el('small','',WHO(p.me)+'। '+p.sy.filter(s=>Clinic.SY[s]).map(syn).join('; ')),el('small','',(p.dx?'চূড়ান্ত: ':'সম্ভাব্য: ')+(p.dx&&Clinic.DZ.some(d=>d.id===p.dx)?[Clinic.DZ.find(d=>d.id===p.dx)]:p.last||p.top||[]).map(named).join('; '))); b.onclick=()=>openPt(p); x.setAttribute('aria-label',`রোগী নং ${bnd(String(p.sl))} মুছুন`); x.onclick=()=>{ if(x.dataset.s){ put(book().filter(y=>y.id!==p.id)); ptlist(); } else { x.dataset.s=1; x.textContent='Delete? (সত্যিই মুছবেন?)'; } }; d.append(b,x); return d; })); if(!M.length) box.append(el('p','hint','এই নম্বরে কেউ নেই।')); else if(M.length>30) box.append(el('p','hint',`আরও ${bn(M.length-30)} জন আছে, নম্বর দিয়ে খুঁজুন।`)); };
  i.oninput=show; if(L.length>5) out.append(l,i); out.append(box,el('p','hint','শুধু এই ফোনে রাখা। ব্রাউজারের ডেটা মুছলে হারিয়ে যাবে।')); show(); }
// first-visit diseases against the picture now
function moved(out,R){ const M=Invest.compare(BL.base,R.pm), any=Object.keys(BL.vals).length||Object.keys(BL.qual).length||Object.values(BL.fnd).some(a=>a.length); if(!any||!M.length) return; const d=el('div','bv'); d.append(el('h3','','Compared with first visit (প্রথম দিনের তুলনায়)')); M.forEach(m=>{ const t=el('div','t'); const z=m.en||(Clinic.DZ.find(x=>x.id===m.id)||{}).en; t.append(el('span','n',two(m.bn,z)),el('span',m.dir>0?'hot':'',m.dir>0?'More likely ↑ (সম্ভাবনা বেড়েছে)':m.dir<0?'Less likely ↓ (সম্ভাবনা কমেছে)':'Unchanged (আগের মতোই)')); d.append(t); }); out.append(d); }
function invlist(out,R,SL,W){
  const P=Invest.plan(SL,R.top,W,{dur:BL.dur,vit:BL.vit}), ret=!!BL.base, dn=t=>Invest.done(t,BL.vals,BL.qual,BL.fnd), T=Invest.T, box=el('div','inv'); let chosen=[];
  const nm=t=>T[t]?Invest.label(t,W):t, sync=()=>{ BL.now=chosen.slice(); if(BL.pid){ if(ret) BL.tests=BL.tests.concat(chosen.filter(t=>!BL.tests.includes(t))); save(); } cnt(); if(BL.pid) ticks(R); };
  const line=(t,on)=>{ const l=el('label','ck'), c=el('input'), x=el('span'); c.type='checkbox'; c.checked=on; x.append(el('b','',t.name),el('small','',[t.why&&t.why.length?'Reason (কারণ): '+t.why.map(y=>two(y.bn,y.en)).join(', '):'',t.note,t.x&&W.preg?'গর্ভাবস্থায় খুব দরকার হলে তবেই':''].filter(Boolean).join('। '))); l.append(c,x); if(on&&!chosen.includes(t.id)) chosen.push(t.id); c.onchange=()=>{ BL.pick[t.id]=c.checked; chosen=chosen.filter(y=>y!==t.id); if(c.checked) chosen.push(t.id); if(ret&&!c.checked) BL.tests=BL.tests.filter(y=>y!==t.id); sync(); }; return l; };
  const grp=(h,A,on,hot)=>{ A=A.filter(t=>!dn(t.id)&&!(ret&&BL.tests.includes(t.id))); if(!A.length) return; const x=el('h4',hot?'hot':'',h); box.append(x,...A.map(t=>line(t,BL.pick[t.id]??on))); };
  const txt=()=>[`No. ${BL.sl||''}   ${W.sex==='F'?'F':'M'}, ${ageE(W.age)}   ${new Date().toLocaleDateString('en-GB')}`,'Investigations:',...[...chosen.map(nm),...BL.extra].map((x,i)=>`${i+1}. ${x}`)].join('\n');
  const cb=el('button','b','Copy list (তালিকা কপি করুন)'), cnt=()=>{ const n=chosen.length+BL.extra.length; cb.disabled=!n; cb.textContent=n?`Copy ${n} test${n>1?'s':''} (${bn(n)}টি পরীক্ষা কপি করুন)`:'Copy list (তালিকা কপি করুন)'; };
  const bed=P.bed.filter(t=>!dn(t.id)&&!(ret&&BL.tests.includes(t.id)));
  if(!ret&&bed.length) box.append(el('h4','','In the chamber (চেম্বারেই করুন)'),...bed.map(t=>line(t,BL.pick[t.id]??t.id==='ecg')));
  if(ret){ grp('May also help (আরও যে পরীক্ষা কাজে লাগতে পারে)',[...P.now,...P.first],false); }
  else { grp('Do today (আজই করুন)',P.now,true,1); grp('Do first (প্রথমে করুন)',P.first,true); grp('Later, if needed (পরে, দরকার হলে)',P.later,false); }
  if(!box.childElementCount&&ret){ BL.now=[]; return; }
  out.append(el('h3','',ret?'Next investigations (পরের পরীক্ষা)':'Investigations (যে পরীক্ষাগুলো দরকার)')); if(!box.childElementCount) out.append(el('p','','এই রোগগুলো সাধারণত দেখেই ধরা যায়, আলাদা পরীক্ষা লাগে না।')); else if(!ret) out.append(el('p','hint','সব রোগীর সব পরীক্ষা লাগে না। দেখে টিক তুলে দিন বা যোগ করুন।'));
  out.append(box); const ax=el('div','bi'), ai=el('input'), ab=el('button','b s','Add (যোগ)'), al=el('div','chips'); ai.type='text'; ai.placeholder='অন্য পরীক্ষা লিখুন'; ai.setAttribute('aria-label','অন্য পরীক্ষা'); ai.maxLength=60; const ch=()=>{ al.replaceChildren(...BL.extra.map(x=>{ const b=el('button','chip',x+' ×'); b.setAttribute('aria-label',x+' বাদ দিন'); b.onclick=()=>{BL.extra=BL.extra.filter(y=>y!==x);ch();sync();}; return b; })); al.hidden=!BL.extra.length; }; ab.onclick=()=>{ const v=ai.value.trim(); if(v&&!BL.extra.includes(v)) BL.extra.push(v); ai.value=''; ch(); sync(); }; ai.onkeydown=e=>{ if(e.key==='Enter'&&!e.isComposing) ab.onclick(); }; ax.append(ai,ab);
  const w=el('div','row'); cb.onclick=async()=>{ const t=txt(); try{ await navigator.clipboard.writeText(t); }catch{ const a=el('textarea'); a.value=t; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } cb.textContent='Copied (কপি হয়েছে)'; setTimeout(cnt,1500); };
  w.append(cb); out.append(ax,al,w); ch(); BL.now=chosen.slice(); cnt();
}
// last step: the doctor settles on one disease, then sees its first-line plan
const DZI=Object.fromEntries(Clinic.DZ.map(d=>[d.id,d])), dzOf=id=>DZI[id]||Clinic.DZ.filter(d=>(d.b||[]).includes(id)).sort((a,b)=>b.pr-a.pr)[0];
function findDz(q){ const n=q.toLowerCase().trim(), L=[]; if(n.length<2) return L; for(const d of Clinic.DZ){ const e=d.en.toLowerCase(), i=e.indexOf(n), j=d.bn.toLowerCase().indexOf(n), s=i===0||j===0?0:i>0&&/\W/.test(e[i-1])||j>0&&/[\s(]/.test(d.bn[j-1])?1:i>0||j>0?2:-1; if(s>=0&&Clinic.okWho(d,BL.who)>0) L.push([s,-d.pr,d]); } return L.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,6).map(x=>x[2]); }
function treat(out,R){
  const top=[...new Set(R.top.flatMap(d=>[d.id,...(d.sub||[]).map(x=>x.id)]).map(dzOf).filter(Boolean))], box=el('div','rx'), pl=el('div'), ch=el('div','chips'); box.id='rx';
  const set=id=>{ if(BL.dx!==id){ BL.dx=id; BL.rx=[]; } if(BL.pid) save(); draw(); };
  const draw=()=>{ const L=[...top]; if(BL.dx&&DZI[BL.dx]&&!L.includes(DZI[BL.dx])) L.push(DZI[BL.dx]); ch.replaceChildren(...L.map(d=>{ const b=el('button','chip dz'); b.append(el('span','',two(d.bn,d.en))); b.setAttribute('aria-pressed',BL.dx===d.id); b.onclick=()=>set(BL.dx===d.id?'':d.id); return b; })); pl.replaceChildren(); if(DZI[BL.dx]) plan(pl,DZI[BL.dx],R,!top.length||top.includes(DZI[BL.dx])); };
  const s=el('div','rxs'), l=el('label','','Search another disease (অন্য রোগ হলে লিখে খুঁজুন)'), i=el('input'), g=el('div','sug'); i.type='text'; i.id='rxq'; l.htmlFor='rxq'; i.autocomplete='off'; i.placeholder='যেমন: gout, গেঁটে বাত'; i.oninput=()=>{ const q=i.value.trim(), F=findDz(q); g.replaceChildren(...F.map(d=>{ const b=el('button'); b.type='button'; b.append(el('span','',two(d.bn,d.en))); b.onclick=()=>{ i.value=''; g.replaceChildren(); set(d.id); }; return b; })); if(q.length>1&&!F.length) g.append(el('p','hint','এই নামে পাওয়া যায়নি। ইংরেজি নামে লিখে দেখুন।')); }; s.append(l,i,g);
  box.append(el('h2','','Treatment (চিকিৎসা)'),el('p','hint',top.length?'চূড়ান্তভাবে যে রোগ ধরছেন সেটি চাপুন। তার প্রথম ধাপের চিকিৎসা আসবে।':'চূড়ান্ত রোগটি লিখুন। তার প্রথম ধাপের চিকিৎসা আসবে।'),ch,s,pl); draw(); out.append(box);
}
function plan(box,d,R,known){
  const p=Rx.get(d.id), W=BL.who; box.append(el('h3','',two(d.bn,d.en))); if(!known) box.append(el('p','note','এই রোগ উপরের সম্ভাব্য তালিকায় নেই। উপসর্গ ও রিপোর্টের সাথে আবার মিলিয়ে নিন।'));
  if(!p){ box.append(el('p','',`এই রোগের চিকিৎসা এখনো যোগ হয়নি।${d.pg?` Davidson ২৫তম সংস্করণ, পৃষ্ঠা ${bnd(d.pg)} দেখুন।`:''}`)); return; }
  const list=(h,A,c)=>{ if(!A.length) return; const u=el('ul',c||''); A.forEach(x=>u.append(el('li','',x))); box.append(el('h4',c||'',h),u); };
  if(p.now){ const n=el('div','note r'); n.append(el('b','','Now (এখনই): '),el('span','',p.now)); box.append(n); }
  const A=Rx.alerts(p,W,BL.vals,BL.vit,R.egfr); if(A.length){ const n=el('div','note'), u=el('ul'); A.forEach(x=>u.append(el('li','',x))); n.append(el('b','','Caution for this patient (এই রোগীর জন্য সাবধান)'),u); box.append(n); }
  const cb=el('button','b'), lab=()=>{ const n=BL.rx.length; cb.textContent=n?`Copy ${n} treatment${n>1?'s':''} and advice (${bn(n)}টি চিকিৎসা ও পরামর্শ কপি করুন)`:'Copy advice (পরামর্শ কপি করুন)'; };
  box.append(el('h4','','First-line treatment (প্রথম ধাপের চিকিৎসা)'),el('p','hint','যেগুলো দেবেন টিক দিন। "or" মানে যেকোনো একটি।')); p.drugs.forEach(x=>{ const l=el('label','ck'), c=el('input'); c.type='checkbox'; c.checked=BL.rx.includes(x); c.onchange=()=>{ BL.rx=p.drugs.filter(y=>y===x?c.checked:BL.rx.includes(y)); if(BL.pid) save(); lab(); }; l.append(c,el('span','',x)); box.append(l); });
  list('Other measures and advice (অন্য ব্যবস্থা ও পরামর্শ)',p.care); list('Cautions and when to review (সতর্কতা ও কখন আবার দেখবেন)',p.warn);
  box.append(el('p','hint',(k=>{ const pg=p.src.slice(1)||d.pg, at=pg?`, পৃষ্ঠা ${bnd(pg)}`:''; return k==='W'?'Davidson ২৫তম সংস্করণে এই রোগের চিকিৎসা পাওয়া যায়নি। নিচের উৎসের সাথে মেলানো। উৎসে যে ওষুধ বা ডোজ নেই তা সাধারণ চিকিৎসা-জ্ঞান থেকে।':k==='G'?'Davidson ২৫তম সংস্করণে এই রোগের চিকিৎসা পাওয়া যায়নি। সাধারণ চিকিৎসা-জ্ঞান থেকে লেখা, কোনো নির্দেশিকার সাথে যাচাই হয়নি।':k==='R'?`Davidson ২৫তম সংস্করণে এই রোগের আলাদা চিকিৎসা নেই। কাছাকাছি রোগের চিকিৎসা (Davidson${at}) আর প্রচলিত নির্দেশিকা মিলিয়ে লেখা।`:`Source (উৎস): Davidson ২৫তম সংস্করণ${at}${k==='M'?'। বইয়ে যে ওষুধ বা ডোজ নেই তা প্রচলিত নির্দেশিকা থেকে':''}।`; })(p.src[0])+' ডোজ প্রাপ্তবয়স্কের। দেওয়ার আগে ওষুধে allergy, Asthma (হাঁপানি), Ulcer (আলসার), কিডনি-লিভারের রোগ ও চলমান ওষুধ জিজ্ঞেস করুন। চূড়ান্ত সিদ্ধান্ত চিকিৎসকের।'));
  if(p.src[0]==='W'){ const n=el('p','hint','Source (উৎস): '); p.src.slice(1).split('~~').forEach((x,i)=>{ const [name,u]=x.split('~'), a=el('a','',name); a.href=u; a.target='_blank'; a.rel='noopener noreferrer'; if(i) n.append(', '); n.append(a); }); box.append(n); }
  const w=el('div','row'); cb.onclick=async()=>{ const t=[`No. ${BL.sl||''}   ${W.sex==='F'?'F':'M'}, ${ageE(W.age)}   ${new Date().toLocaleDateString('en-GB')}`,`Diagnosis: ${two(d.bn,d.en)}`,...(BL.rx.length?['Rx:',...BL.rx.map((x,i)=>`${i+1}. ${x.replace(/^or /,"")}`)]:[]),...(p.care.length?['Advice (পরামর্শ):',...p.care.map(x=>'- '+x)]:[])].join('\n'); try{ await navigator.clipboard.writeText(t); }catch{ const a=el('textarea'); a.value=t; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } cb.textContent='Copied (কপি হয়েছে)'; setTimeout(lab,1500); }; w.append(cb); box.append(w); lab();
}
// one test of the return visit: the doctor ticks what the report says
function result(t,ok){ const neg=/^(afb|upreg|vdrl|hivt|rk39|scrubt|leptt|covt|hpyl|mt|ttg|anca|dsdna|chikp)$/.test(t), ok0=neg?'Negative (নেগেটিভ)':'Normal (স্বাভাবিক)', F=Invest.F[t], n=Invest.label(t,BL.who), d=el('details','res'), now=BL.fnd[t]||[], s=el('summary'); s.append(el('span','',n),el('small',ok?'hot':'',now.length?now.map(f=>f==='ok'?ok0:two(Clinic.FD[f].bn,Clinic.FD[f].en)).join('; '):ok?'মান পাওয়া গেছে':'বাকি')); d.append(s);
  if(!F){ d.append(el('p','hint',Invest.done(t,{[({crp:'crp',cbc:'hb',glu:'rbs',fbs:'fbs',cr:'cr',ele:'na',lft:'alt',inr:'inr',lipid:'chol',tsh:'tsh',ferr:'fer',b12:'b12',vitd:'vitd',pth:'pth',uacr:'acr',ra:'ra',ua:'ua',ca:'ca',mg:'mg',ret:'ret',ck:'ck',bnp:'bnp'})[t]||'-']:1},{})||['ns1','dengm','malp','hbs','hcvt','ana','hepv'].includes(t)?'উপরে "রক্ত রিপোর্ট" অংশে ছবি বা মান দিন।':'এই পরীক্ষার ফল অ্যাপ হিসাবে নেয় না, নিজে মিলিয়ে দেখুন।')); return d; }
  const g=el('div','chips'); [{id:'ok',bn:ok0},...F.filter(f=>Invest.fitF(f.id,BL.who)||now.includes(f.id))].forEach(f=>{ const b=el('button','chip'); b.append(el('span','',two(f.bn,f.en))); b.setAttribute('aria-pressed',now.includes(f.id)); b.onclick=()=>{ let a=BL.fnd[t]||[]; a=a.includes(f.id)?a.filter(x=>x!==f.id):f.id==='ok'?['ok']:[...a.filter(x=>x!=='ok'),f.id]; if(a.length) BL.fnd[t]=a; else delete BL.fnd[t]; const y=d.getBoundingClientRect().top; back2(); gather(); verdict(1); const e=[...document.querySelectorAll('.res')].find(z=>z.dataset.t===t); if(e){ e.open=true; const q=e.closest('.oth'); if(q) q.open=true; scrollBy(0,e.getBoundingClientRect().top-y); } }; g.append(b); }); d.dataset.t=t; d.append(g); const hi=Invest.hint(t,BL.who); if(hi) d.append(el('small','hint',hi)); return d; }
async function go(){
  const my=++job; $('go').disabled=true; const d=el('div'); d.append(el('h2','','Analysing… (বিশ্লেষণ চলছে)')); const p=el('progress'); p.id='pg'; p.max=1; p.value=0; const pt=el('p','hint',''); pt.id='pgt'; d.append(p,pt,el('p','hint','প্রথমবার মডেল নামাতে কিছু সময় লাগবে।')); ro().replaceChildren(d); if(innerWidth<=820) d.scrollIntoView({block:'center'}); await paint();
  try{ await ({ecg:runECG,cxr:runCXR,blood:runBlood,pt:runBlood})[mode](my); if(my===job&&innerWidth<=820) ro().scrollIntoView({block:'start'}); }catch(e){ console.error(e); if(my===job) say('বিশ্লেষণ করা গেল না। ইন্টারনেট দেখে আবার চেষ্টা করুন। ('+String(e.message||e).slice(0,120)+')',1); }
  if(my===job) $('go').disabled=false;
}
function reset(){ job++; src=null; $('go').disabled=false; $('file').value=''; const p=mode==='pt'; $('rep').hidden=!p; $('rout').replaceChildren(); $('rtick').replaceChildren(); if(p) $('rphoto').append($('drop'),$('work')); else { $('step').after($('drop')); $('pt3').after($('work')); } $('drop').hidden=false; $('new').hidden=p; $('go').hidden=false; $('work').hidden=true; if(withSy()) BL=fresh(); cur=null; symbox(); ptbox(); $('rot').before($('go')); $('pages').hidden=true; $('pages').replaceChildren(); $('file').multiple=bm(); document.querySelector('label[for=file]').textContent=bm()?'Add report photos (একাধিক রিপোর্টের ছবি দিন)':'Take or choose photo (ছবি তুলুন বা বাছুন)'; $('demo').textContent=bm()?'Type values (ছবি ছাড়া মান লিখে দিন)':'Try a sample (নমুনা ছবি দিয়ে দেখুন)'; $('go').textContent=bm()?'Read report (রিপোর্ট পড়ুন)':'Analyse (বিশ্লেষণ করুন)'; $('step').textContent=TXT[mode].step; $('dropt').textContent=TXT[bm()?'blood':mode].drop; acc(); }
// the patient in hand stays when the doctor moves between tabs
function tab(m,K=BL){ mode=m; for(const k of['pt','ecg','cxr']) $('t-'+k).setAttribute('aria-selected',k===m); reset(); if(!K) return; BL=K; ptbox(); if(!withSy()) return; symbox(); const p=BL.pages[0]; if(p) view(p); gather(); if(BL.on||BL.pid&&BL.sy.length) verdict(1); if(BL.wait) check(); else rep1(); }
async function how(){ const box=$('rhow'); if(box.firstChild) return; const d=el('details'), o=el('ol'), h=el('p','hint'); ['রোগীর সব রিপোর্টের ছবি একসাথে নেয় ও প্রতিটি পরীক্ষার মান পড়ে।','আপনি রোগীর ৩–৪টি উপসর্গ লিখে দেন (না দিলেও চলে)।','আপনি মানগুলো মিলিয়ে দেখেন, ভুল থাকলে ঠিক করেন, তারপর নিচের বোতাম চাপেন।','উপসর্গ ও মান মেডিসিনের প্রচলিত মানদণ্ডের সাথে মিলিয়ে সর্বোচ্চ তিনটি সম্ভাব্য diagnosis, কারণ ও পরের পরীক্ষা দেখায়। দরকার হলে আরও দু-একটি তথ্য জানতে চায়।'].forEach(x=>o.append(el('li','',x))); d.append(el('summary','','How blood reports work (রক্ত রিপোর্ট যেভাবে কাজ করে)'),o,h); box.append(d); try{ if(!cfg) cfg=await (await fetch('config.json')).json(); h.textContent=cfg.blood.about; }catch{} }
async function acc(){ // accuracy table, straight from the test results
  const out=$('out'), my=job; if(mode==='pt'){ ptlist(); how(); return; } try{ if(!cfg) cfg=await (await fetch('config.json')).json(); }catch{return;} if(my!==job||src||BL.on) return;
  const a=cfg[mode].acc, d=el('div'); d.append(el('h2','','How accurate? (কতটা নির্ভুল?)'),el('p','hint',mode==='ecg'?cfg.ecg.about:cfg.cxr.about));
  const s=el('div','scroll'), t=el('table'), h=el('tr'); ['ফল','রোগ থাকলে ধরে','না থাকলে ঠিক বলে'].forEach(x=>h.append(el('th','',x))); t.append(h);
  a.forEach(r=>{const q=el('tr'); const n=(mode==='ecg'?ECG:CXR)[r[0]], c=el('td','',two(n[1],n[0])); q.append(c,el('td','',pc(r[1])),el('td','',pc(r[2]))); t.append(q);}); s.append(t); d.append(s); out.replaceChildren(d);
}
const got=fs=>bm()?addPages(fs):file(fs[0]); $('file').onchange=e=>got(e.target.files); $('new').onclick=()=>tab(mode); $('go').onclick=go;
$('demo').onclick=async()=>{ if(bm()){ src=null; job++; check(); if(innerWidth<=820) ro().scrollIntoView({block:'start'}); return; } try{ if(!cfg) cfg=await (await fetch('config.json')).json(); const d=cfg.demo[mode]; if(d.lay) $('lay').value=d.lay; $('spd').value='25'; $('gain').value='10'; await load(d.file,d.quad); go(); }catch{say('নমুনা ছবি আনা গেল না।',1);} };
$('rot').onclick=()=>{ if(bm()){ if(!cur||$('go').disabled) return; src=spin(src); cur.rot=(cur.rot+1)%4; cur.quad=quad=Ocr.paper(src); cur.th=thumb(src); cur.read=null; show(); thumbs(); return; } const c=el('canvas'); c.width=src.height; c.height=src.width; const g=c.getContext('2d',{willReadFrequently:true}); g.translate(c.width,0); g.rotate(Math.PI/2); g.drawImage(src,0,0); src=c; frame(); };
$('t-pt').onclick=()=>tab('pt'); $('t-ecg').onclick=()=>tab('ecg'); $('t-cxr').onclick=()=>tab('cxr');
for(const k of['lay','spd','gain']){ try{const v=localStorage.getItem('ecg-'+k); if(v&&[...$(k).options].some(o=>o.value===v)) $(k).value=v;}catch{} $(k).onchange=()=>{try{localStorage.setItem('ecg-'+k,$(k).value);}catch{} if(src)place();}; }
const dz=$('drop'); dz.ondragover=e=>{e.preventDefault();dz.classList.add('over');}; dz.ondragleave=()=>dz.classList.remove('over'); dz.ondrop=e=>{e.preventDefault();dz.classList.remove('over');got(e.dataTransfer.files);};
const VER=(document.querySelector('script[src^="app.js"]').src.split('v=')[1]||'').replace(/\d/g,c=>'০১২৩৪৫৬৭৮৯'[c]);
$('foot').innerHTML='<h3 style="margin-top:0">Good to know (যা জেনে রাখা দরকার)</h3><p>এটি গবেষণামানের সফটওয়্যার। কোনো ঔষধ প্রশাসনের অনুমোদিত চিকিৎসা যন্ত্র নয়। প্রতিটি ফল একজন চিকিৎসক মিলিয়ে দেখবেন। শিশুদের ইসিজি ও এক্স-রেতে যাচাই করা হয়নি, রক্তের রিপোর্টে শিশু ও গর্ভবতীর আলাদা স্বাভাবিক সীমা ধরা হয়, তবে আসল রোগীতে যাচাই হয়নি।</p><p class="hint">ইসিজি মডেল এই অ্যাপের জন্য <a href="https://physionet.org/content/ptb-xl/">PTB-XL</a> (CC BY 4.0) ডেটায় তৈরি। এক্স-রে মডেল <a href="https://github.com/mlmed/torchxrayvision">TorchXRayVision</a>। নমুনা এক্স-রে: <a href="https://github.com/ml-workgroup/covid-19-image-repository">COVID-19 Image Repository</a>, Hannover (CC BY 3.0)। রিপোর্টের লেখা পড়া: <a href="https://github.com/PaddlePaddle/PaddleOCR">PaddleOCR</a> (Apache 2.0)।</p><p class="hint">অ্যাপের সংস্করণ: '+VER+'</p>';
tab(['#cxr','#ecg'].includes(location.hash)?location.hash.slice(1):'pt');
}
