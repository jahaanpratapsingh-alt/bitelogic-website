export const dynamic='force-static';
export function GET(){return new Response('User-agent: *\nAllow: /\nDisallow: /start\nSitemap: https://bitelogic.in/sitemap.xml\n',{headers:{'Content-Type':'text/plain'}})}
