import {readFileSync as read,existsSync,mkdtempSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
const c=JSON.parse(read('site.config.json'))
const html=read('dist/index.html','utf8'),css=read('dist/style.css','utf8')
const hrefs=Array.from(html.matchAll(/<a [^>]*href="([^"]+)"/g),m=>m[1])
assert.equal(hrefs.filter(h=>h===c.calendlyUrl).length,4)
if(c.contactEmail) for(const tag of ['header','footer']){
 const section=html.split(`<${tag} `)[1].split(`</${tag}>`)[0]
 assert(section.includes(`href="${c.calendlyUrl}"`))
 const contactIndex=section.indexOf(`href="mailto:${c.contactEmail}"`)
 assert(contactIndex>=0 && contactIndex<section.indexOf(`href="${c.calendlyUrl}"`))
}
assert(!html.includes('target='))
for(const h of hrefs.filter(h=>h.startsWith('#'))) assert(html.includes('id="'+h.slice(1)+'"'))
for(const [,p] of (html+css).matchAll(/(?:srcset="|src="|href="|url\()([^")]+)/g)){
 if(/^(https:|mailto:|#)/.test(p))continue
 const url=new URL(p,'https://example.org/approx-website/')
 assert(url.pathname.startsWith('/approx-website/'))
 assert(existsSync('dist/'+url.pathname.slice(16)),p)
}
assert.equal(html.match(/<details/g).length,4)
assert.equal(html.match(/<details open>/g).length,1)
assert(css.includes('prefers-reduced-motion:reduce'))
const dir=mkdtempSync(join(tmpdir(),'approx-'))
try{
 writeFileSync(join(dir,'site.config.json'),JSON.stringify({...c,calendlyUrl:''}))
 const test=spawnSync(process.execPath,[resolve('build.mjs')],{cwd:dir,encoding:'utf8'})
 assert.notEqual(test.status,0)
 assert.match(test.stderr,/Calendly event URL/)
}finally{rmSync(dir,{recursive:true})}
console.log('PASS: subpath, local resources, section targets, four booking links and contact links, FAQ defaults, motion rule, missing-URL guard')
