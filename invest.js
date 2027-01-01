// First visit: likely diseases -> a short investigation list. Return visit: what changed once the reports came.
const Invest=(()=>{
const I=typeof KBI!=='undefined'?KBI:require('./kbi.js'), C=typeof Clinic!=='undefined'?Clinic:require('./clinic.js');
const T={}, P=[], D={}, F={};
for(const l of I.T.split('\n')){ const [id,name,note,cost,f]=l.split('|'); T[id]={id,name,note,cost:+cost,bed:f.includes('b'),w:f.includes('w'),x:f.includes('x')}; }
const toks=s=>s.split(' ').filter(Boolean).map(t=>({t:t.replace(/[!~]$/,''),k:/!$/.test(t)?2:/~$/.test(t)?0:1}));
for(const l of I.P.split('\n')){ const [s,t,c]=l.split('|'); P.push({s:s.split(','),t:toks(t),c:(c||'').split(' ').filter(Boolean)}); }
for(const l of I.D.split('\n')){ const [id,t]=l.split('|'); D[id]=toks(t); }
for(const l of I.F.split('\n')){ const [t,id,en,bn]=l.split('|'); (F[t]=F[t]||[]).push({id,en,bn}); }
const has=(sel,s)=>sel.includes(s)||sel.some(x=>{ for(let u=C.SY[x];u&&u.up;u=C.SY[u.up]) if(u.up===s) return true; return false; });
// blood tests the app can read from a photo: which values show that the test was done
const LV={cbc:['hb','wbc','plt'],crp:['crp','esr'],glu:['rbs','fbs','ppg','a1c'],fbs:['fbs','ppg','a1c'],cr:['cr','egfr'],ele:['na','k'],lft:['bil','alt','alp','alb'],inr:['inr'],amy:['amy','lip'],ck:['ck'],trop:['trop'],bnp:['bnp'],lipid:['chol','tg','ldl'],tsh:['tsh','ft4'],ferr:['fer'],b12:['b12','fol'],vitd:['vitd'],pth:['pth'],uacr:['acr'],ra:['ra','ccp'],ua:['ua'],ca:['ca'],mg:['mg'],ret:['ret']};
const LQ={ns1:['ns1'],dengm:['dengm'],malp:['mp'],hbs:['hbsag'],hcvt:['hcv'],hivt:['hiv'],ana:['ana'],hepv:['hev','hav']};
const done=(t,vals,qual,fnd={})=>!!(fnd[t]&&fnd[t].length||(LV[t]||[]).some(k=>vals[k])||(LQ[t]||[]).some(k=>qual[k]));
// vital signs: symptoms they prove, and the ones that cannot wait
function vital(v,who){ const sy=[], bad=[], a=who.age, kid=a<13, yr=Math.floor(a);
  if(v.temp>=100.4){ sy.push('fever'); if(a>0&&a<.25) bad.push('তিন মাসের কম শিশুর জ্বর'); } if(v.temp>=104) bad.push('জ্বর খুব বেশি'); if(v.temp&&v.temp<(a<.25?96.8:95)) bad.push('শরীর খুব ঠান্ডা');
  if(v.spo2&&v.spo2<92) bad.push('অক্সিজেন কম');
  // children: upper limit of systolic about 100 + 2 x age, lower 70 + 2 x age
  const hiS=kid?Math.max(105,105+2*yr):140, hiD=kid?yr>10?72+yr:Math.max(62,62+2*yr):90, loS=a>=10||!kid?90:a<1?a>0&&a<.07?60:70:70+2*yr, vS=kid?hiS+25:who.preg?160:180, vD=kid?hiD+25:who.preg?110:120;
  const fast=!kid?130:a<1?180:a<3?165:a<6?150:140, slow=!kid?45:a<1?85:a<6?65:55;
  if(v.sys>=hiS||v.dia>=hiD) sy.push('hightbp'); if(v.sys&&v.sys<loS){ sy.push('lowbp'); bad.push('রক্তচাপ খুব কম'); } if(v.sys>=vS||v.dia>=vD) bad.push(who.preg&&v.sys<180&&v.dia<120?'গর্ভাবস্থায় রক্তচাপ বিপজ্জনক':'রক্তচাপ খুব বেশি'); if(v.pulse>=fast) bad.push('পালস খুব দ্রুত'); if(v.pulse&&v.pulse<slow) bad.push('পালস খুব ধীর');
  return {sy,bad}; }
// how long the symptoms of one family (fever, cough...) have lasted; the longest counts
const w4=x=>typeof x==='object'?{dur:x}:{span:x}, fam=(sel,x,s)=>Math.max(0,...sel.filter(a=>has([a],s)).map(a=>C.long(w4(x),a)));
// complaints that do not fit the age or sex: tell the doctor, and after menopause read period trouble as bleeding
const PER=['dysmen','menorr'];
const late=(sel,who)=>who.sex==='F'&&who.age>=56?[...new Set(sel.flatMap(x=>x==='dysmen'?['pmb','lowabd']:x==='menorr'?['pmb']:x==='amenorr'?[]:[x]))]:[...sel];
function odd(sel,who){ const r=[], nm=a=>a.map(x=>C.SY[x].bn).join(', '), on=k=>sel.filter(x=>C.ONLY[k].has(x)), f=on('F'), m=on('M'), a=who.age;
  if(who.sex==='M'&&f.length) r.push(`রোগী পুরুষ, কিন্তু সমস্যা "${nm(f)}"। রোগীর ঘরটি ঠিক আছে কি না দেখুন।`);
  if(who.sex==='F'&&m.length) r.push(`রোগী নারী, কিন্তু সমস্যা "${nm(m)}"। রোগীর ঘরটি ঠিক আছে কি না দেখুন।`);
  if(who.preg&&(a<11||a>=56)) r.push('এই বয়সে গর্ভধারণ স্বাভাবিক নয়। বয়স ঠিক আছে কি না দেখুন।');
  if(who.sex==='F'&&a>=56){ if(sel.some(x=>PER.includes(x))) r.push('এই বয়সে মাসিক থাকার কথা নয়। বয়স ঠিক আছে কি না দেখুন। ঠিক থাকলে এটি মেনোপজের পরের রক্তপাত: জরায়ুর ক্যান্সার আগে বাদ দিতে হবে।'); if(sel.includes('amenorr')) r.push('এই বয়সে মাসিক বন্ধ থাকা স্বাভাবিক, তাই এটি হিসাবে ধরা হয়নি।'); }
  const rest=sel.filter(x=>!C.fitSy(x,{...who,sex:undefined})&&!(who.sex==='F'&&a>=56&&(PER.includes(x)||x==='amenorr'))&&!(who.sex==='M'&&f.includes(x)));
  if(rest.length) r.push(`এই রোগীর বয়স বা অবস্থার সাথে "${nm(rest)}" সাধারণত মেলে না। তথ্যটা আবার দেখুন।`);
  return r; }
// a test that cannot or should not be done for this patient
const allow=(t,w)=>!(w.sex==='M'&&(T[t].w||t==='usobs'||t==='pap'||t==='upreg')||w.sex==='F'&&(t==='psa'||t==='usscr')||t==='psa'&&w.age<40||t==='pap'&&(w.age<21)||t==='upreg'&&(w.preg||w.age<11||w.age>55)||t==='bhcg'&&w.sex==='F'&&(w.age<11||w.age>55)||t==='usobs'&&!(w.preg||w.age>11&&w.age<=55)||t==='semen'&&w.age<16||(t==='spiro'||t==='pef')&&w.age<6||(t==='mmse'||t==='phq'||t==='ett')&&w.age<12||t==='lipid'&&w.age<10||t==='spcs'&&w.age<5||t==='cag'&&w.age<18||t==='dexa'&&w.age<18||t==='hvs'&&w.age<11||t==='fobt'&&w.age<18||t==='ogtt'&&w.age<10);
// a result that this patient cannot have is not offered
const fitF=(f,w)=>!(/^bprost/.test(f)&&(w.sex==='F'||w.age<35)||f==='aneur'&&w.age<35||f==='xdeg'&&w.age<25||f==='ddhi'&&w.age<1);
const label=(t,w)=>t==='uskub'&&(w.sex==='F'||w.age<35)?'USG of KUB, PVR':t==='usbr'&&w.age<35?'USG of breast ± core biopsy':t==='afb'&&w.age<8?'GeneXpert (gastric aspirate or stool)':t==='cxr'&&w.age<5?'Chest X-ray AP view':T[t].name;
// how to read a result in this patient
const hint=(t,w)=>t==='ddim'?w.preg?'গর্ভাবস্থায় D-dimer এমনিতেই বাড়ে, শুধু এর উপর ভরসা নয়।':w.age>50?`এই বয়সে সীমা ধরুন ${w.age*10} ng/mL (FEU): বয়স × ১০।`:'':t==='mt'&&w.age<5?'শিশুর BCG দেওয়া থাকলে ১০ mm-এর কম ধরবেন না।':t==='lft'&&w.age<18?'শিশুর ALP হাড় বাড়ার কারণে বেশি থাকে।':t==='ecg'&&w.age<16?'শিশুর ECG-তে V1–V3-এ T উল্টো থাকা স্বাভাবিক হতে পারে।':t==='psa'&&w.age>=40?`এই বয়সে মোটামুটি সীমা ${w.age<50?'২.৫':w.age<60?'৩.৫':w.age<70?'৪.৫':'৬.৫'} ng/mL।`:t==='spiro'&&w.age>=70?'৭০-এর পরে FEV1/FVC ০.৭০-এর একটু নিচেও স্বাভাবিক হতে পারে, LLN দেখুন।':'';
// symptoms as typed + how long + vital signs -> what the ranking uses. span: one number for all, or {symptom: n}; 1 = up to 5 days, 2 = 6-14 days, 3 = 2-4 weeks, 4 = longer
function full(sel,span,v,who){ const s=late(sel,who), add=x=>{ if(!has(s,x)) s.push(x); }; vital(v||{},who).sy.forEach(add); for(const [x,y,n] of [['fever','feverlong',3],['cough','coughlong',3],['diarrhoea','diarlong',4]]) if(fam(sel,span||0,x)>=n) add(y); if((typeof span==='number')&&span>=3&&has(s,'fever')) add('feverlong'); return s; }
// does a complaint rule apply: s<3 how long, a>55 age, +x,y with any of these, -x,y with none
const fits=(c,sel,who,sp)=>c.every(t=>{ if(t[0]==='+'||t[0]==='-') return t.slice(1).split(',').some(x=>has(sel,x))===(t[0]==='+'); const v=t[0]==='s'?sp||0:who.age, n=+t.slice(2); if(t[0]==='s'&&!v) return t==='s=0'||t==='s<3'; return t[1]==='<'?v<n:t[1]==='>'?v>n:v===n; });
// the list: weight of each test over the shown diseases and the complaint itself; few and cheap first
function plan(sel,top,who,o={}){
  const S={}, put=(t,v,k,why)=>{ if(!T[t]||!allow(t,who)) return; const x=S[t]=S[t]||{t,v:0,now:0,main:0,why:[]}; x.v+=v; if(k===2) x.now=Math.max(x.now,v); if(k) x.main+=v; if(why&&!x.why.some(y=>y.bn===why.bn)) x.why.push(why); };
  const list=top.flatMap(d=>[d,...(d.sub||[]).map(s=>({...s,p:d.p*.5}))]).filter(d=>D[d.id]), mx=Math.max(.01,...list.map(d=>d.p));
  for(const d of list){ const r=d.p/mx, w=Math.max(d.urgent?.5:.2,r)*Math.min(1,.55+mx); // a costly test waits unless its disease is a leading one
    for(const x of D[d.id]){ const k=T[x.t].cost>=3&&r<.5?0:x.k; put(x.t,w*[.3,1,1.15][k],k,{bn:d.bn,en:d.en}); } }
  const act=sel.filter(s=>!sel.some(u=>u!==s&&has([u],s))); // most specific only
  const sp=o.dur||o.span||0; let n=0; for(const p of P){ const hit=p.s.find(s=>act.some(a=>has([a],s))); if(!hit) continue; if(![...new Set(act.filter(a=>p.s.some(s=>has([a],s))).map(a=>C.long(w4(sp),a)))].some(t=>fits(p.c,sel,who,t))) continue; if(['fever','cough','dyspnoea','headache','diarrhoea','chestpain','abdpain'].includes(hit)&&!act.includes(hit)&&P.some(q=>q!==p&&q.s.some(s=>act.includes(s)))) continue; const w=n++?.5:.7; for(const x of p.t){ put(x.t,w*[.3,1,1.1][x.k],x.k,{bn:C.SY[hit].bn,en:C.SY[hit].en,sy:1}); if(x.k&&S[x.t]) S[x.t].f=1; } }
  const fv=o.dur?(has(sel,'fever')?fam(sel,sp,'fever'):Math.max(0,...Object.values(o.dur))):sp, br=o.dur?Math.max(...['cough','wheeze','dyspnoea'].map(s=>fam(sel,sp,s))):sp;
  for(const [t,d] of [['bcs',fv],['spiro',br]]) if(d===1&&S[t]&&S[t].now<.3) S[t].main=Math.min(.4,S[t].main); // not on the first days unless serious
  // dengue: antigen early, antibody later
  if(S.ns1||S.dengm){ const a=S.ns1||S.dengm, late=fv>=2; delete S.ns1; delete S.dengm; if(!(fv>=3)){ const t=late?'dengm':'ns1'; S[t]={...a,t}; } }
  if(S.fbs&&S.glu&&!S.glu.now){ S.fbs.v+=S.glu.v; delete S.glu; } if(S.fbs&&(who.preg)){ S.ogtt={...S.fbs,t:'ogtt'}; delete S.fbs; }
  if(o.vit){ if(o.vit.spo2) delete S.spo2; }
  const A=Object.values(S).map(x=>({...x,s:x.v/(1+.18*(T[x.t].cost-1))*(x.now>=.6?1.4:1)})).sort((a,b)=>b.s-a.s), out={now:[],first:[],later:[]}, B=A.filter(x=>T[x.t].bed);
  out.bed=B.filter(x=>x.main>=.3).slice(0,4);
  let c=0; for(const x of A){ if(T[x.t].bed) continue; if(x.main>=.42&&c<6&&!(T[x.t].cost>=3&&x.now<.75&&x.main<.8&&!x.f)){ out[x.now>=.6?'now':'first'].push(x); c++; } else if(x.v>=.12&&out.later.length<5) out.later.push(x); }
  for(const k in out) out[k]=out[k].map(x=>({...T[x.t],name:label(x.t,who),why:x.why.slice(0,3)}));
  return out; }
// how each of the first-visit diseases moved
function compare(before,pm){ const r=[]; for(const d of before){ const a=d.p, b=pm[d.id]||0; r.push({...d,now:b,dir:b>=Math.min(.95,a*1.25)&&b-a>.04?1:b<=a*.7&&a-b>.03?-1:0}); } return r; }
return {odd,allow,label,fitF,hint,T,F,D,P,plan,vital,full,done,compare,has};
})();
if(typeof module!=='undefined') module.exports=Invest;
