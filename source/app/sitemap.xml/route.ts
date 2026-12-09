import {solutions} from '@/lib/solutions';
export const dynamic='force-static';
export function GET(){const origin='https://bitelogic.in';const paths=['','/management','/marketing','/support','/about','/contact','/privacy',...solutions.map(s=>`/${s.group}/${s.slug}`)];return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(p=>`<url><loc>${origin}${p}</loc></url>`).join('')}</urlset>`,{headers:{'Content-Type':'application/xml'}})}
