// Arma las páginas del sitio a partir de src/ y las deja en public/
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import fotos from './src/fotos.mjs';
const SITIO='https://armendariz-photography.vercel.app',lee=n=>readFile('src/'+n,'utf8'),F=i=>{const f=fotos.find(f=>f[0]===i);if(!f)throw Error('Falta la foto '+i);return f};
const [css,app,logo,icono]=await Promise.all(['base.css','app.js','logo.svg','icono.txt'].map(lee));
const parte=async n=>(await lee(n+'.html')).replaceAll('src="img/','src="/img/');
const P=Object.fromEntries(await Promise.all('portada color trabajo revelado servicios impresiones estudio contacto'.split(' ').map(async n=>[n,await parte(n)])));
const uno=h=>h.replace('<h2>','<h1>').replace('</h2>','</h1>');

// Para agregar una serie: ruta, nombre, línea, foto de portada, encuadre y fotos
const series=[
['rockotitlan','Rockotitlán','Abominablez en vivo, con humo, neón y luz roja.','41767109','60% 50%','41397342 r06278 r06637 r06552 r06467 r06075 41767109'],
['rockland','Rockland','Del escenario a las gradas de la Arena CDMX.','r05014','50% 24%','r05106 r05007 r05033 r04919 ig-rockland r05014'],
['americano','Americano','Leones Anáhuac, desde la línea: noche, golpes y lluvia.','r03701','42% 50%','r03411 r05256 r03316 r02861 r02858 39837549 r03200 r03072 r03701'],
['beisbol','Beisbol','Leones Anáhuac, del montículo a la caja de bateo.','r07209','50% 40%','40950132 r07273 r07144 r07211 r07286 r07594 r07328 r07688 r07685 r07684 r07867 r07743 r07747 r07353 r07028 r07383 r07385 40950131 r07782 r07561 r07209'],
['amazonas','Amazonas','Un pescador y su canoa, Perú.','38719481','50% 14%','38719480 38719481']];
const n=s=>s[5].split(' ').length+' fotos';
const capas=(c='')=>`<div class="capas ${c}">${series.map(s=>`<a href="/series/${s[0]}"><img src="/img/${s[3]}.jpg" alt="${F(s[3])[3]}" loading="lazy" style="object-position:${s[4]};view-transition-name:s-${s[0]}"><span><b>${s[1]}</b><small>${n(s)}</small></span></a>`).join('')}</div>`;
// Las horizontales van a todo lo ancho; las verticales, de tres en tres o en pares
const mosaico=s=>{const l=s[5].split(' ').map(F),v=l.filter(f=>f[1]<1).length;let k=0;
 const c=l.map(f=>f[1]>1?'ancha':v%3===0?'tercio':v%2&&++k===v?'sola':'');
 const par=Math.max(...l.filter((f,i)=>!c[i]).map(f=>f[1]),0);
 let t=0;c.forEach((x,i)=>{t=x==='tercio'?t+1:0;if(t%2&&c[i+1]!=='tercio'&&x==='tercio')c[i]='tercio nones'});
 return `<div class="mosaico" data-f="${s[5]}">${l.map((f,i)=>{const a=m=>Math.round(Math.min(m[0],m[1]*f[1]));
 return `<button class="${c[i]}" style="--r:${c[i]?f[1]:par};--c:${f[4]}" data-i="${i}" aria-label="Ampliar: ${f[3]}"><img src="/img/${f[0]}.jpg" srcset="/img/t/${f[0]}.jpg ${a([900,1000])}w, /img/${f[0]}.jpg ${a([1700,1900])}w" sizes="${c[i]==='ancha'?'100vw':c[i].startsWith('tercio')?`(max-width:700px) ${c[i]==='tercio'?50:100}vw, 34vw`:'50vw'}" alt="${f[3]}" loading="lazy"></button>`}).join('')}</div>`};
const llama='<section class="llama pad"><h2>¿Qué vamos a fotografiar?</h2><a href="/contacto">Cotizar una sesión</a></section>';

const menu=[['series','Series'],['trabajo','Trabajo'],['servicios','Servicios'],['impresiones','Impresiones'],['estudio','Estudio']];
const equis='<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>';
const pagina=({ruta,titulo,desc,foto,html,interior=true})=>`<!DOCTYPE html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<title>${titulo}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${desc}">
<meta name="theme-color" content="#09080b">
<link rel="canonical" href="${SITIO}/${ruta}">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${SITIO}/img/${foto}.jpg">
${icono}
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@200;400;600&display=swap">
<link rel="stylesheet" href="/estilo.css">
<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
${ruta?'':`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'ProfessionalService',name:'Armendáriz Photography',description:desc,founder:'Rodrigo Armendáriz',foundingDate:'2018',areaServed:'Ciudad de México',url:SITIO+'/',sameAs:['https://www.instagram.com/armendariz_photography/','https://www.pexels.com/@rodrigo-armendariz-160126099/']})}</script>
<script>{const v={'#series':'series','#trabajo':'trabajo','#servicios':'servicios','#impresiones':'impresiones','#estudio':'estudio','#contacto':'contacto'}[location.hash];if(v)location.replace('/'+v)}</script>`}
</head>
<body>
<header class="pad">
 <a href="/" aria-label="Armendáriz Photography, inicio">${logo}</a>
 <nav aria-label="Principal">${menu.map(([r,t])=>`<a href="/${r}"${ruta.split('/')[0]===r?' aria-current="page"':''}>${t}</a>`).join('')}<button id="abre" aria-haspopup="dialog">Menú</button><a class="cta" href="/contacto">Cotizar</a></nav>
</header>
<main${interior?' class="interior"':''}>
${html}
</main>
<footer class="pad"><span>© 2026 Armendáriz Photography</span><span><a href="https://www.instagram.com/armendariz_photography/">Instagram</a><a href="https://www.pexels.com/@rodrigo-armendariz-160126099/">Pexels</a></span></footer>
<dialog id="menu" aria-label="Menú"><button id="cierra" aria-label="Cerrar menú" style="top:18px;right:clamp(16px,4vw,64px)">${equis}</button><nav class="pad" id="ligas"></nav></dialog>
<dialog id="box" aria-label="Foto ampliada"><button id="x" aria-label="Cerrar">${equis}</button><button id="prev" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button><button id="next" aria-label="Siguiente"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button><div id="track"></div></dialog>
<script src="/app.js"></script>
</body>
</html>
`;

let q=0;const servicios=uno(P.servicios.replace(/<h2>/,'<h2>')).replace(/<\/p><\/article>/g,()=>`</p><a href="/contacto?que=${[0,1,2,3,5][q++]}">Cotizar</a></article>`);
const N='Armendáriz Photography',paginas=[
{ruta:'',titulo:N+', fotógrafo en CDMX',desc:'Fotografía de conciertos, deporte, danza y retrato en Ciudad de México.',foto:'41397342',interior:false,html:`${P.portada}
<section class="sec" style="padding-bottom:0"><div class="pad enca"><h2>Series</h2></div>${capas()}</section>
${P.color}
${P.revelado}
<section class="sec pad indice"><a href="/trabajo">Trabajo<small>${fotos.length} fotos para filtrar</small></a><a href="/servicios">Servicios<small>Conciertos, deporte, danza, retrato</small></a><a href="/impresiones">Impresiones<small>Míralas a escala en una pared</small></a><a href="/estudio">Estudio<small>Quién está detrás de la cámara</small></a></section>
${llama}`},
{ruta:'series',titulo:'Series | '+N,desc:'Series de fotografía: Rockotitlán, Rockland, futbol americano, beisbol y Amazonas.',foto:'41767109',html:`<section><div class="pad enca"><h1>Series</h1><p>Cinco trabajos completos, de los foros de la CDMX al Amazonas.</p></div>${capas('filas')}</section>`},
...series.map((s,i)=>{const z=series[(i+1)%series.length];return {ruta:'series/'+s[0],titulo:`${s[1]} | ${N}`,desc:s[2],foto:s[3],interior:false,html:`<section class="portadilla"><img src="/img/${s[3]}.jpg" alt="${F(s[3])[3]}" style="object-position:${s[4]};view-transition-name:s-${s[0]}"><div class="pad"><h1>${s[1]}</h1><p>${s[2]}</p></div></section>
${mosaico(s)}
<a class="sigue" href="/series/${z[0]}"><img src="/img/${z[3]}.jpg" alt="" loading="lazy" style="object-position:${z[4]}"><span class="pad">Siguiente serie<b>${z[1]}</b></span></a>`}}),
{ruta:'trabajo',titulo:'Trabajo | '+N,desc:'Galería de fotografía: escenario, deporte, retrato, ciudades y naturaleza.',foto:'38702228',html:uno(P.trabajo)+llama},
{ruta:'servicios',titulo:'Servicios de fotografía en CDMX | '+N,desc:'Fotografía de conciertos y eventos, deporte, danza, retrato e impresiones fine art en Ciudad de México.',foto:'29568292',interior:false,html:servicios+llama},
{ruta:'impresiones',titulo:'Impresiones fine art | '+N,desc:'Elige una foto y una medida, y mírala a escala en una pared antes de cotizarla.',foto:'17862637',html:uno(P.impresiones)},
{ruta:'estudio',titulo:'Estudio | '+N,desc:'Rodrigo Armendáriz, fotógrafo en Ciudad de México desde 2018.',foto:'38763022',html:uno(P.estudio)+llama},
{ruta:'contacto',titulo:'Cotizar | '+N,desc:'Arma tu mensaje y cotiza una sesión de fotos en Ciudad de México.',foto:'17204797',interior:false,html:uno(P.contacto)},
{ruta:'404',titulo:'Página no encontrada | '+N,desc:'Esta página no existe.',foto:'41397342',html:'<section class="pad sec indice"><h1 style="margin-bottom:48px">Esta página no existe</h1><a href="/series">Series</a><a href="/trabajo">Trabajo</a><a href="/contacto">Contacto</a></section>'}];

await mkdir('public/series',{recursive:true});
await writeFile('public/estilo.css',css);
await writeFile('public/app.js',app.replace('/*FOTOS*/','const fotos='+JSON.stringify(fotos)+';'));
for(const p of paginas)await writeFile(`public/${p.ruta||'index'}.html`,pagina(p));
const ver=paginas.filter(p=>p.ruta!=='404');
await writeFile('public/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${ver.map(p=>`<url><loc>${SITIO}/${p.ruta}</loc></url>`).join('')}</urlset>\n`);
await writeFile('public/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${SITIO}/sitemap.xml\n`);
console.log(paginas.length,'páginas,',fotos.length,'fotos');
