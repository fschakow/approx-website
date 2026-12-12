import {createHash} from 'node:crypto'
import {readFileSync as read, writeFileSync as write, mkdirSync, cpSync,rmSync} from 'node:fs'
const config=JSON.parse(read('site.config.json','utf8'))
const {images:i,colors,calendlyUrl:url,contactEmail:email,customDomain:domain,problem,steps,process:how,faq,final}=config
const preview=process.argv.includes('--preview')
if(!/^https:\/\/calendly\.com\/[\w-]+\/[\w-]+\/?$/.test(url) && (!preview||url)) throw Error('A valid Calendly event URL is required')
const base=domain?'https://'+domain+'/':process.env.SITE_URL?.replace(/\/?$/,'/')||''
const logo=`<a class="brand" href="#top"><img width="44" height="44" src="${i.mark}" alt="">${config.name}</a>`
const book=url?`<a class="btn" href="${url}">${config.book}</a>`:`<details><summary>${config.book}</summary><p>${config.notice}</p></details>`
const contact=email?`<a class="btn contact" href="mailto:${email}">${config.contact}</a>`:''
const buttons=`<div class="contact-actions">${url?`<a class="btn" href="${url}"><span class="full-book">${config.book}</span><span class="short-book">${config.shortBook}</span></a>`:book}${contact}</div>`
const css=':root{'+Object.entries(colors).map(([k,v])=>'--'+k+':'+v).join(';')+'}\n'+read('style.css','utf8')
const html=`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${config.title}</title>
<meta name="description" content="${config.description}">
<meta property="og:type" content="website"><meta property="og:title" content="${config.title}">
<meta property="og:description" content="${config.description}">
${base?`<link rel="canonical" href="${base}"><meta property="og:url" content="${base}"><meta property="og:image" content="${base+i.photo}"><meta name="twitter:card" content="summary_large_image">`:''}
<link rel="icon" href="${i.mark}">
<link rel="preload" href="assets/barlow.ttf" as="font" crossorigin>
<link rel="preload" href="assets/plex.ttf" as="font" crossorigin>
<link rel="stylesheet" href="style.css">
</head>
<body id="top">
<a class="skip" href="#main">${config.skip}</a>
<header class="wrap">${logo}<nav>${config.nav.map(([label,link])=>`<a href="${link}">${label}</a>`).join('')}${buttons}</nav></header>
<main id="main">
<section class="hero"><picture>
<source media="(max-width:680px)" srcset="${i.small}" type="image/webp">
<img src="${i.photo}" alt="" width="1920" height="1080" fetchpriority="high">
</picture><div class="wrap">
<div class="label">${config.label}</div>
<h1>${config.headline.split('\n').map(l=>'<span>'+l+'</span>').join(' ')}</h1>
<p>${config.description}</p>
<div class="actions">${book}<a class="btn outline" href="#how-we-help">${config.secondary.replace('↓','<span aria-hidden="true">↓</span>')}</a></div>
</div></section>
<section class="wrap space problem" id="how-we-help">
<div><h2>${problem[0]}</h2>${problem.slice(1,-1).map(t=>'<p>'+t+'</p>').join('')}</div>
<div class="diagram" aria-hidden="true"><img src="${i.drawing}" alt="" width="660" height="570"></div>
<p class="bridge">${problem.at(-1)}</p></section>
<section id="process"><div class="wrap space"><h2>${how[0]}</h2>
<ol>${steps.map(([t,p],j)=>`<li><span>0${j+1}</span><h3>${t}</h3><p>${p}</p></li>`).join('\n')}</ol></div></section>
<section id="questions" class="wrap space"><h2>${config.questions}</h2><div>
${faq.map(([q,a],j)=>`<details${j?'':' open'}><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
</div></section>
<section class="closing"><div class="wrap"><div><h2>${final[0]}</h2><p>${final[1]}</p></div>${book}</div></section>
</main>
<footer class="wrap">${logo}<small>© ${new Date().getFullYear()} ${config.name}</small>${buttons}</footer>
</body></html>`
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist')
cpSync('assets','dist/assets',{recursive:true})
const stylesheet='style-'+createHash('sha256').update(css).digest('hex').slice(0,12)+'.css'
write('dist/index.html',html.replace('href="style.css"','href="'+stylesheet+'"'))
write('dist/'+stylesheet,css)
write('dist/style.css',css)
if(domain)write('dist/CNAME',domain)
if(preview){
 const data=path=>'data:'+({ttf:'font/ttf',svg:'image/svg+xml',avif:'image/avif',webp:'image/webp'})[path.split('.').pop()]+';base64,'+read(path).toString('base64')
 const single=html.replace(/<link rel="preload".*\n/g,'').replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>').replace(/assets\/[\w-]+\.(?:ttf|svg|avif|webp)/g,data)
 write('Approx.html',single)
}
