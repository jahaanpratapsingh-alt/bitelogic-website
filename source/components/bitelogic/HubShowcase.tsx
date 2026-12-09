import {ChefHat,Gift} from 'lucide-react';
import {ProductDemo} from './ProductDemo';

export default function HubShowcase({group}:{group:'management'|'marketing'}) {
  const management = group === 'management';
  const Mark = management ? ChefHat : Gift;

  return <div className="hub-showcase" aria-label={management?'Interactive kitchen workflow example':'Interactive loyalty programme example'}>
    <div className="hub-showcase-topbar">
      <span className="hub-showcase-mark"><Mark size={22} strokeWidth={1.6} aria-hidden="true"/></span>
      <div><span>EXAMPLE WORKFLOW</span><strong>{management?'Keep service moving':'Make the next visit count'}</strong></div>
      <span className="hub-showcase-try">Try it below</span>
    </div>
    <div className="hub-showcase-photo">
      <img
        src={management?'/photos/chef-at-work.jpg':'/photos/barista-coffee.jpg'}
        width={management?1600:1000}
        height={management?1067:1500}
        alt={management?'A chef plating a dish in a working restaurant kitchen':'A barista pouring steamed milk into a fresh cup of coffee'}
        loading="eager"
      />
      <span>{management?'From order to kitchen.':'From first visit to regular.'}</span>
    </div>
    <div className="hub-showcase-stage">
      <ProductDemo kind={management?'kitchen-workflow':'loyalty-rewards'}/>
    </div>
  </div>;
}
