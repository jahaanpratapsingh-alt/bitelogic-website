import {BadgePercent} from 'lucide-react';
export default function WebsiteOffer({compact=false}:{compact?:boolean}){
  return <div className={'website-offer '+(compact?'website-offer-compact':'')} data-reveal data-motion="drop"><span className="offer-symbol"><BadgePercent size={24} strokeWidth={1.7}/></span><div><strong>A special discount. Just ask.</strong><p>Contact us through this website for a special discount on your setup. Your tailored quote will confirm the offer.</p></div>{!compact&&<a href="/contact" className="button button-dark">Get my website offer</a>}</div>;
}
