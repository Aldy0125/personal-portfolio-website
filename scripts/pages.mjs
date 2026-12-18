// Build a static site at the repository subpath. Align the metadata and assets.
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { writeFileSync } from 'node:fs'
const require = createRequire(import.meta.url)
const base = process.env.PAGES_BASE ?? '/personal-portfolio-website'
const url = process.env.SITE_URL || 'https://aldy0125.github.io'+base+'/'
const env = {...process.env,PAGES_BASE:base,SITE_URL:url,PRIVATE_PREVIEW:'0'}
for (const args of [[require.resolve('next/dist/bin/next'),'build'],['scripts/check.mjs']]){
  const task = spawnSync(process.execPath,args,{stdio:'inherit',env})
  if(task.status!==0)process.exit(task.status||1)
}
writeFileSync('out/.nojekyll','')
