'use client';
import {useLayoutEffect,useState} from 'react';

/** Progress reflects the three critical logo/type readiness tasks, never a timer. */
export default function BrandLoader(){
  const [visible,setVisible]=useState(false);
  const [leaving,setLeaving]=useState(false);
  const [percent,setPercent]=useState(0);
  useLayoutEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    let seen=false;try{seen=sessionStorage.getItem('bitelogic-intro-seen-v1')==='1'}catch{}
    if(seen||media.matches){setVisible(false);return}
    let alive=true;const timers:ReturnType<typeof setTimeout>[]=[];
    const wait=(ms:number)=>new Promise<void>(resolve=>timers.push(setTimeout(resolve,ms)));
    document.documentElement.classList.add('brand-is-loading');setVisible(true);
    try{sessionStorage.setItem('bitelogic-intro-seen-v1','1')}catch{}
    const start=performance.now();let finished=0;
    const logo=new Promise<void>(resolve=>{
      const img=new Image();img.onload=()=>resolve();img.onerror=()=>resolve();img.src='/brand/mascot.png';
      if(img.complete)resolve();
    });
    const jobs=[logo,document.fonts.load('400 16px "Bite Sans"'),document.fonts.load('800 16px "Bite Sans"')];
    const done=jobs.map(job=>Promise.resolve(job).catch(()=>{}).then(()=>{finished++;if(alive)setPercent(Math.round(finished/jobs.length*100))}));
    void (async()=>{
      await Promise.race([Promise.all(done),wait(1400)]);
      await wait(Math.max(0,600-(performance.now()-start)));
      if(!alive)return;
      document.documentElement.classList.remove('brand-is-loading');
      window.dispatchEvent(new Event('bitelogic:ready'));setLeaving(true);
      await wait(430);if(alive)setVisible(false);
    })();
    return()=>{alive=false;timers.forEach(clearTimeout);document.documentElement.classList.remove('brand-is-loading');window.dispatchEvent(new Event('bitelogic:ready'))};
  },[]);
  if(!visible)return null;
  return <div className={'brand-loader '+(leaving?'is-leaving':'')} aria-hidden="true"><div className="brand-loader-inner"><img src="/brand/mascot.png" alt="" width="132" height="150"/><span className="brand-loader-percent">{percent}<small>%</small></span><div className="brand-loader-track"><span style={{transform:`scaleX(${percent/100})`}}/></div></div></div>;
}
