/* Quiz-engine: genereren, nakijken en weergeven van een examen. Vakinhoud staat in subjects/. */
let S=null;
const R=a=>a[Math.floor(Math.random()*a.length)],sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nz=s=>String(s).toLowerCase().replace(/,/g,".").replace(/[\s\-]+/g,"");
const f=n=>(Math.round(n*10)/10).toString().replace(".",",");
const $=i=>document.getElementById(i);
let M="intro",P=0,EX=[],A={},F={},END=0,TI=0,NQ=12,TM=false;
function gen(){
 const by=S.chapters.map((_,c)=>sh(S.bank.filter(v=>v.c==c)));
 let pk=by.map(a=>a.shift()).concat(sh(by.flat())).slice(0,NQ).sort((a,b)=>a.c-b.c);
 A={};F={};
 EX=pk.map((v,i)=>({c:v.c,s:v.s.map((s,j)=>{const o={...s},id=i+"."+j;
  if(s.k=="mc"){o.opts=sh(s.o);A[id]=null}
  if(s.k=="fill")A[id]="";
  if(s.k=="ord"){let x;do{x=sh(s.i.map((_,k)=>k))}while(x.every((v,k)=>v==k));A[id]={o:x,m:0}}
  if(s.k=="open")A[id]={t:"",s:0,c:[]};
  return o})}));
}
function sc(i,j){const s=EX[i].s[j],a=A[i+"."+j];
 if(s.k=="mc")return a===s.o[0]?s.p:0;
 if(s.k=="fill")return a&&s.a.some(x=>nz(x)==nz(a))?s.p:0;
 if(s.k=="ord")return a.o.filter((v,k)=>v==k).length/a.o.length*s.p;
 return a.c.filter(Boolean).length}
function done(i,j){const s=EX[i].s[j],a=A[i+"."+j];return s.k=="mc"?a!==null:s.k=="fill"?a.trim()!="":s.k=="ord"?a.m:a.t.trim()!=""}
function start(){NQ=+$("nq").value;TM=$("tm0").checked;gen();M="ex";P=0;clearInterval(TI);
 if(TM){END=Date.now()+72e5;TI=setInterval(tick,1000)}
 render()}
function tick(){const l=END-Date.now(),e=$("tm");if(l<=0){finish();return}if(e){const s=Math.floor(l/1000);e.textContent=Math.floor(s/3600)+":"+String(Math.floor(s%3600/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}}
function finish(){clearInterval(TI);M="res";render();scrollTo(0,0)}
function go(p){P=p;render();scrollTo(0,0)}
function render(){const m=$("app");
 if(M=="intro")m.innerHTML=introH();
 else if(M=="res")m.innerHTML=resH();
 else m.innerHTML=`<div id="nav">${navH()}</div><div id="pg">${pageH()}</div>`}
function introH(){return `<div id="pg"><div class="card"><h1 style="margin-top:0">Oefenexamen ${S.title}</h1><h3>Exameninstructies: tips en tricks</h3><ul><li>Er worden geen punten afgetrokken voor foute antwoorden. Laat dus niets blanco.</li><li>De voorziene tijd is 2 uur. Je mag de timer aanzetten.</li><li>Je hoeft de vragen niet in volgorde te maken. Gebruik de nummers links en de vlag ⚑ om vragen te markeren.</li><li>Kommagetallen worden goedgekeurd met komma en met punt.</li><li>Open vragen kijk je zelf na: toon het modelantwoord en vink aan wat jouw antwoord bevat.</li><li>Elke poging trekt willekeurig vragen uit de vragenbank (${S.bank.length} varianten over ${S.chapters.length} hoofdstukken).</li></ul>
<p><label>Vak: <select id="sj" onchange="S=SUBJECTS.find(x=>x.id==this.value);render()">${SUBJECTS.map(x=>`<option value="${x.id}" ${x==S?"selected":""}>${esc(x.title)}</option>`).join("")}</select></label> &nbsp; <label>Aantal hoofdvragen: <select id="nq">${[...new Set([S.chapters.length,12,S.bank.length])].filter(n=>n<=S.bank.length).sort((a,b)=>a-b).map(n=>`<option ${n==Math.min(12,S.bank.length)?"selected":""}>${n}</option>`).join("")}</select></label> &nbsp; <label><input type="checkbox" id="tm0"> Timer van 2 uur</label></p><button class="btn" onclick="start()">Start examen</button></div></div>`}
function navH(){return EX.map((e,i)=>`<div class="g0 ${i==P?"a":""}"><div class="g1">${e.s.map((s,j)=>`<button class="nb ${i==P?"c":""} ${done(i,j)?"d":""} ${F[i+"."+j]?"f":""}" onclick="go(${i})">${i+1}${String.fromCharCode(97+j)}</button>`).join("")}</div></div>`).join("")}
function nv(){const e=$("nav");if(e)e.innerHTML=navH()}
function pageH(){const rv=M=="rev",e=EX[P];
 return `<div class="top"><span class="tag">${rv?"Antwoorden bekijken":"Digitale toets"} · Vraag ${P+1} / ${EX.length} · ${S.chapters[e.c]}</span>${rv?"":(TM?'<b id="tm">2:00:00</b>':"")}<button class="btn s" onclick="finish()">${rv?"Resultaat":"Inleveren"}</button></div>
<div class="card">${e.s.map((s,j)=>`<div class="sub" id="s${P}.${j}">${subH(P,j,rv)}</div>`).join("")}</div>
<div class="top">${P>0?`<button class="btn s" onclick="go(${P-1})">↑ Vorige opgave</button>`:"<span></span>"}${P<EX.length-1?`<button class="btn s" onclick="go(${P+1})">Volgende opgave ↓</button>`:`<button class="btn" onclick="finish()">${rv?"Resultaat":"Inleveren"}</button>`}</div>`}
function subH(i,j,rv){const s=EX[i].s[j],id=i+"."+j,a=A[id],L=(i+1)+String.fromCharCode(97+j);let b="";
 if(s.k=="mc")b=s.opts.map((o,k)=>`<label class="opt ${rv?(o==s.o[0]?"g":a===o?"r":""):""}"><input type="radio" name="r${id}" ${a===o?"checked":""} ${rv?"disabled":""} onchange="pk('${id}',${k})"> ${esc(o)}</label>`).join("");
 if(s.k=="fill"){const ok=sc(i,j)>0;b=`<input class="in" autocomplete="off" value="${esc(a)}" ${rv?"disabled":""} oninput="A['${id}']=this.value;nv()">`+(rv?`<div class="fb ${ok?"g":"r"}">${ok?"✓":"✗"} Juist: ${esc(s.a[0])}</div>`:"")}
 if(s.k=="ord"){b=a.o.map((v,k)=>`<div class="or"><b>${k+1}</b><span>${esc(s.i[v])}</span>${rv?"":`<button onclick="mv('${id}',${k},-1)">↑</button><button onclick="mv('${id}',${k},1)">↓</button>`}</div>`).join("");
  if(rv)b+=`<div class="fb ${sc(i,j)==s.p?"g":"r"}">Juiste volgorde: ${s.i.map((x,k)=>(k+1)+". "+esc(x)).join(" → ")}</div>`}
 if(s.k=="open"){b=`<textarea rows="5" ${rv?"disabled":""} oninput="A['${id}'].t=this.value;nv()">${esc(a.t)}</textarea>`;
  b+=a.s||rv?`<div class="mod"><b>Een goed antwoord bevat:</b>${s.r.map((x,k)=>`<label class="tk"><input type="checkbox" ${a.c[k]?"checked":""} onchange="A['${id}'].c[${k}]=this.checked"> ${esc(x)}</label>`).join("")}<small>Vink af wat jouw antwoord bevat. Elk punt telt mee.</small></div>`:`<p><button class="btn s" onclick="sw('${id}')">Toon modelantwoord</button></p>`}
 return `<div class="sh"><span class="pt">${f(s.p)}p</span><span class="q"><b>${L}</b> ${esc(s.q)}</span><button class="bm ${F[id]?"on":""}" title="Markeer voor later" onclick="fg('${id}')">⚑</button></div><div class="bd">${b}</div>`}
function rs(id){const [i,j]=id.split(".").map(Number);$("s"+id).innerHTML=subH(i,j,M=="rev");nv()}
function pk(id,k){const [i,j]=id.split(".").map(Number);A[id]=EX[i].s[j].opts[k];nv()}
function mv(id,k,d){const o=A[id].o,q=k+d;if(q<0||q>=o.length)return;[o[k],o[q]]=[o[q],o[k]];A[id].m=1;rs(id)}
function sw(id){A[id].s=1;rs(id)}
function fg(id){F[id]=!F[id];rs(id)}
function resH(){let T=0,X=0,K={},C={};const kn={mc:"Meerkeuze",fill:"Invullen",ord:"Volgorde",open:"Open vragen"};
 EX.forEach((e,i)=>e.s.forEach((s,j)=>{const v=sc(i,j);T+=v;X+=s.p;[[K,kn[s.k]],[C,S.chapters[e.c]]].forEach(([o,n])=>{o[n]=o[n]||[0,0];o[n][0]+=v;o[n][1]+=s.p})}));
 const tb=o=>`<table>${Object.entries(o).map(([n,[a,b]])=>`<tr><td>${n}</td><td>${f(a)} / ${f(b)}</td><td style="width:35%"><div class="bar"><i style="width:${b?a/b*100:0}%"></i></div></td></tr>`).join("")}</table>`;
 return `<div id="pg"><div class="card"><h1 style="margin-top:0">Resultaat: ${f(T)} / ${f(X)}</h1><p class="tag">Dat is ${Math.round(T/X*100)}%, ongeveer ${f(T/X*20)} op 20. Open vragen tellen enkel mee voor wat je zelf hebt afgevinkt.</p><h3>Per vraagtype</h3>${tb(K)}<h3>Per hoofdstuk</h3>${tb(C)}<p><button class="btn" onclick="M='rev';P=0;render()">Bekijk antwoorden</button> <button class="btn s" onclick="M='intro';render()">Nieuw examen</button></p></div></div>`}
S=SUBJECTS[0];document.title="Oefenexamen";
render();
