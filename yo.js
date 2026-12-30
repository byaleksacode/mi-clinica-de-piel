/* Cabeza de puntos: enseña dónde va cada cosa. YO({z,r,g,m,pin}) z: gesto · r: rojez 0-9 · g: granitos 0-9 · m: números tocables.
   Colores por CSS: currentColor para la base y --hi para lo iluminado. */
const YO=(()=>{const S=12.5,H=Math.hypot,PEL=['raiz','puntas','todo'],LARGO=[0,16,-12,26,6,-20,12];
const en={frente:(x,y)=>H(x/58,(y-122)/20)<1,mej:(x,y)=>H(Math.abs(x)-52,y-222)<27,nariz:(x,y)=>H(x/16,(y-212)/26)<1,ment:(x,y)=>H(x,y-292)<19,mand:(x,y)=>H(x+56,y-268)<18,gran:(x,y)=>H(x-46,y-250)<13};
const Z={agua:()=>1,esencia:()=>1,limpia:(x,y)=>en.frente(x,y)||en.mej(x,y)||en.ment(x,y),aceite:(x,y)=>en.frente(x,y)||en.mej(x,y)||en.nariz(x,y)||en.ment(x,y),sol:()=>1,crema:en.mej,serum:(x,y)=>en.frente(x,y)||en.mej(x,y),calma:en.mej,prueba:en.mand,parche:en.gran,nariz:en.nariz};
return(o={})=>{let a='';const z=o.z,cara=Z[z],r=o.r||0,gr=[[46,250],[-30,130],[-52,255],[30,120],[14,290],[62,232],[-14,296]].slice(0,Math.ceil((o.g||0)/1.5));
for(let j=0;j<34;j++)for(let i=-12;i<=12;i++){const x=i*S,y=14+j*S,ax=Math.abs(x),t=(y-190)/126,w=t*t<1?90*Math.sqrt(1-t*t)*(y>225?1-(y-225)/90*.2:1):0,lin=92+Math.pow(ax/88,2)*62;let f='currentColor',op=0,R=3.4,X=x;
if(ax<w&&y>lin){op=.3;if(cara&&cara(x,y)){f='var(--hi)';op=1;R=5.2}
 if(r>2&&en.mej(x,y)){f='var(--rj)';op=1;R=3.4+r*.24}
 if(gr.some(([p,q])=>H(p-x,q-y)<7)){f='var(--rj)';op=1;R=5}
 if(Math.abs(ax-43.75)<14&&Math.abs(y-(Math.abs(ax-43.75)<4?182:176))<6.5){f='currentColor';op=1;R=2.6}
 if(ax<(y<262?20:14)&&y>255&&y<270){f='currentColor';op=.9;R=3.4}}
else{const fx=o.fx,tur=fx==='turbante',tre=fx==='trenza',top=tur?H(x/126,(y-104)/98)<1&&y<=150:H(x/134,(y-150)/138)<1&&y<=150,lado=!tur&&y>150&&(tre?(y<262?ax>w+3&&ax<112:Math.abs(x-88-Math.sin(y/40)*6)<11+15*Math.abs(Math.sin((y-262)/21))&&y<425):ax>(y<300?w+3:62)&&ax<134+(y-150)*.05&&y<402+LARGO[(i+12)%7]);
 if(y>150&&fx==='aire')X=x+Math.pow((y-150)/250,1.5)*78+Math.sin(y/26+i)*4;else if(y>170&&o.ond&&!tre)X=x+Math.sin(y/(o.ond>1?11:21))*(o.ond>1?8:6);
 if(top||lado){op=.55;const me=(i+24)%5===2;if(o.pelo)op=.95;if(me){op=1;f='var(--me)'}const ra=y<100&&top,pu=y>262;if((z==='raiz'&&ra)||(z==='puntas'&&pu)||z==='todo'){f='var(--hi)';op=1;R=fx==='capa'?6.1:5}if(tur){f=((j+(i+12>>1))%4)?'var(--me)':'var(--hi)';op=1;R=4.8}if(tre&&y>262){f=j%4<2?'currentColor':'var(--me)';op=1;R=4.4}}
 else if(y>300&&y<350&&ax<30)op=.18}
if(op)a+=`<circle cx="${(200+X).toFixed(1)}" cy="${y.toFixed(1)}" r="${R.toFixed(1)}" fill="${f}" opacity="${op}"/>`}
const C=(x,y,r,c,d)=>`<circle class="${c}" style="animation-delay:-${d}s" cx="${x}" cy="${y}" r="${r}"/>`,ex={
espuma:()=>[[118,70,15],[146,34,20],[186,16,24],[232,18,19],[266,44,22],[290,82,13],[166,60,11],[214,48,14],[246,76,9],[136,98,8],[104,104,7]].map(([x,y,r],i)=>C(x,y,r,'esp',i*.37)).join(''),
gotas:()=>[96,120,146,256,282,306].map((x,i)=>C(x,300,5,'got',i*.43)).join(''),
aire:()=>[90,150,215,280].map((y,i)=>`<path class="air" style="animation-delay:-${i*.4}s" d="M-14 ${y}q16-12 32 0t32 0"/>`).join(''),
brillo:()=>[[82,300,13],[322,280,15],[108,392,9],[300,384,11],[284,40,10]].map(([x,y,r],i)=>`<path class="bri" style="animation-delay:-${i*.5}s;transform-origin:${x}px ${y}px" d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z"/>`).join('')};
return`<svg class="yo" viewBox="${o.vb||(PEL.includes(z)||o.pelo?'40 4 320 430':'50 4 300 372')}" role="${(o.m||[]).some(z=>z[3]||z[2])?'group':'img'}" aria-label="${o.a||'Esquema de tu cara'}">${a}${ex[o.fx]?ex[o.fx]():''}${(o.m||[]).map(([x,y,t,k])=>`<g class="pin" data-zn="${k||t}" role="button" tabindex="0" aria-label="${k||t}" aria-pressed="${!!k&&o.pin===k}"><circle cx="${x}" cy="${y}" r="26" fill="transparent"/><circle cx="${x}" cy="${y}" r="16" fill="${o.pin===k&&k?'var(--b)':'var(--hi)'}"/><text x="${x}" y="${y+5.5}" text-anchor="middle" font-size="15.5" font-weight="600" fill="${o.pin===k&&k?'var(--v)':'var(--sobre)'}">${t}</text></g>`).join('')}</svg>`}})();
