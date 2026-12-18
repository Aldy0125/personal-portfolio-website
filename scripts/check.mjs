import fs from 'node:fs'
import assert from 'node:assert/strict'
import path from 'node:path'

const base = process.env.PAGES_BASE || ''
const url = process.env.SITE_URL || 'https://aldy0125.github.io/personal-portfolio-website/'
const html = fs.readFileSync('out/index.html','utf8')
const get = (name) => fs.readFileSync('out/'+name,'utf8')
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]))
let n=0
for(const [,href] of html.matchAll(/\s(?:src|href)="([^"]+)"/g)){
  assert.notEqual(href,'#')
  if(href.startsWith('#')) assert(ids.has(href.slice(1)),href)
  if(!href.startsWith('/'))continue
  assert(href.startsWith(base+'/'), href)
  const target=href.slice(base.length+1).split('?')[0]
  assert(fs.existsSync(path.join('out',target)),target)
  n++
}
assert(html.includes('rel="canonical" href="'+url+'"'))
assert.equal((html.match(/https:\/\/medium.com\/@AldyPutraManurung\//g)||[]).length>=3,true)
assert(get('sitemap.xml').includes('<loc>'+url+'</loc>'))
assert(get('robots.txt').includes(process.env.PRIVATE_PREVIEW==='1'?'Disallow: /':'Sitemap: '+url+'sitemap.xml'))
const data=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
assert.equal(data.mainEntity.sameAs.length,3)
assert.equal(data.mainEntity.name,'Aldy Putra Manurung')
assert(html.includes('mailto:alldymanurung25@gmail.com'))
assert(get('Aldy-Putra-Manurung-CV.pdf').startsWith('%PDF-'))
for(const img of ['flow','esp32','network','metering','rfid','geosense']) assert(fs.statSync('out/portfolio/'+img+'.webp').size>3000)
assert(!fs.existsSync('out/test-views.html'))
console.log('Verified '+n+' local references, project covers, anchors, social links, sitemap, robots, CV and profile metadata at '+url)
