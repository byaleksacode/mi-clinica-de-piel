/* Análisis en el propio móvil, sin cuenta ni servidor. Encuentra la cara y compara el color de cada zona con el resto de tu piel.
   Mide color, brillo y puntos rojos. No reconoce enfermedades. Detector: @vladmandic/face-api (MIT), en la carpeta cara/. */
const PIEL=(()=>{let listo=null;const N=720,H=Math.hypot;
const carga1=()=>listo||(listo=(async()=>{await new Promise((s,n)=>{const e=document.createElement('script');e.src='cara/face-api.js';e.onload=s;e.onerror=()=>n({code:'motor'});document.head.append(e)});try{await faceapi.tf.ready();await faceapi.nets.tinyFaceDetector.loadFromUri('cara');await faceapi.nets.faceLandmark68Net.loadFromUri('cara')}catch{throw{code:'motor'}}})().catch(e=>{listo=null;throw e}));
const lin=new Float32Array(256).map((_,i)=>{const c=i/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)}),fl=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;
const q=(a,p)=>{if(!a.length)return NaN;const b=Float32Array.from(a).sort();return b[Math.min(b.length-1,Math.floor(p*b.length))]};
/* media en ventana de radio r usando solo piel */
const media=(v,m,w,h,r)=>{const S=new Float64Array((w+1)*(h+1)),C=new Float64Array((w+1)*(h+1)),o=new Float32Array(w*h);for(let y=0;y<h;y++){let s=0,c=0;for(let x=0;x<w;x++){const i=y*w+x;if(m[i]){s+=v[i];c++}S[(y+1)*(w+1)+x+1]=S[y*(w+1)+x+1]+s;C[(y+1)*(w+1)+x+1]=C[y*(w+1)+x+1]+c}}
for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=Math.max(0,x-r),b=Math.min(w,x+r+1),d=Math.max(0,y-r),e=Math.min(h,y+r+1),f=A=>A[e*(w+1)+b]-A[d*(w+1)+b]-A[e*(w+1)+a]+A[d*(w+1)+a],n=f(C);o[y*w+x]=n>0?f(S)/n:v[y*w+x]}return o};
const analiza=async blob=>{await carga1();const im=await new Promise((s,n)=>{const i=new Image(),u=URL.createObjectURL(blob);i.onload=()=>{s(i);setTimeout(()=>URL.revokeObjectURL(u),2000)};i.onerror=()=>n({code:'foto'});i.src=u});
const W0=im.naturalWidth,H0=im.naturalHeight,c0=document.createElement('canvas'),k0=Math.min(1,1000/Math.max(W0,H0));c0.width=W0*k0;c0.height=H0*k0;c0.getContext('2d').drawImage(im,0,0,c0.width,c0.height);
let r=null;for(const s of[416,512,320,608]){r=await faceapi.detectSingleFace(c0,new faceapi.TinyFaceDetectorOptions({inputSize:s,scoreThreshold:.3})).withFaceLandmarks();if(r)break}
if(!r)throw{code:'cara'};
/* de lado, las zonas caen fuera de la cara */
const Q=r.landmarks.positions,dA=H(Q[30].x-Q[2].x,Q[30].y-Q[2].y),dB=H(Q[30].x-Q[14].x,Q[30].y-Q[14].y),giro=Math.min(dA,dB)/Math.max(dA,dB);if(giro<.5)throw{code:'lado'};
/* recorte de la cara a tamaño fijo */
const P0=r.landmarks.positions.map(p=>[p.x/k0,p.y/k0]),xs=P0.map(p=>p[0]),ys=P0.map(p=>p[1]),bw=Math.max(...xs)-Math.min(...xs),bh=Math.max(...ys)-Math.min(...ys),x0=Math.max(0,Math.min(...xs)-bw*.12),y0=Math.max(0,Math.min(...ys)-bh*.5),x1=Math.min(W0,Math.max(...xs)+bw*.12),y1=Math.min(H0,Math.max(...ys)+bh*.08);if(bw<160)throw{code:'lejos'};
const k=N/Math.max(x1-x0,y1-y0),w=Math.round((x1-x0)*k),h=Math.round((y1-y0)*k),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,x0,y0,x1-x0,y1-y0,0,0,w,h);const p=P0.map(([x,y])=>[(x-x0)*k,(y-y0)*k]),d=g.getImageData(0,0,w,h).data,n=w*h,L=new Float32Array(n),A=new Float32Array(n),B=new Float32Array(n);
for(let i=0;i<n;i++){const R=lin[d[i*4]],G=lin[d[i*4+1]],Z=lin[d[i*4+2]],X=fl((.4124*R+.3576*G+.1805*Z)/.9505),Y=fl(.2126*R+.7152*G+.0722*Z),U=fl((.0193*R+.1192*G+.9505*Z)/1.089);L[i]=116*Y-16;A[i]=500*(X-Y);B[i]=200*(Y-U)}
const mez=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],med=(...l)=>l.reduce((s,z)=>[s[0]+z[0]/l.length,s[1]+z[1]/l.length],[0,0]);
const lado=(eo,ei,eb,j,boca,ala)=>{const o=med(...eb),al=p[33][1]-p[27][1],ab=[o[0],o[1]+al*.32],c1=med(p[j[1]],ala);return[mez([ei[0],ab[1]],ala,.35),ab,mez([eo[0],ab[1]],p[j[0]],.45),mez(p[j[1]],c1,.3),mez(p[j[2]],boca,.45),mez(boca,p[j[1]],.22),mez(ala,p[j[1]],.16)]};
const up=[p[27][0]-p[8][0],p[27][1]-p[8][1]],fr=t=>q2=>[q2[0]+up[0]*t,q2[1]+up[1]*t],Zn={cheekA:lado(p[36],p[39],[p[40],p[41]],[1,3,5],p[48],p[31]),cheekB:lado(p[45],p[42],[p[46],p[47]],[15,13,11],p[54],p[35]),
nariz:[mez(p[27],p[39],.55),mez(p[29],p[31],1),mez(p[31],p[29],.25),mez(p[33],p[30],.45),mez(p[35],p[29],.25),mez(p[29],p[35],1),mez(p[27],p[42],.55)],
frente:[...[18,19,20,21,22,23,24,25].map(i=>fr(.07)(p[i])),...[24,22,21,19].map(i=>fr(.42)(p[i]))],
barbilla:[mez(p[48],p[6],.5),mez(p[57],p[8],.42),mez(p[54],p[10],.5),mez(p[10],p[57],.2),mez(p[8],p[57],.15),mez(p[6],p[57],.2)]};
const masc=pol=>{const q3=document.createElement('canvas');q3.width=w;q3.height=h;const z=q3.getContext('2d',{willReadFrequently:true});z.beginPath();pol.forEach(([x,y],i)=>i?z.lineTo(x,y):z.moveTo(x,y));z.closePath();z.fill();const e=z.getImageData(0,0,w,h).data,m=new Uint8Array(n);let s=0;for(let i=0;i<n;i++)if(e[i*4+3]>127){m[i]=1;s++}return[m,s]};
const M={},S={};for(const z in Zn)[M[z],S[z]]=masc(Zn[z]);
/* de perfil, la mejilla que casi no se ve se descarta */
const mx=Math.max(S.cheekA,S.cheekB);for(const z of['cheekA','cheekB'])if(S[z]<mx*.3)delete M[z];
let all=[];for(const z in M)for(let i=0;i<n;i+=3)if(M[z][i])all.push(i);const mL=q(all.map(i=>L[i]),.5),mA=q(all.map(i=>A[i]),.5),mB=q(all.map(i=>B[i]),.5),piel=new Uint8Array(n),tod=new Uint8Array(n);
for(const z in M)for(let i=0;i<n;i++)if(M[z][i]){tod[i]=1;if(L[i]>mL-24&&Math.abs(A[i]-mA)<20&&Math.abs(B[i]-mB)<22)piel[i]=1}
const As=media(A,piel,w,h,5),Ab=media(A,piel,w,h,26),Ls=media(L,piel,w,h,2),Lb=media(L,piel,w,h,40),Bs=media(B,piel,w,h,2),Bb=media(B,piel,w,h,40);
const val=(z,v)=>{const o=[];for(let i=0;i<n;i+=2)if(M[z]?.[i]&&piel[i])o.push(v[i]);return o},ref=q(['cheekA','cheekB','frente','barbilla','nariz'].filter(z=>M[z]).flatMap(z=>val(z,As)),.2);
const Rz={};for(const z in M){const o=val(z,As);if(o.length>200)Rz[z]={m:q(o,.5)-ref,p:q(o,.9)-ref}}
/* brillo: puntos mucho más claros y menos amarillos que lo de alrededor */
const Bz={};for(const z of['frente','nariz','cheekA','cheekB'])if(M[z]){let t=0,b=0;for(let i=0;i<n;i++)if(M[z][i]){t++;if(L[i]>mL-24&&Ls[i]-Lb[i]>7&&Bb[i]-Bs[i]>1)b++}Bz[z]=b/t*100}
/* puntos rojos: manchas pequeñas más rojas que su entorno y no oscuras (los lunares no cuentan) */
const Ap=media(A,piel,w,h,2),Lp=media(L,piel,w,h,14),vis=new Uint8Array(n),pts=[];for(let i=0;i<n;i++)if(piel[i]&&!vis[i]&&Ap[i]-Ab[i]>5.5){const st=[i];vis[i]=1;let a=0,sx=0,sy=0,sl=0,sb=0,x2=0,x3=w,y2=0,y3=h;while(st.length){const j=st.pop(),x=j%w,y=(j-x)/w;a++;sx+=x;sy+=y;sl+=Ls[j]-Lp[j];sb+=Bs[j]-Bb[j];x2=Math.max(x2,x);x3=Math.min(x3,x);y2=Math.max(y2,y);y3=Math.min(y3,y);for(const e of[j-1,j+1,j-w,j+w])if(e>=0&&e<n&&!vis[e]&&piel[e]&&Ap[e]-Ab[e]>4){vis[e]=1;st.push(e)}}
const bw2=x2-x3+1,bh2=y2-y3+1;if(a>=18&&a<650&&Math.max(bw2,bh2)/Math.min(bw2,bh2)<2.6&&a/(bw2*bh2)>.42&&sl/a>-9&&[[14,0],[-14,0],[0,14],[0,-14]].every(([u,t2])=>{const X=Math.round(sx/a+u),Y=Math.round(sy/a+t2);return X>=0&&X<w&&Y>=0&&Y<h&&tod[Y*w+X]}))pts.push([sx/a,sy/a,Math.sqrt(a/3.14)])}
/* calidad de la foto */
let s2=0,sc=0;for(let y=1;y<h-1;y+=2)for(let x=1;x<w-1;x+=2){const i=y*w+x;if(piel[i]){const e=4*L[i]-L[i-1]-L[i+1]-L[i-w]-L[i+w];s2+=e*e;sc++}}const nit=Math.sqrt(s2/Math.max(1,sc)),luzA=q(val('cheekA',L),.5),luzB=q(val('cheekB',L),.5);
if(mL<42)throw{code:'oscura'};if(mL>93)throw{code:'quemada'};if(nit<1)throw{code:'borrosa'};
/* mapa de rojez sobre la foto */
const cm=document.createElement('canvas');cm.width=w;cm.height=h;const z=cm.getContext('2d');z.drawImage(c,0,0);/* puntitos claros, más grandes donde hay más rojez; la piel se ve como es */
z.fillStyle='#FFFDF4';for(let y=7;y<h;y+=13)for(let x=7;x<w;x+=13){const i=y*w+x;if(!piel[i])continue;const t=Math.min(1,(As[i]-ref-4)/9);if(t>0){z.globalAlpha=.55+t*.35;z.beginPath();z.arc(x,y,1.3+t*3,0,7);z.fill()}}z.globalAlpha=1;
z.strokeStyle='#F6F5A6';z.lineWidth=3;pts.forEach(([x,y,r])=>{z.beginPath();z.arc(x,y,r+7,0,7);z.stroke()});
return{rojez:Rz,brillo:Bz,puntos:pts.length,nit,mL,mA,mB,ref,luz:Math.abs(luzA-luzB)||0,giro,mapa:cm,Zn}};
/* de números a palabras. Las mejillas y la nariz siempre son algo más rojas: hasta 3 no cuenta como rojez */
const niv=(x,...c)=>c.filter(z=>x>=z).length;
const juzga=(r,ant)=>{const R=r.rojez,mej=[R.cheekA,R.cheekB].filter(Boolean),zs=[...mej,R.nariz].filter(Boolean),av=(f,l=zs)=>l.reduce((s,z)=>s+f(z),0)/Math.max(1,l.length),ir=(av(z=>z.m)+av(z=>z.p))/2,ib=Math.max(r.brillo.frente||0,r.brillo.nariz||0),n={rojez:niv(ir,3,6,9),granos:niv(r.puntos,1,4,9),seq:null,brillo:niv(ib,1.2,5,12)},T=['casi nada de rojez','un poco de rojez','bastante rojez','mucha rojez'];
const roj=[];if(mej.length&&av(z=>(z.m+z.p)/2,mej)>=3.5)roj.push('las mejillas');if(R.nariz&&(R.nariz.m+R.nariz.p)/2>=3.5)roj.push('la nariz');if(R.frente&&(R.frente.m+R.frente.p)/2>=3.5)roj.push('la frente');if(R.barbilla&&(R.barbilla.m+R.barbilla.p)/2>=3.5)roj.push('la barbilla');
const lista=l=>l.length>1?l.slice(0,-1).join(', ')+' y '+l.at(-1):l[0],des=mej.length===2&&Math.abs(R.cheekA.m-R.cheekB.m)>1.8;
let zonas=roj.length&&n.rojez?`Se nota más en ${lista(roj)}.${des?' Una mejilla está más roja que la otra.':''}`:'';if(n.brillo)zonas+=`${zonas?' ':''}El brillo está en ${lista([['la frente',r.brillo.frente],['la nariz',r.brillo.nariz]].filter(z=>z[1]>=1.2).map(z=>z[0]))}.`;
const m={r:+ir.toFixed(1),b:+ib.toFixed(1),p:r.puntos,L:Math.round(r.mL),B:Math.round(r.mB)};let cambio='';if(ant)cambio=Math.abs(ant.L-m.L)>5||Math.abs(ant.B-m.B)>5?'La luz es distinta a la de la otra foto, así que no las comparo.':m.r-ant.r>1.2?'Hoy está más roja.':ant.r-m.r>1.2?'Hoy está menos roja.':'La rojez está más o menos igual.';
const c=[];if(n.rojez>=2)c.push('Agua tibia, sin frotar, y aléjate del radiador.','Hoy, nada de productos nuevos ni exfoliantes.');else c.push(n.rojez?'Agua tibia y sin frotar.':'Sigue con tu rutina de siempre.');if(n.granos)c.push('No toques los puntos rojos.');if(n.brillo>=2)c.push('Para quitar el brillo, un papel absorbente. No te laves la cara de más.');c.push('Por la mañana, protector solar.');
const bien=n.rojez===0?'El tono se ve parejo.':!n.granos?'No se ven puntos rojos marcados.':R.frente&&!roj.includes('la frente')?'La frente se ve tranquila.':!n.brillo?'No se ve exceso de brillo.':'';
return{loc:1,vale:true,resumen:`Se ve ${T[n.rojez]} comparada con el resto de tu piel.${r.puntos?` Hay ${r.puntos===1?'un punto rojo':r.puntos+' puntos rojos'}.`:''}`,bien,zonas,cambio,consulta:n.rojez===3?'Si la rojez dura varios días o escuece, pide cita.':'',consejos:c.slice(0,3),n,m,luz:r.luz>12?'Un lado tiene mucha más luz que el otro. Ponte de cara a la ventana para medir mejor.':r.mB>27?'La luz es muy amarilla. Con luz de día se mide mejor.':'',mapa:r.mapa.toDataURL('image/jpeg',.85)}};
return{juzga,analiza,carga1}})();
