'use client';
import {useEffect} from 'react';

const frames:Record<string,Keyframe[]>={
  rise:[{translate:'0 28px',scale:'.99'},{translate:'0 0',scale:'1'}],
  grow:[{translate:'0 32px',scale:'.94'},{translate:'0 0',scale:'1'}],
  drop:[{translate:'0 -30px',scale:'.985',rotate:'.6deg'},{translate:'0 0',scale:'1',rotate:'0deg'}],
  slide:[{translate:'-34px 0'},{translate:'0 0'}],
  text:[{translate:'0 105%'},{translate:'0 0'}],
  photo:[{translate:'0 34px',scale:'.95',rotate:'.7deg'},{translate:'0 0',scale:'1',rotate:'0deg'}],
  card:[{translate:'0 20px'},{translate:'0 0'}],
};

/** One-shot transform entrances. Server-rendered content is visible without JS. */
export default function Motion(){
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const seen=new WeakSet<Element>();
    const pending=new Set<HTMLElement>();
    const active=new Set<Animation>();
    let ready=!document.documentElement.classList.contains('brand-is-loading');
    const reveal=(el:HTMLElement)=>{
      if(!ready||media.matches)return;
      pending.delete(el);el.classList.remove('reveal-pending');el.classList.add('is-visible');
      const variant=el.dataset.motion||'rise';
      const group=el.closest('[data-stagger]');
      const siblings=group?Array.from(group.querySelectorAll('[data-reveal]')):[];
      const delay=Number(el.dataset.delay||Math.min(Math.max(0,siblings.indexOf(el))*48,160));
      const animation=el.animate(frames[variant]||frames.rise,{duration:variant==='text'?720:820,delay,easing:'cubic-bezier(.22,.68,.2,1)',fill:'backwards'});
      active.add(animation);
      animation.finished.then(()=>active.delete(animation)).catch(()=>active.delete(animation));
    };
    const io=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting&&ready){reveal(entry.target as HTMLElement);io.unobserve(entry.target)}});
    },{threshold:.08,rootMargin:'0px 0px -20px 0px'});
    const observe=()=>{
      if(media.matches)return;
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el=>{
        if(seen.has(el))return;
        seen.add(el);pending.add(el);el.classList.add('reveal-pending');io.observe(el);
      });
    };
    const begin=()=>{
      ready=true;
      pending.forEach(el=>{
        const rect=el.getBoundingClientRect();
        if(rect.top<window.innerHeight-20&&rect.bottom>0){reveal(el);io.unobserve(el)}
      });
    };
    const reduce=()=>{
      if(!media.matches){observe();return}
      active.forEach(animation=>animation.cancel());active.clear();
      pending.forEach(el=>el.classList.remove('reveal-pending'));pending.clear();io.disconnect();
    };
    observe();
    const mutation=new MutationObserver(observe);mutation.observe(document.body,{childList:true,subtree:true});
    window.addEventListener('bitelogic:ready',begin);
    const settleOnFocus=(event:FocusEvent)=>{
      const target=event.target as HTMLElement;
      if(!target.matches(':focus-visible')&&!target.matches('input,textarea'))return;
      let el=target.closest<HTMLElement>('[data-reveal]');
      while(el){el.getAnimations().forEach(animation=>animation.cancel());el.classList.remove('reveal-pending');pending.delete(el);io.unobserve(el);el=el.parentElement?.closest<HTMLElement>('[data-reveal]')||null}
    };
    document.addEventListener('focusin',settleOnFocus);
    media.addEventListener('change',reduce);
    return()=>{
      io.disconnect();mutation.disconnect();active.forEach(animation=>animation.cancel());
      pending.forEach(el=>el.classList.remove('reveal-pending'));
      window.removeEventListener('bitelogic:ready',begin);media.removeEventListener('change',reduce);
      document.removeEventListener('focusin',settleOnFocus);
    };
  },[]);
  return null;
}
