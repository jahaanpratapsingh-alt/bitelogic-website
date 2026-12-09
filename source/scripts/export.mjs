import {spawnSync} from 'node:child_process';
import {cpSync,rmSync,mkdirSync,readdirSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,dirname,join} from 'node:path';
const source = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const root = resolve(source, '..');
const next = join(source, 'node_modules/next/dist/bin/next');
function build(ads) {
  const result=spawnSync(process.execPath,[next,'build','--webpack'],{cwd:source,stdio:'inherit',env:{...process.env,NEXT_TELEMETRY_DISABLED:'1',BITELOGIC_ADS:ads?'1':'0'}});
  if(result.status!==0)process.exit(result.status||1);
}
function copyMain(){
  const target=join(root,'website');rmSync(target,{recursive:true,force:true});
  cpSync(join(source,'out'),target,{recursive:true});
  writeFileSync(join(target,'.nojekyll'),'');
}
function copyAds(){
  const target=join(root,'ads');rmSync(target,{recursive:true,force:true});mkdirSync(target,{recursive:true});
  for(const item of readdirSync(join(source,'out'),{withFileTypes:true})) {
    if(item.isDirectory()&&!['_next','brand','fonts','photos','privacy','start'].includes(item.name))continue;
    if(!item.isDirectory()&&['sitemap.xml','robots.txt','404.html'].includes(item.name))continue;
    cpSync(join(source,'out',item.name),join(target,item.name),{recursive:true});
  }
  cpSync(join(target,'index.html'),join(target,'404.html'));
  writeFileSync(join(target,'robots.txt'),'User-agent: *\nDisallow: /\n');
  writeFileSync(join(target,'_headers'),'/*\n  X-Robots-Tag: noindex, nofollow\n');
  writeFileSync(join(target,'.nojekyll'),'');
}
if(process.argv.includes('--copy-ads-only')){copyAds();}else{build(false);copyMain();build(true);copyAds();}
console.log('Static files ready: ../website and ../ads');
