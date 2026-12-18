import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { profile, siteURL, basePath } from '@/lib/profile'
import './globals.css'

const sans = localFont({
  src: [
    {path:'./fonts/DMSans_400Regular.ttf',weight:'400'},
    {path:'./fonts/DMSans_700Bold.ttf',weight:'700'},
  ],
  display: 'swap',
})
const title = profile.name + ' | Computer Networks, Backend Engineering & IoT'
const description = 'Electrical Engineering student at Institut Teknologi Del and former Backend AI Engineering Intern at FlyRank AI. Explore my networking projects, IoT prototypes, and writing.'
const image = new URL('portfolio/social.jpg',siteURL).href
export const metadata: Metadata = {
  metadataBase: new URL(siteURL), title, description,
  authors: [{name:profile.name}], alternates:{canonical:siteURL},
  icons: {icon:basePath+'/portfolio/mark.png'},
  openGraph: {type:'profile',title,description,url:siteURL,images:[{url:image,width:1200,height:630,alt:profile.name}]},
  twitter:{card:'summary_large_image',title,description,images:[image]},
  robots: process.env.PRIVATE_PREVIEW === '1' ? {index:false,follow:false} : {index:true,follow:true},
}
const schema = {
  '@context':'https://schema.org','@type':'ProfilePage',url:siteURL, name:title,
  mainEntity:{'@type':'Person', name:profile.name, url:siteURL, image:new URL('images/aldy-manurung-cutout.png',siteURL).href,
    affiliation:{'@type':'CollegeOrUniversity',name:'Institut Teknologi Del'},
    knowsAbout:['Computer Networks','Network Automation','Backend Engineering','Internet of Things'],
    sameAs:[profile.git,profile.linkedin,profile.medium]}
}
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" className={sans.className} suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{__html:"try{if(localStorage.getItem('aldy-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}"}}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    </head>
    <body>{children}</body>
  </html>
}
