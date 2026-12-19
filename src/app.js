{
/*FOTOS*/
const orden='11982205 41767109 r02632 17862637 19849852 10792361 37693645 40950131 39837549 11756639 38763022 40950132 23492500 r02651 23492495 38702228 17645607 38261912 29568292 29568293 17830972 18042325 17204944 16274492 38719481 r06278 r06552 41397342 17204797'.split(' ');
const $=i=>document.getElementById(i),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;

// Foto ampliada
const t=$('track'),ir=d=>t.scrollBy({left:d*t.clientWidth,behavior:quieto?'auto':'smooth'});
const abre=(l,i)=>{const m=window.event?.target?.closest?.('button')?.querySelector('img');if(!m||quieto||!document.startViewTransition)return amplia(l,i);m.style.viewTransitionName='foto';let n;document.startViewTransition(async()=>{m.style.viewTransitionName='';amplia(l,i);n=t.children[i].querySelector('img');n.loading='eager';n.style.viewTransitionName='foto';await Promise.race([n.decode().catch(()=>{}),new Promise(r=>setTimeout(r,500))])}).finished.finally(()=>{if(n)n.style.viewTransitionName=''})};
const amplia=(l,i)=>{t.innerHTML=l.map(f=>`<figure><img loading="lazy" src="/img/${f[0]}.jpg" alt="${f[3]}"><figcaption>${f[3]}</figcaption></figure>`).join('');
 $('box').showModal();document.documentElement.style.overflow='hidden';t.scrollLeft=i*t.clientWidth};
$('box').onclose=()=>{document.documentElement.style.overflow='';t.innerHTML=''};
$('x').onclick=()=>$('box').close();$('prev').onclick=()=>ir(-1);$('next').onclick=()=>ir(1);
$('box').onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();ir(d)}};

// Menú
const ligas=[['','Inicio','41397342'],['series','Series','41767109'],['trabajo','Trabajo','38702228'],['servicios','Servicios','29568292'],['impresiones','Impresiones','17862637'],['estudio','Estudio','38763022'],['contacto','Contacto','17204797']],M=$('menu');
$('ligas').innerHTML=ligas.map((l,i)=>`<a href="/${l[0]}" data-i="${i}">${l[1]}</a>`).join('');
const fondo=i=>{[...M.querySelectorAll('img')].forEach((m,j)=>m.classList.toggle('on',i===j))};
$('abre').onclick=()=>{if(!M.querySelector('img'))M.insertAdjacentHTML('afterbegin',ligas.map(l=>`<img src="/img/${l[2]}.jpg" alt="">`).join(''));fondo(0);M.showModal();document.documentElement.style.overflow='hidden'};
M.onclose=()=>document.documentElement.style.overflow='';
$('cierra').onclick=()=>M.close();
$('ligas').onclick=e=>{if(e.target.dataset.i){document.documentElement.style.overflow='';M.close()}};
$('ligas').onpointerover=$('ligas').onfocusin=e=>{if(e.target.dataset.i)fondo(+e.target.dataset.i)};
let antes=0;const H=document.querySelector('header');
addEventListener('scroll',()=>{const y=scrollY;H.classList.toggle('fija',y>innerHeight*.8);H.classList.toggle('baja',y>antes&&y>200);antes=y},{passive:true});

// Series: cada foto abre la serie completa en grande
document.querySelectorAll('.mosaico').forEach(d=>{const l=d.dataset.f.split(' ').map(i=>fotos.find(f=>f[0]===i));
 d.onclick=e=>{const b=e.target.closest('button');if(b)abre(l,+b.dataset.i)}});

if($('hero')){
// Portada
const h=[...document.querySelectorAll('#hero img')];let k=0,va=!quieto;
const carga=i=>{if(i.dataset.src){i.src=i.dataset.src;delete i.dataset.src}};
const icono=()=>{$('pausa').ariaLabel=va?'Pausar fotos':'Reproducir fotos';$('pausa').querySelector('path').setAttribute('d',va?'M3 2h3v12H3zM10 2h3v12h-3z':'M4 2l10 6-10 6z')};
icono();addEventListener('load',()=>h.forEach(carga));
setInterval(()=>{const n=(k+1)%h.length;if(!va||document.hidden||!h[n].complete||!h[n].naturalWidth)return;h[k].classList.remove('on');h[k=n].classList.add('on');$('pie').textContent=h[k].dataset.t},5500);
$('pausa').onclick=()=>{va=!va;icono()};
// Portada con WebGL: cada cambio quema la foto como película y el cursor apenas separa los colores. Sin WebGL quedan las imágenes normales
const cine=()=>{const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:false,antialias:false});if(!g)return;
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},pr=g.createProgram();
 g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec2 q;void main(){gl_Position=vec4(q,0.,1.);}'));
 g.attachShader(pr,sh(g.FRAGMENT_SHADER,`precision highp float;uniform sampler2D a,b;uniform vec2 res,ta,tb,pa,pb,m;uniform float p,v,t;
 float h(vec2 x){return fract(sin(dot(x,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 vec2 cub(vec2 u,vec2 i,vec2 o){float s=res.x/res.y,k=i.x/i.y;vec2 r=s>k?vec2(1.,k/s):vec2(s/k,1.);return u*r+o*(1.-r);}
 vec3 lee(sampler2D s,vec2 u,vec2 i,vec2 o,vec2 d){u=cub(u,i,o);return vec3(texture2D(s,u+d).r,texture2D(s,u).g,texture2D(s,u-d).b);}
 void main(){vec2 u=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)/res,q=vec2(u.x*res.x/res.y,u.y);
 u=(u-.5)*(.955+.02*sin(t*.22))+.5;
 vec2 w=(u-m)*vec2(res.x/res.y,1.);float e=exp(-dot(w,w)*9.)*v;u-=w*e*.03;vec2 d=vec2(e*.005+sin(p*3.1416)*.006,0.);
 float f=n(q*2.6+3.)*.6+n(q*7.)*.28+n(q*21.)*.12,x=p*1.3-.15,k=smoothstep(x+.05,x-.05,f);
 vec2 z=vec2(f-.5)*.18;vec3 A=lee(a,u+z*p,ta,pa,d),B=lee(b,u-z*(1.-p),tb,pb,d);
 vec3 o=mix(A,B,k);float y=abs(f-x),on=smoothstep(0.,.06,p)*smoothstep(1.,.94,p);
 o+=on*(vec3(1.,.42,.12)*exp(-y*26.)*1.25+vec3(1.,.12,.45)*exp(-y*9.)*.4);gl_FragColor=vec4(o,1.);}`));
 g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return;g.useProgram(pr);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const q=g.getAttribLocation(pr,'q');g.enableVertexAttribArray(q);g.vertexAttribPointer(q,2,g.FLOAT,false,0,0);
 const U=n=>g.getUniformLocation(pr,n),u=Object.fromEntries('a b res ta tb pa pb m p v t'.split(' ').map(n=>[n,U(n)])),T=[];
 const tex=i=>{if(T[i])return T[i];const m=h[i],x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,m);for(const [a,b] of [[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);return T[i]=x};
 const pone=(s,i,n)=>{const x=tex(i);g.activeTexture(g.TEXTURE0+s);g.bindTexture(g.TEXTURE_2D,x);g.uniform1i(u[n],s);g.uniform2f(u['t'+n],h[i].naturalWidth,h[i].naturalHeight);const o=h[i].style.objectPosition.split(' ').map(parseFloat);g.uniform2f(u['p'+n],o[0]/100,o[1]/100)};
 const caja=$('hero');h[h.length-1].after(c);let de=k,a=k,ini=0,ve=0,mx=.5,my=.5,ox=.5,oy=.5,ver=true,ya=false;
 caja.addEventListener('pointermove',e=>{const r=caja.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;ve=Math.min(1,ve+Math.hypot(x-mx,y-my)*5);mx=x;my=y});
 const pinta1=s=>{if(!ver)return;requestAnimationFrame(pinta1);
  const D=Math.min(devicePixelRatio,1.5),W=Math.round(caja.clientWidth*D),Hh=Math.round(caja.clientHeight*D);if(c.width!==W||c.height!==Hh){c.width=W;c.height=Hh;g.viewport(0,0,W,Hh)}
  if(k!==a&&!ini){de=a;a=k;ini=s}
  let p=ini?(s-ini)/1900:0;if(p>=1){ini=0;p=0;de=a}
  ox+=(mx-ox)*.12;oy+=(my-oy)*.12;ve*=.955;
  pone(0,de,'a');pone(1,a,'b');g.uniform2f(u.res,W,Hh);g.uniform2f(u.m,ox,oy);g.uniform1f(u.p,p*p*(3-2*p));g.uniform1f(u.v,ve);g.uniform1f(u.t,s/1000);g.drawArrays(g.TRIANGLES,0,3);if(!ya){ya=true;caja.classList.add('gl')}};
 new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!ver||v&&!ya){ver=true;requestAnimationFrame(pinta1)}ver=v}).observe(caja);
 c.addEventListener('webglcontextlost',()=>{ver=false;c.remove()})};
if(!quieto)h[0].decode().then(cine).catch(()=>{});
}

if($('espectro')){
// Espectro
const esp=orden.map(o=>fotos.find(f=>f[0]===o)).filter(Boolean),E=$('espectro');
E.innerHTML=esp.map((f,i)=>`<button style="--c:${f[4]};--r:${f[1]}" data-i="${i}" aria-label="${f[3]}"><img loading="lazy" src="/img/t/${f[0]}.jpg" alt=""></button>`).join('');
let act=-1,previo=-1;
const pon=i=>{if(i===act)return;E.children[act]?.classList.remove('on');act=i;E.children[i].classList.add('on');$('nom').textContent=esp[i][3]};
pon(esp.findIndex(f=>f[0]==='17862637'));
// Se elige por posición del cursor, no por la franja que se mueve debajo
const donde=e=>{const r=E.getBoundingClientRect();return Math.max(0,Math.min(esp.length-1,Math.floor((e.clientX-r.left)/r.width*esp.length)))};
E.onpointerdown=e=>{previo=act;if(e.pointerType!=='mouse')pon(donde(e))};
E.onpointermove=e=>pon(donde(e));
E.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))pon(+e.target.dataset.i)});
E.onclick=e=>{if(e.detail===0)abre(esp,+e.target.closest('button').dataset.i);else if(previo===act)abre(esp,act)};
}

if($('wall')){
// Galería
const cats=['Todo','Escenario','Deporte','Retrato','Ciudades','Naturaleza'];let vis=fotos;
const pinta=c=>{vis=c==='Todo'?fotos:fotos.filter(f=>f[2]===c);
 $('tabs').innerHTML=cats.map(n=>`<button aria-pressed="${n===c}" data-c="${n}">${n}</button>`).join('');
 $('wall').innerHTML=vis.map((f,i)=>`<button style="--r:${f[1]};--c:${f[4]}" data-i="${i}" aria-label="Ampliar: ${f[3]}"><img loading="lazy" src="/img/t/${f[0]}.jpg" alt="${f[3]}"><span>${f[3]}</span></button>`).join('')};
const inicial=cats.find(c=>'#'+c.toLowerCase()===location.hash)||'Todo';pinta(inicial);
$('tabs').onclick=e=>{const c=e.target.dataset.c;if(!c)return;const f=()=>{pinta(c);$('tabs').querySelector(`[data-c="${c}"]`).focus({preventScroll:true})};document.startViewTransition&&!quieto?document.startViewTransition(f):f()};
$('wall').onclick=e=>{const b=e.target.closest('button');if(b)abre(vis,+b.dataset.i)};
}

if($('vista')){
// Servicios: la foto cambia con el texto que va pasando
const arts=[...document.querySelectorAll('.lista article')],vs=[...$('vista').children];
const ojo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=arts.indexOf(e.target);vs.forEach((v,j)=>v.classList.toggle('ya',j<=i))}}),{rootMargin:'-70% 0px -29% 0px'});
arts.forEach(a=>ojo.observe(a));
}

if($('ops')){
// Mensaje
let pieza='una impresión de tus fotos';
const ops=[['un concierto','deporte','danza','un retrato','un evento','una impresión'],['este mes','en los próximos tres meses','sin fecha todavía'],['en CDMX','en otra ciudad'],['para uso personal','para redes o prensa','para una marca o campaña']],sel=[0,0,0,0];
const dice=()=>{const q=sel.map((s,i)=>ops[i][s]);return q[0]==='una impresión'?`Hola, Rodrigo. Me interesa ${pieza}. Estoy ${q[2]}. ¿Me cotizas?`:`Hola, Rodrigo. Quiero fotos de ${q[0]}, ${q[1]}, ${q[2]}, ${q[3]}. ¿Me cotizas?`};
const arma=()=>{$('ops').innerHTML=ops.map((g,i)=>`<div role="group" aria-label="${['Qué','Cuándo','Dónde','Uso'][i]}">${g.map((o,j)=>`<button aria-pressed="${sel[i]===j}" data-g="${i}" data-o="${j}">${o[0].toUpperCase()+o.slice(1)}</button>`).join('')}</div>`).join('');$('msj').textContent=dice()};
const Q=new URLSearchParams(location.search),fq=fotos.find(f=>f[0]===Q.get('foto'));if(+Q.get('que')<ops[0].length)sel[0]=+Q.get('que');if(fq&&/^\d+x\d+$/.test(Q.get('medida')))pieza=`la impresión de «${fq[3]}» en ${Q.get('medida').replace('x',' × ')} cm`;
arma();
$('ops').onclick=e=>{const {g,o}=e.target.dataset;if(g){sel[g]=+o;arma();$('ops').querySelector(`[data-g="${g}"][data-o="${o}"]`).focus()}};
$('env').onclick=()=>{navigator.clipboard?.writeText(dice()).then(()=>$('ok').textContent='Copiado. Pégalo en el mensaje.',()=>{})};
}

if($('pared')){
// Impresiones: medidas en cm, lado corto y lado largo
const pz='38702228 17862637 10960836 18042325 19849852 17204944 16274492 17204797'.split(' ').map(i=>fotos.find(f=>f[0]===i)),md=[[40,60],[60,90],[100,150]];let pi=0,mi=1;
const cuelga=()=>{const f=pz[pi],v=f[1]<1,[a,b]=md[mi],P=$('pared').style;P.setProperty('--c',f[4]);P.setProperty('--w',v?a:b);P.setProperty('--r',v?'2/3':'3/2');$('obra').src=`/img/${f[0]}.jpg`;$('obra').alt=f[3];
 $('piezas').querySelectorAll('button').forEach((x,i)=>x.ariaPressed=i===pi);$('medidas').querySelectorAll('button').forEach((x,i)=>x.ariaPressed=i===mi)};
$('piezas').innerHTML=pz.map((f,i)=>`<button style="--r:${f[1]}" data-i="${i}" aria-label="${f[3]}"><img loading="lazy" src="/img/t/${f[0]}.jpg" alt=""></button>`).join('');
$('medidas').innerHTML=md.map((m,i)=>`<button data-i="${i}">${m[0]} × ${m[1]} cm</button>`).join('');
cuelga();
$('piezas').onclick=e=>{const b=e.target.closest('button');if(b){pi=+b.dataset.i;cuelga()}};
$('medidas').onclick=e=>{if(e.target.dataset.i){mi=+e.target.dataset.i;cuelga()}};
$('pide').onclick=()=>location.href=`/contacto?que=5&foto=${pz[pi][0]}&medida=${md[mi].join('x')}`;
}

if($('revelado')){
// Cuarto oscuro: el avance del scroll revela la foto, prende la luz y la abre a pantalla completa
const R=$('revelado'),cama=R.firstElementChild.style,tr=(p,a,b)=>{const x=Math.max(0,Math.min(1,(p-a)/(b-a)));return x*x*(3-2*x)};
const revela=()=>{const r=R.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;
 const p=quieto?1:Math.max(0,Math.min(1,-r.top/(r.height-innerHeight))),z=tr(p,.5,.85);
 for(const [n,v] of [['--n',tr(p,.04,.48)],['--l',1-tr(p,.5,.68)],['--k',tr(p,.58,.82)],['--s',.58+.42*z],['--g',(-5+3*Math.sin(p*14))*(1-z)+'deg'],['--b',4*(1-z)+'vmin'],['--o',tr(p,.84,.96)]])cama.setProperty(n,v)};
addEventListener('scroll',revela,{passive:true});addEventListener('resize',revela);revela();
}
}
