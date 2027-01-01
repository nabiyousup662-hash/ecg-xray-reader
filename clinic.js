// Symptoms + blood values -> likely diseases. Plain probability: how common, how often each symptom and each abnormal value goes with it.
const Clinic=(()=>{
const kb=typeof KB!=='undefined'?KB:require('./kb.js'), BL=typeof Blood!=='undefined'?Blood:require('./blood.js');
const P=[.02,.15,.45,.8], LP=[.03,.3,.55,.88], lg=Math.log;
const SY={}, DZ=[];
for(const l of kb.SY.split('\n')){ const [id,en,bn,al,up]=l.split('|'); SY[id]={id,en,bn,al:al||'',up:up||''}; }
const split=s=>Object.fromEntries((s||'').split(' ').filter(Boolean).map(t=>[t.slice(0,-1),+t.slice(-1)]));
for(const l of kb.DZ.split('\n')){ const [id,en,bn,pr,s,lab,lim,next,u,pg,b]=l.split('|'); DZ.push({id,en,bn,pr:+pr,s:split(s),l:split(lab),lim,next,urgent:!!u,pg,b:b?b.split(','):[]}); }
const isUp=(a,b)=>{ for(let x=SY[a];x&&x.up;x=SY[x.up]) if(x.up===b) return true; return false; }, kids={}; for(const s in SY) if(SY[s].up) (kids[SY[s].up]=kids[SY[s].up]||[]).push(s);
// descriptions so particular that a disease not listing them rarely has them
const SP=new Set('tearing posichest dermatome rigid nostool stoolease wallpain backload shiftpain suddlow radarm inflback posvert suddpalp testsudd handnight morninghead bandhead aura hungerpain woolsput pinkfroth epigback ricewater retch thunder calfpain temphead rashbutter barkc deepwound targetr redall floaters distort transvis cyclvom snakeb'.split(' '));
// chance of symptom s in disease d; 0 = the book text does not list it
function raw(d,s){ let v=d.s[s]?P[d.s[s]]:0; for(const k of kids[s]||[]) v=Math.max(v,raw(d,k)); if(!v&&SY[s].up){ const u=d.s[SY[s].up]; if(u) v=P[u]*(SP.has(s)?.04:.22); } return v; }
const wt=d=>Math.exp(.8*d.pr), W=DZ.reduce((a,d)=>a+wt(d),0), bg={}; for(const s in SY) bg[s]=Math.min(.14,Math.max(.006,DZ.reduce((a,d)=>a+wt(d)*raw(d,s),0)/W*.45));
const ps=(d,s)=>Math.max(raw(d,s),bg[s]);
// blood values grouped so that one finding is counted once
const G={hb:['hb','hct','rbc'],mcv:['mcv','mch'],wbc:['wbc'],neut:['neutA','neut'],lym:['lymA','lym'],eos:['eosA','eos'],mono:['monoA','mono'],plt:['plt'],infl:['crp','esr'],ret:['ret'],glu:['a1c','fbs','ppg','rbs'],cr:['cr','urea','bun'],ua:['ua'],na:['na'],k:['k'],hco3:['hco3'],ca:['ca'],phos:['phos'],mg:['mg'],alb:['alb'],glob:['glob'],bil:['bil','dbil'],alt:['alt','ast'],alp:['alp','ggt'],ldh:['ldh'],inr:['inr'],amy:['lip','amy'],ck:['ck'],trop:['trop'],bnp:['bnp'],chol:['chol','ldl'],tg:['tg'],tsh:['tsh'],ft4:['ft4','ft3','t4','t3'],fer:['fer','tsat'],b12:['b12','fol'],vitd:['vitd'],pth:['pth'],acr:['acr'],ccp:['ccp'],ra:['ra']};
const QL={hbsag:['hbsag'],hcv:['hcv'],ns1:['ns1'],dengm:['dengm'],mp:['mp'],hiv:['hiv'],ana:['ana'],hev:['hev'],hav:['hav']};
function labs(vals,qual,who){ const o={};
  for(const g in G){ const h=G[g].filter(k=>vals[k]&&!vals[k].why); if(!h.length) continue; let st=0,key=h[0],big=0; for(const k of h){ const s=BL.state(vals[k],who); if(s&&!st){st=s;key=k;} }
    if(st){ const [lo,hi]=BL.limits(vals[key],who), v=vals[key].v, r=st>0?v/hi:lo/v; big=r>1.03?r>1.1?1:.7:.35; if(g==='hb'&&st>0) big=Math.min(1,big); } o[g]={st,key,big}; }
  for(const q in QL) if(qual[q]) o[q]={st:qual[q].pos?1:0,key:q,big:1,q:1}; return o; }
// who gets it. lim: M F P = only men, women, pregnant; m f = mostly, the other sex less often; <40 >12 = usual ages, fading outside them and nearly nil far outside
const NP=new Set('menop povf pcos pregn pdysm pmsx asherm atrovag ovhyper'.split(' '));
const okWho=(d,w)=>{ if(w.age>110) return 0; const l=d.lim||'', c=l[0]; let m=1; if(w.preg&&NP.has(d.id)) return 0; if(c==='P') m=w.preg?6:0; else if(c==='M'||c==='F'){ if(w.sex&&w.sex!==c) return 0; } else if((c==='m'||c==='f')&&w.sex&&w.sex!==c.toUpperCase()) m=.3;
  if(w.age!==undefined) for(const a of l.matchAll(/([<>])(\d+)/g)){ const n=+a[2], up=a[1]==='>', out=up?n-w.age:w.age-n; if(out>0) m*=up&&w.age<n/3||!up&&w.age>=18&&w.age>n*2.5?.001:Math.max(.01,Math.exp(-out/(n<=20?up?1.5:n<=3?.6:5:up?7:9))); } return m; };
// results of scans and other tests the doctor ticks: a finding supports some diseases, a normal report speaks against those it should have shown
const KI=typeof KBI!=='undefined'?KBI:require('./kbi.js'), FD={}, FT={}; for(const l of KI.F.split('\n')){ const [t,id,en,bn,d]=l.split('|'); FD[id]={t,en,bn,d:split(d)}; const m=FT[t]=FT[t]||{}; for(const k in FD[id].d) m[k]=Math.max(m[k]||0,FD[id].d[k]); }
const FP=[.04,.3,.55,.85];
function seen(d,fnd){ let z=0; const ef=[]; for(const t in fnd){ const f=fnd[t]; if(!FT[t]||!f.length) continue; if(f.includes('ok')){ const w=FT[t][d.id]; if(w) z+=lg(1-[0,.2,.45,.8][w]); continue; } for(const id of f){ const w=FD[id]&&FD[id].d[d.id]; z+=lg(FP[w||0]/.12); if(w) ef.push(id); } } return {z,ef}; }
// complaints only one sex, or only children, can have
const ONLY={F:new Set('dysmen menorr pmb amenorr bleedpreg postpart pregrash hirsut vlump kneckulc'.split(' ')),M:new Set('testis testsudd scrswell gynaeco'.split(' ')),C:new Set('bedwet barkc whitepup delay social hyperact defiant'.split(' '))};
const fitSy=(s,w)=>!(w.sex==='M'&&ONLY.F.has(s)||w.sex==='F'&&ONLY.M.has(s)||w.age>=18&&ONLY.C.has(s)||w.age>=56&&/^(dysmen|menorr|amenorr|bleedpreg|postpart|pregrash|infert)$/.test(s)||w.age<10&&/^(dysmen|menorr|pmb|amenorr|bleedpreg|postpart|pregrash|infert|kneckulc|libido|smoker|alcohol|sexrisk|claudic|exchest)$/.test(s)||w.age<40&&s==='temphead'||w.preg&&/^(amenorr|dysmen|menorr|infert)$/.test(s));
// how long: who.dur {symptom: n} or one who.span for all. 1 = up to 5 days, 2 = 6-14 days, 3 = 2-4 weeks, 4 = longer, 0 = not told
const long=(w,s)=>{ if(!w.dur) return w.span||0; for(let u=s;u;u=SY[u]&&SY[u].up) if(w.dur[u]) return w.dur[u]; return 0; };
const SHORT=new Set('testtor ali ischbow mallory viralfev perfor perit ovcyst ectpreg dengue chikv malaria flu covid gastroent noro fpois cholera shigella campy append cholecys pneum atyp bronchitis hep hevh uti pyelo strepth mi pancr measles chickenp im conjx sepsis bactmen viralmen jev sah stroke dka hypovol viralarth septic pneumoth anaph scrub lepto croup mumps otitis'.split(' ')), LONG=new Set('menop venous insom still tbm lungabs leuk militb effusion upcough acecough ibs fibro ra oa osteop cirr masld chronhep ckd dkd copd tb eptb abdtb crc gastca oesca lungca ida hookw thal thaltrait dement park neurop hypothy graves acromeg cushing pcos obes vitdd malnut axspa sle bronchie ipf mm cml cll coeliac tropsp chrpanc fdysp kala hivinf celiac cts lymphoma'.split(' ')); SHORT.delete('stroke');
const span=(d,n)=>!n?0:d==='typhoid'&&n===1?-.9:SHORT.has(d)?[0,0,0,-.9,-2][n]:LONG.has(d)?[0,-1.3,-.6,0,0][n]:0;
// only the symptoms a disease explains count: an old cough does not speak against a new fever's cause. A short illness should fit them all, a long one needs one old symptom.
function time(id,es,w){ if(!w.dur) return span(id,w.span); const a=es.map(s=>long(w,s)).filter(Boolean); if(!a.length) return 0; if(id==='typhoid'){ const f=es.filter(s=>s==='fever'||isUp(s,'fever')).map(s=>long(w,s)); if(f.length&&Math.max(...f)===1) return -.9; } return SHORT.has(id)?a.reduce((t,n)=>t+span(id,n),0)/a.length:id==='typhoid'?0:span(id,Math.max(...a)); }
// complaints a patient brings up unasked: a disease that nearly always has one of these is a little less likely when it was not mentioned
const TELL=new Set('fever cough sputum dyspnoea wheeze chestpain diarrhoea nausea jaundice dysuria loinpain headache sorethr runny rash seizure weakside jointpain abdpain epigpain ruqpain rlqpain haemat melaena haemopt oedema dysphag constip fatigue pallor wtloss anxiety cellul rectbleed vertigo neckswell itch'.split(' '));
// these cannot be without their cause
// history and exposure: not complaints that need an explanation of their own
const HIST=new Set('famhx famsud smoker alcohol diabhx drughx nsaid acei ccb transf tbcontact flood sexrisk animal datejuice hilltr postpart immob steroiduse clot recinf birth transpl duringtx tick chemo knowca plant battery asplen bitean antibio hospital immsup rawfood samemeal coldexp altitude diving drown headinj twist recmi snakeb stressev dust drugabuse afterstom needle icu refeed antipsy poison sting puffer mushr burnx eyechem eyetrau anaesth odface kneckulc hightbp lowbp'.split(' '));
const NEED={pdysm:'dysmen',acecough:'acei',dressl:'recmi',stimul:'drugabuse',ccboed:'ccb',methan:'poison',dress:'drughx antibio',drownx:'drown',fishpo:'puffer',tetrod:'puffer',scorp:'sting',corros:'poison mouthburn',nsf:'oliguria oedema swellall',opsi:'asplen',headx:'headinj falls',strumo:'bleedpreg pmb'}, SOFT={miscar:'bleedpreg',stone:'loinpain abdpain',pyelo:'fever loinpain',nephritic:'oedema facepuff hightbp oliguria swellall',cellulit:'cellul fever',benzop:'poison',hepenc:'jaundice ascites alcohol',cannab:'drugabuse',datura:'plant poison bigpup',anthrax:'animal',cordcomp:'legweak numb incont suddret unsteady',hydro:'scrswell',pneum:'fever dyspnoea pleurit sputum haemopt',scrub:'eschar hilltr headache myalgia',piles:'rectbleed analpain analitch'};
// strong single clues: a symptom or test that nearly proves the disease when present
const HARD={ns1:['dengue'],dengm:['dengue'],mp:['malaria'],hiv:['hivinf','pcp']};
function rank(sel,no,vals,qual,who,fnd={}){
  const S=sel.filter(s=>SY[s]&&!sel.some(t=>t!==s&&isUp(t,s))), N=no.filter(s=>SY[s]), L=labs(vals,qual,who), B=BL.diagnose(vals,qual,who), bd=Object.fromEntries(B.all.map(d=>[d.id,d])), out=[], used=new Set();
  // old and new complaints together: the old one may be a separate problem, so an acute illness need not explain it fully, nor a long one the new complaint
  const du=who.dur?S.map(s=>long(who,s)).filter(Boolean):[], mix=du.some(n=>n<=2)&&du.some(n=>n>=3);
  for(const d of DZ){ const w=okWho(d,who); if(!w) continue; let z=.8*d.pr+lg(w); const es=[], el=[];
    for(const s of S){ const p=ps(d,s), r=raw(d,s); z+=lg(p)*(mix&&r<.09&&(SHORT.has(d.id)?long(who,s)>=3:LONG.has(d.id)&&long(who,s)&&long(who,s)<3)?.5:1); if(r>=.09) es.push(s); }
    z+=time(d.id,es,who);
    if(d.id==='gynae') z-=who.age>=56?2.5:who.age<20?1.2:0; // fibroids settle after menopause and are rare in the teens
    if(d.id==='pdysm'&&who.age>25) z-=.7;
    if(d.id==='cervca'&&who.age>=50&&S.includes('pmb')) z+=1;
    if(d.id==='snake') z+=S.includes('snakeb')?9:-.9; // a told snake bite comes first; an unnoticed krait bite stays possible
    const fa=l=>l.split(' ').some(x=>S.some(s=>s===x||isUp(s,x))); if(NEED[d.id]&&!fa(NEED[d.id])) z-=2; if(SOFT[d.id]&&!fa(SOFT[d.id])) z-=.9;
    if(S.length&&(who.dur||who.span!==undefined)) z+=Math.max(-1,lg(.72)*Object.keys(d.s).filter(s=>d.s[s]===3&&TELL.has(s)&&!S.includes(s)&&!S.some(t=>isUp(t,s))&&!N.includes(s)).length);
    for(const s of N){ const p=Math.min(.92,ps(d,s)); z+=lg(1-p)-lg(1-bg[s]); }
    for(const g in L){ const x=L[g], up=d.l[g+'+'], dn=d.l[g+'-']; const a=up?LP[up]:0, b=dn?LP[dn]:0, base=x.q?.03:.07;
      if(x.st){ const hit=x.st>0?a:b; if(hit){ z+=x.big*lg(hit/(x.q?.03:.16)); el.push(x.key); } else z+=x.big*lg(base/.16)*(x.q?.3:.6); }
      else if(a||b) z+=.85*lg((1-Math.min(.92,a+b))/.84)*(x.q?.5:1); }
    let bp=0, bx=null; for(const b of d.b) if(bd[b]&&bd[b].p>bp){ bp=bd[b].p; bx=bd[b]; } if(bp){ z+=Math.max(0,lg(bp/(1-bp))*.75+.5); }
    const sf=seen(d,fnd); z+=sf.z;
    for(const q in HARD) if(L[q]&&L[q].st&&HARD[q].includes(d.id)) z+=2;
    out.push({wh:w,id:d.id,en:d.en,bn:d.bn,next:d.next,urgent:d.urgent,pg:d.pg,z,es,ef:sf.ef,el:[...new Set([...el,...(bx?bx.ks:[])])],bp,bx,d}); if(bp) used.add(bx.id); }
  const mx=Math.max(...out.map(o=>o.z)); let t=0; for(const o of out){ o.w=Math.exp(o.z-mx); t+=o.w; } for(const o of out) o.p=o.w/t; out.sort((a,b)=>b.p-a.p); return {all:out,B,S,L};
}
// broad entry -> its specific forms: only one of the two takes a place in the list
const UMB={}; for(const f of 'neph:mcd fsgs,nephritic:mcgn alport,chd:asd fallot ebst coarct eisen,cardiomyo:hocm arvc restcm ppcm takots,pneumoco:asbest,hypothy:myxcoma hashi iodef,graves:thystorm toxad ppthy,obstjaun:cholca,aiha:g6pd hsph cold_ag,cordcomp:tmyel cauda cermy mscc nmo speab,mechback:disch lstenos spondl,muscdys:sma drpla fshd,anxdis:ocd phobx ptsd healthax,depress:ppdep adjust,hypopit:sheeh,piles:fissure,skinca:bcc scc melan actk,alcliv:alchep,hep:hevh,cholang:rpc,gerd:hiatus barrett strict,stone:mspong,gallst:chchole postcc,tb:ntm,scrub:endtyph,mega:atrgast,gastca:gaslym,jev:adem,thal:alphat,htn:pgest,eczema:contd sebder gravec pomph lsimp,psori:pustps,acne:rosac,pemph:eba,thynod:thyca riedel,dement:ftd cjd,neurop:cmt cidp mmult,pneum:hap asppn,gastroent:fpois noro campy,immdef:phagd cvid cgd scid,iih:iihx brtum hydroc brmet,mm:plasmc,leuk:apml,pan_v:takay cryog kawas,osteomy:cno,dm:mody t3cdm dfoot dretin,ckd:dkd cin,epilep:febsz statep pnes,meniere:vestn,opp:imsyn,strepth:scarlet,hivinf:phiv,vt:longqt,syphilis:consyph,crc:polyps,ischbow:iscol chrmes,gynae:endomb,ugib:varic acgast,osa:csa,asthma:occast,ipf:nsip druglung,tinea:onych,hpt:hcalm fhh,myositis:ibm,vitdd:xlh,retrofib:pujo,hyperlip:hyptg sitost,lymphoma:gaslym ctcl burkit,headx:extradu,stroke:tiax,rta:hypoald,svt:wpw,ataxia:friedr,frozen:calcp bicip,af:flutter,mitral:mvp'.split(',')){ const [u,c]=f.split(':'); for(const x of c.split(' ')) UMB[x]=u; }
function fold(A){ const by=Object.fromEntries(A.map(o=>[o.id,o])), gone=new Set();
  for(const o of A){ const u=by[UMB[o.id]]; if(!u||gone.has(o)) continue; if(gone.has(u)){ continue; }
    const own=o.es.some(s=>o.d.s[s]===3&&raw(u.d,s)<.1);
    if(o.es.length&&(u.wh<.05&&o.wh>=.05||!u.es.length||own&&o.p>=u.p*.05)&&(o.wh>=.05||u.wh<.05)){ gone.add(u); o.p+=u.p; if(u.bp>o.bp){ o.bp=u.bp; o.bx=u.bx; o.el=[...new Set([...o.el,...u.bx.ks])]; } }
    else { gone.add(o); u.p+=o.p; if(o.wh>=.05&&o.es.length&&o.es.length>=u.es.length||o.es.length>1&&o.p>=u.p*.03){ u.sub=u.sub||[]; if(u.sub.length<2) u.sub.push(o); } } }
  return A.filter(o=>!gone.has(o)).sort((a,b)=>b.p-a.p); }
const near=(a,b)=>a.d.b.some(x=>b.d.b.includes(x));
// final list: at most three. A disease the blood alone proves is never pushed out by symptoms.
function diagnose(sel,no,vals,qual,who,skip=[],fnd={}){
  if(who.sex==='F'&&!who.preg&&sel.some(x=>x==='bleedpreg'||x==='pregrash')) who={...who,preg:true};
  const R=rank(sel,no,vals,qual,who,fnd); R.who=who; R.all=fold(R.all); const pm={}; for(const o of R.all){ pm[o.id]=o.p; for(const x of o.sub||[]) pm[x.id]=o.p; } for(const c in UMB) if(pm[c]&&!pm[UMB[c]]) pm[UMB[c]]=pm[c]; const A=R.all, {B}=R, need=R.S.length>=3?2:1, fits=o=>o.wh>=.05||o.bp>=.6||o.ef.some(f=>FD[f].d[o.id]===3), good=A.filter(o=>fits(o)&&(o.id==='snake'&&R.S.includes('snakeb')||o.es.length>=Math.min(need,R.S.length)||o.bp>=.6&&o.es.length||o.ef.some(f=>FD[f].d[o.id]===3)));
  let top=[]; for(const o of good){ if(top.length>=3) break; if(top.length&&o.p<Math.max(.03,top[0].p*.06)) break; if(top.some(t=>near(t,o)&&t.el.join()===o.el.join()&&t.d.b[0]===o.d.b[0])) continue; top.push(o); }
  if(!top.length){ const c=A.find(o=>fits(o)&&o.es.length); if(c) top=[c]; }
  // a complaint that none of them explains gets its own best explanation: two problems can exist together
  for(const s of R.S){ if(top.length>=3){ const x=top[2]; if(x.urgent||x.p>top[0].p*.6||x.es.some(e=>!top[0].es.includes(e)&&!top[1].es.includes(e))) break; } if(!top.length||HIST.has(s)||top.some(o=>o.es.includes(s))) continue; const c=A.find(o=>fits(o)&&raw(o.d,s)>=.45&&!top.includes(o)&&!NEED[o.id]); if(c){ if(top.length>=3) top.pop(); top.push(c); } }
  // bleeding after menopause: cancer stays on the list until it is ruled out
  if(who.sex==='F'&&who.age>=50&&R.S.includes('pmb')&&!top.some(o=>o.id==='cervca')){ const c=A.find(o=>o.id==='cervca'); if(c){ if(top.length>=3) top.pop(); c.watch=true; top.push(c); } }
  const have=new Set(top.flatMap(o=>o.d.b)), proof=B.all.filter(d=>d.p>=.8&&!have.has(d.id)&&!/^(acd|esr|eos|lym|neutro|bact|micro|macro|pan|renalan|et|lipid|vitd|pre|gout|acr)/.test(d.id));
  // one serious disease worth excluding, if none made the list
  if(!top.some(o=>o.urgent)){ const u=good.find(o=>o.urgent&&o.p>=.035&&!top.includes(o)); if(u){ if(top.length>=3) top.pop(); u.watch=true; top.push(u); } }
  const e=top.map(o=>({id:o.id,en:o.en,bn:o.bn,next:o.next,urgent:o.urgent,pg:o.pg,watch:o.watch,sub:(o.sub||[]).map(x=>({id:x.id,bn:x.bn,en:x.en,next:x.next,urgent:x.urgent})),sign:o.bp>=.6&&o.bx.bn!==o.bn?[o.bx.bn,o.bx.en]:null,p:Math.min(.95,Math.max(.12,o.p)),sure:o.p>=.5&&o.es.length+Math.min(2,o.el.length)+2*o.ef.length>=3||o.bp>=.85&&o.es.length>0,es:R.S.filter(s=>o.es.includes(s)),ks:o.el.slice(0,6),ef:o.ef}));
  for(const d of proof.slice(0,2)){ const x={id:d.id,en:d.en,bn:d.bn,next:d.next,urgent:d.urgent,p:d.p,sure:true,es:[],ks:d.ks,lab:true}; if(e.length>=3){ const i=e.map(q=>!!q.lab).lastIndexOf(false); if(i<1) break; e.splice(i,1); } e.push(x); }
  e.sort((a,b)=>(b.urgent&&b.p>=.2)-(a.urgent&&a.p>=.2)||b.p-a.p);
  const seen=new Set(e.flatMap(x=>x.ks)), miss=R.S.filter(s=>!e.some(x=>x.es.includes(s)));
  return {top:e,miss,left:Object.keys(vals).filter(k=>BL.state(vals[k],who)&&!seen.has(k)&&!Object.values(G).some(g=>g.includes(k)&&g.some(x=>seen.has(x)))),red:B.red,egfr:B.egfr,ask:ask(R,sel,no,skip),B,pm};
}
const ent=p=>{ let t=0,h=0; for(const x of p) t+=x; for(const x of p) if(x>0) h-=x/t*lg(x/t); return t?h:0; };
// what to ask next: the symptoms, and the blood tests, that best separate the leading diseases. Nothing if the answer is already clear.
function ask(R,sel,no,skip){
  const C=R.all.filter(o=>o.p>=.02).slice(0,9); if(C.length<2||C[0].p>=.8) return {sy:[],lab:[]}; const w=C.map(o=>o.p), H=ent(w), sc=(f)=>{ const y=C.map((o,i)=>w[i]*f(o.d)), n=C.map((o,i)=>w[i]*(1-f(o.d))), ty=y.reduce((a,b)=>a+b,0), tn=n.reduce((a,b)=>a+b,0); return H-(ty*ent(y)+tn*ent(n))/(ty+tn); };
  const done=new Set([...sel,...no,...skip]), cand=[]; for(const s in SY){ if(done.has(s)||!fitSy(s,R.who||{})||sel.some(t=>isUp(t,s))||no.some(t=>isUp(s,t))) continue; const g=sc(d=>Math.min(.92,ps(d,s))); if(g>.035) cand.push([g,s]); } cand.sort((a,b)=>b[0]-a[0]);
  const sy=[]; for(const [,s] of cand){ if(sy.length>=4) break; if(sy.some(t=>isUp(t,s)||isUp(s,t))) continue; sy.push(s); }
  const lb=[]; for(const g of[...Object.keys(G),...Object.keys(QL)]){ if(R.L[g]) continue; const h=sc(d=>{ const a=d.l[g+'+'],b=d.l[g+'-']; return Math.min(.92,Math.max(a?LP[a]:0,b?LP[b]:0,.06)); }); if(h>.07) lb.push([h,g]); } lb.sort((a,b)=>b[0]-a[0]);
  return {sy,lab:[...new Set(lb.slice(0,5).map(x=>labName(x[1])))].slice(0,3)};
}
// typing help: Bangla, English or Banglish, first letters are enough
const norm=s=>s.toLowerCase().normalize('NFC').replace(/[‌‍]/g,'').replace(/[ঃ,()\/.\-–]/g,' ').replace(/ী/g,'ি').replace(/ূ/g,'ু').replace(/ণ/g,'ন').replace(/[শষ]/g,'স').replace(/্[বয]/g,'').replace(/য়/g,'য়').replace(/\s+/g,' ').trim();
const lat=s=>s.replace(/(.)\1+/g,'$1').replace(/ph/g,'f').replace(/sh|ch/g,m=>m[0]).replace(/z/g,'j').replace(/w/g,'o').replace(/ee/g,'i').replace(/oo/g,'u').replace(/[aeiou]+(?=\b)/g,'');
const IX=Object.values(SY).map(s=>({s,bn:norm(s.bn),en:norm(s.en),al:norm(s.al)}));
const com=Object.fromEntries(Object.keys(SY).map(s=>[s,DZ.reduce((a,d)=>a+(d.s[s]?P[d.s[s]]*wt(d):0),0)])), cm=Math.max(...Object.values(com));
const off1=(a,b)=>{ let i=0; while(i<a.length&&a[i]===b[i]) i++; return a.slice(i+1)===b.slice(i+1,a.length)||a.slice(i+1)===b.slice(i,a.length-1)||a.slice(i)===b.slice(i+1,a.length+1)||a.slice(i+2)===b.slice(i+2,a.length)&&a[i]===b[i+1]&&a[i+1]===b[i]; }; // one wrong, extra, missing or swapped letter
function find(q,skip=[]){ q=norm(q); if(!q) return []; const ws=q.split(' '), cq=q.replace(/ /g,''), rom=/[a-z]/.test(q), out=[];
  for(const x of IX){ if(skip.includes(x.s.id)) continue; let t=0; const all=[[x.bn,1.2],[x.en,1],[x.al,.9]];
    for(const [h,m] of all){ if(h.startsWith(q)) t=Math.max(t,10*m); const W=h.split(' '); if(ws.every(w=>W.some(v=>v.startsWith(w)))) t=Math.max(t,(W.includes(q)?8.5:7)*m); else if(cq.length>3&&W.some((v,i)=>W.slice(i).join('').startsWith(cq))) t=Math.max(t,6*m); else if(q.length>2&&h.includes(q)) t=Math.max(t,3*m);
      if(!t&&cq.length>3&&ws.every(w=>W.some(v=>v.startsWith(w)||w.length>3&&v[0]===w[0]&&off1(w,v)))) t=2.2*m; }
    if(!t&&rom&&q.length>2){ const l=ws.map(lat).filter(Boolean), W=(x.al+' '+x.en).split(' ').map(lat); const lc=l.join(''); if(l.length&&l.every(w=>w.length>1&&W.some(v=>v.startsWith(w)))||lc.length>3&&W.some((v,i)=>{const z=W.slice(i).join(''); return z.startsWith(lc)||off1(lc,z.slice(0,lc.length+1));})) t=2; }
    if(t) out.push([t+3*com[x.s.id]/cm,x.s]); }
  return out.sort((a,b)=>b[0]-a[0]).slice(0,8).map(x=>x[1]); }
const LN={infl:'CRP / ESR',neut:'CBC',lym:'CBC',eos:'CBC',mono:'CBC',glu:'Glucose / HbA1c',cr:'Creatinine',alt:'ALT / AST',amy:'Lipase / amylase',fer:'Ferritin',b12:'B12 / folate',hb:'CBC',plt:'CBC',wbc:'CBC',mcv:'CBC',acr:'Urine albumin/protein',ft4:'FT4',alp:'ALP'};
const labName=g=>LN[g]||(BL.Q[g]?BL.Q[g][0]:BL.T[g]?BL.T[g][0]:g);
return {SY,DZ,FD,HIST,ONLY,fitSy,okWho,long,isUp,rank,diagnose,find,labName,bg};
})();
if(typeof module!=='undefined') module.exports=Clinic;
