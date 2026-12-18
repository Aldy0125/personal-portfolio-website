import {basePath} from '@/lib/profile'
export default function NotFound(){
  return <main className="wrap block"><h1>Page not found<span>.</span></h1><p>This page may have moved.</p><a className="button primary" href={basePath+'/'}>Back to portfolio</a></main>
}
