/* Navegación, toques y arranque. */
const BAR=[['inicio','Hoy',I.sol],['coleccion','Productos',I.bote],['body','Body',I.cuerpo],['seguimiento','Diario',I.dia],['aprender','Aprender',I.libro]],zonaN=k=>BAR.some(x=>x[0]===k)?k:k==='body'||k.startsWith('b-')?'body':'aprender';
let last='';function draw(){rehaz();const y=scrollY,b=zonaN(v),m=$('m'),ig=v===last,ab=ig?[...m.querySelectorAll('details[data-k]')].map(d=>[d.dataset.k,d.open]):[],fi=ig?m.querySelector('.fila')?.scrollLeft:0,ac=document.activeElement,fo2=ac?.tagName==='BUTTON'&&(m.contains(ac)||$('bar').contains(ac)||$('side').contains(ac))?[...ac.attributes].find(z=>/^data-/.test(z.name)):null,it=BAR.map(([k,t,i])=>`<button data-v="${k}" ${k===b?'class="on" aria-current="page"':''}>${i}<span>${t}</span></button>`).join('');
DATGc();m.className=ig?'nf':'';m.dataset.v=v;last=v;const q=v.startsWith('b-')&&PADRE[v]?padre(v):null;m.innerHTML=(q?`<button class="back" data-v="${q[0]}">‹ ${q[1]}</button>`:BAR.some(x=>x[0]===v)||v.startsWith('b-')?'':'<button class="back" data-v="aprender">‹ Aprender</button>')+V[v]();
ab.forEach(([k,o])=>{const d=m.querySelector(`details[data-k="${CSS.escape(k)}"]`);if(d)d.open=o});if(fi){const f=m.querySelector('.fila');if(f)f.scrollLeft=fi}$('side').innerHTML='<strong>Mi clínica de piel</strong>'+it;$('bar').innerHTML=it;if(fo2){const e=[...document.querySelectorAll(`[${fo2.name}]`)].find(z=>z.getAttribute(fo2.name)===fo2.value&&z.offsetParent);e?.focus({preventScroll:true})}scrollTo(0,y)}
const DATGc=()=>{Object.keys(DATG).forEach(k=>delete DATG[k]);nG=0};
const cambia=k=>{if(k==='calendario'){k='seguimiento';tb='cal'}if(k==='mas')k='aprender';return V[k]?k:null};
const go=k=>{k=cambia(k);if(!k)return;const otra=k!==v;if(otra)try{history.replaceState({v,y:scrollY},'');history.pushState({v:k,y:0},'','#'+k)}catch{}if(k==='b-rit')ro='';if(otra){abx='';if(!k.startsWith('b-'))msB=0}v=k;draw();if(otra)scrollTo(0,0)};
try{history.scrollRestoration='manual'}catch{}
let capa=false;const abre=()=>{const d=$('dlg');if(!d.open){d.showModal();document.documentElement.classList.add('fijo');try{history.pushState({v,dlg:1},'');capa=true}catch{capa=false}d.scrollTop=0}},cierra=()=>{const d=$('dlg');if(d.open)d.close()};
$('dlg').addEventListener('close',()=>{document.documentElement.classList.remove('fijo');if(capa){capa=false;try{history.back()}catch{}}if(pdte)redib()});
addEventListener('popstate',e=>{if($('dlg').open){capa=false;cierra();return}const k=cambia(e.state?.v||location.hash.slice(1)||'inicio');if(!k)return;if(k!==v){v=k;draw();scrollTo(0,e.state?.y||0)}});
let tav;const avisa=(t,des)=>{let e=$('av');if(!e){e=document.createElement('div');e.id='av';e.setAttribute('role','status')}($('dlg').open?$('dlg'):document.body).append(e);e.innerHTML=`<span></span>${des?'<button>Deshacer</button>':''}`;e.firstChild.textContent=t;if(des)e.lastChild.onclick=ev=>{ev.stopPropagation();des();e.className=''};e.className='on';clearTimeout(tav);tav=setTimeout(()=>e.className='',des?6000:3500)};
const lg=()=>{const x=D(ds);return x.log=x.log||{}},luego=f=>{if($('dlg').open){cierra();setTimeout(f,70)}else f()};
document.addEventListener('click',async ev=>{const b=ev.target.closest('button');if(!b){if(ev.target===$('dlg'))cierra();return}const d=b.dataset,h=hoy(),sd=()=>{save('dia-'+h);draw()};
if(d.x){const[n,...a]=d.x.split('|');if(['ir','bdia','irB','verRepo','segm','zonaE'].includes(n)&&$('dlg').open)return luego(()=>ACT[n](...a,b));return ACT[n](...a,b)}
if(d.fav){const f=S.state.fav||[];S.state.fav=f.includes(d.fav)?f.filter(i=>i!==d.fav):[...f,d.fav];save('state');if(b.closest('dialog')){ficha(d.fav);refrP()}else draw();return}
if(d.irdia)return luego(()=>{if(d.irdia<=h)ds=d.irdia;tb=d.tb||'hoy';go('seguimiento')});
if(d.v)return luego(()=>{if(d.tb)tb=d.tb;go(d.v)});
if(d.p)return ficha(d.p);if(d.etq)return luego(()=>go('etiquetas'));if(d.hoja)return hNota();
if(d.zo){zo=d.zo;abx='';return luego(draw)}if(d.rm){rm=d.rm;zo='cara';abx='';return draw()}if(d.tb){tb=d.tb;return draw()}if(d.pt){pt=d.pt;return draw()}
if(d.sn){sn=sn===d.sn?'':d.sn;return hNota()}if(d.sp){sp=sp===d.sp?'':d.sp;return hNota()}
if(d.tp){const[k,z]=d.tp.split('|');S.state.pelo={...S.state.pelo,[k]:z};save('state');return draw()}
if(d.ht){const x=D(h);x.ht=d.ht;x.lav=d.ht==='lav'||d.ht==='mas';return sd()}
if(d.pl){const x=D(h),on=!(x.pelo||{})[d.pl];x.pelo={...x.pelo,[d.pl]:on};hecho(h,'pelo',d.pl,on);return sd()}
if(d.maq){const x=D(h);x.maq=!x.maq;return sd()}
if(d.t){const[m,k,s]=d.t.split('|'),x=D(s),on=!(x[m]||{})[k];x[m]={...x[m],[k]:on};hecho(s,m,k,on);save('dia-'+s);return draw()}
if(d.d){const[m,s]=d.d.split('|'),x=D(s),z=!done(s,m),an={...x[m]};x[m]={...x[m],...Object.fromEntries([...need(m,nd(s)),...(m==='pm'&&x.maq?['jung']:[])].map(k=>[k,z]))};save('dia-'+s);if(!b.closest('dialog')){draw();if(z)avisa('Rutina marcada',()=>{D(s)[m]=an;save('dia-'+s);draw()})}else{draw();ACT.dia(s)}return}
if(d.q){const[k,n]=d.q.split('|'),x=lg();x[k]=x[k]!=null&&cer(x[k])===+n?null:+n;save('dia-'+ds);return draw()}
if(d.l){const[k,c]=d.l.split('|'),x=lg(),a=x[k]||[];x[k]=a.includes(c)?a.filter(i=>i!==c):[...a,c];b.setAttribute('aria-pressed',x[k].includes(c));return save('dia-'+ds)}
if(d.mes){ms+=+d.mes;return draw()}if(d.w!=null){wk+= +d.w;return draw()}
if(d.a==='close')return cierra();if(d.a==='s0'||d.a==='s1'){S.state.start=d.a==='s0'?h:add(h,1);save('state');return draw()}if(d.a==='vt'){S.state.vt=true;save('state');draw();return avisa('Crema añadida a tu noche',()=>{S.state.vt=false;save('state');draw()})}
if(d.a==='foto'){const s=ds;return pideFoto(id=>{D(s).foto=id;save('dia-'+s);draw()})}
if(d.a==='delfoto'){if(!d.ok){d.ok=1;b.textContent='Toca otra vez para borrarla del todo';return}const s=ds;try{await assets.delete(D(s).foto);delete D(s).foto;save('dia-'+s);draw()}catch{avisa('No se ha podido borrar. Prueba otra vez.')}}});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(d.n){lg()[d.n]=t.value;save('dia-'+ds)}else if(d.sue){const q=D(bd);q.log={...q.log,sue:t.value};save('dia-'+bd)}else if(d.bn){const[k,s]=d.bn.split('|');s?subB(k,s,t.value):setB(k,t.value);if(k==='pasos')$('pasb').innerHTML=barra(+t.value||0,meta(),'Pasos')}else if(d.bo2)setO(d.bo2,+t.value||'');else if(d.pf)setP({[d.pf]:t.value});else if(d.se){const s=BO().ses;s.ej[s.i][d.se]=t.value;save('state')}
else if(d.bo){bor[d.bo]=t.value;if(d.bo==='s')bor.sm=!!t.value;if(['i','c'].includes(d.bo)&&$('vale'))$('vale').textContent=valora(bor.i,bor.c).m}else if(d.mb)mb[d.mb]=t.value;else if(d.hh){hSet(d.hh,{h:t.value})}else if(d.hm&&+t.value>=1&&+t.value<=28)hSet(d.hm,{m:+t.value});
else if(t.id==='pq'){F.q=t.value;refrP()}else if(t.id==='aq'){aq=t.value;$('ares').innerHTML=buscaA()}else if(t.id==='iq'){iq=t.value;$('ingl').innerHTML=ingL()}else if(t.id==='fo'){fo=t.value;$('for').innerHTML=formula()}else if(t.id==='uv'){S.state.uv=t.value;S.state.uvd=hoy();save('state');$('uvt').textContent=uvt(t.value)}
else if(d.dic){dq=t.value;$('dic').innerHTML=dic();document.querySelectorAll('[data-dg]').forEach(b=>b.setAttribute('aria-pressed',!dq&&b.dataset.dg===dg))}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-dg]');if(b){dg=b.dataset.dg;dq='';document.querySelector('[data-dic]').value='';$('dic').innerHTML=dic();document.querySelectorAll('[data-dg]').forEach(x=>x.setAttribute('aria-pressed',x===b))}});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;if(t.id==='c1'){c1=t.value;$('comp').innerHTML=combina(c1)}else if(t.id==='fi'&&t.value){S.state.start=t.value;save('state');draw()}else if(t.id==='fc'){S.state.corte=t.value;save('state');draw()}else if(t.id==='fb'&&t.value){S.state.boda=t.value;save('state');draw()}else if(t.id==='evE'){evE=t.value;draw()}else if(d.cmp){d.cmp==='a'?ca=t.value:cb=t.value;draw()}else if(d.cf){const[a,i]=d.cf.split('|');cf[a][i]=+t.value;draw()}
else if(d.ab){S.state.abierto={...S.state.abierto,[d.ab]:t.value};if(t.value&&op(P[d.ab])!=='ab')S.state.op={...S.state.op,[d.ab]:'ab'};save('state');$('cadt').textContent=cadT(cad(P[d.ab]));refrP()}else if(d.pao){S.state.pao={...S.state.pao,[d.pao]:+t.value||0};save('state');$('cadt').textContent=cadT(cad(P[d.pao]))}});
const tocaZona=e=>{const g=e.target.closest?.('[data-zn]');if(!g||(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();zn=zn===g.dataset.zn?'':g.dataset.zn;draw()};document.addEventListener('click',tocaZona);document.addEventListener('keydown',tocaZona);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&bd<hoy()&&v==='body')redib()});
v=cambia(location.hash.slice(1))||'inicio';if(new Date().getHours()>=17)rm='pm';draw();
