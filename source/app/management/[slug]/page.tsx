export const dynamicParams = false;
import {notFound} from 'next/navigation';
import {getSolution,solutions} from '@/lib/solutions';
import SolutionPage from '@/components/bitelogic/SolutionPage';
export function generateStaticParams(){return solutions.filter(s=>s.group==='management').map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const s=getSolution((await params).slug);return s?{title:s.title,description:s.description}:{title:'Solution not found'}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const s=getSolution((await params).slug);if(!s||s.group!=='management')notFound();return <SolutionPage solution={s}/>}
