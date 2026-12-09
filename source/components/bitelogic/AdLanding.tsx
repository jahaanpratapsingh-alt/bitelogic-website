import LeadForm from './LeadForm';
import {site} from '@/lib/site';
import {Headphones,MessageCircle,BadgePercent,Check} from 'lucide-react';
export default function AdLanding(){return <main id="main" className="ad-page ad-page-v2">
  <div className="ad-top"><div className="ad-brand" data-reveal data-motion="drop"><img src="/brand/mascot.png" width="64" height="73" alt="BiteLogic official chef mascot"/><span>BiteLogic<span className="brand-period">.</span></span></div><span className="ad-top-note" data-reveal data-motion="slide">Your restaurant. Sorted.</span></div>
  <div className="ad-layout">
    <div className="ad-creative">
      <div className="ad-copy"><span className="eyebrow" data-reveal data-motion="slide">GOOD FOOD. BETTER BUSINESS.</span><h2><span className="line-mask"><span data-reveal data-motion="text">Your next rush.</span></span><span className="line-mask"><span className="orange-text" data-reveal data-motion="text" data-delay="90">Sorted.</span></span></h2><p data-reveal data-motion="rise" data-delay="150">A smoother service. More repeat visits.<br/> Let’s find the right setup for your business.</p></div>
      <div className="ad-scene" aria-hidden="true"><div className="ad-scene-photo" data-reveal data-motion="photo" data-delay="170"><img src="/photos/restaurant-service.jpg" width="1800" height="1200" alt="" decoding="async"/></div><div className="ad-scene-ticket" data-reveal data-motion="drop" data-delay="280"><span>A BETTER FLOW</span><strong>Less chasing.<br/>More serving.</strong><div><Check size={15}/> That’s the idea.</div></div><img className="ad-scene-mascot" src="/brand/mascot.png" width="125" height="142" alt="" data-reveal data-motion="grow" data-delay="400"/><span className="ad-scene-label" data-reveal data-motion="drop" data-delay="440">Let’s sort it.</span></div>
      <div className="ad-assurance" data-stagger><span data-reveal data-motion="rise"><MessageCircle size={17}/>Direct to WhatsApp</span><span data-reveal data-motion="rise"><Headphones size={17}/>Real people to help</span></div>
    </div>
    <div className="ad-form-column"><div className="ad-offer" data-reveal data-motion="drop"><BadgePercent size={24}/><div><strong>A special discount for website enquiries.</strong><span>Your tailored quote will confirm the offer.</span></div></div><div className="ad-form-wrap"><LeadForm compact source="instagram"/></div></div>
  </div>
  <footer className="ad-footer"><a href={`tel:${site.phoneRaw}`}>{site.phone}</a><span>© {new Date().getFullYear()} BiteLogic</span><a href="/privacy">Privacy</a></footer>
</main>}
