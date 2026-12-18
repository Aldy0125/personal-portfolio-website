import {siteURL} from '@/lib/profile'
export const dynamic = 'force-static'
export default function robots() {
  return process.env.PRIVATE_PREVIEW === '1' ? {rules:{userAgent:'*',disallow:'/'}} :
    {rules:{userAgent:'*', allow:'/'},sitemap:new URL('sitemap.xml',siteURL).href}
}
