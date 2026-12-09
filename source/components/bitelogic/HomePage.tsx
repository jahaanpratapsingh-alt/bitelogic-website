import {Headphones,LayoutGrid,Gift} from 'lucide-react';
import {PageShell,ClosingCTA,Faq} from './SiteChrome';
import {HeroStage,LoyaltyDemo} from './ProductDemo';
import {Icon} from './Icon';
import {solutions} from '@/lib/solutions';
import BusinessSelector from './BusinessSelector';
import SupportBand from './SupportBand';
import SelectServiceButton from './SelectServiceButton';
import HospitalityScene from './HospitalityScene';
import WebsiteOffer from './WebsiteOffer';

function ServiceRows({group}:{group:'management'|'marketing'}){return <div className="solution-link-list">{solutions.filter(s=>s.group===group).map(s=><div className="solution-row" key={s.slug}><a href={'/'+group+'/'+s.slug}><Icon name={s.icon} size={19}/><span>{s.title}</span></a><SelectServiceButton id={s.slug} title={s.title}/></div>)}</div>}

export default function HomePage(){return <PageShell><main id="main">
  <section className="hero container">
    <div className="hero-copy">
      <span className="eyebrow hero-eyebrow" data-reveal data-motion="slide"><span className="eyebrow-line"/>GOOD FOOD. BETTER BUSINESS.</span>
      <h1><span className="line-mask hero-title-line"><span data-reveal data-motion="text" data-delay="80">Your restaurant.</span></span><span className="orange-text hero-sorted" data-reveal data-motion="grow" data-delay="160">Sorted<span className="period">.</span><svg viewBox="0 0 440 24" aria-hidden="true"><path d="M6 18C115 3 294 3 430 12"/></svg></span></h1>
      <p data-reveal data-motion="rise" data-delay="190">Manage orders. Bring customers back.<br/>We’ll help you get started and support your team.</p>
      <p className="hero-subcopy" data-reveal data-motion="rise" data-delay="240">Simple tools for ordering, billing, stock and customer rewards—built for restaurants, cafés and food counters.</p>
      <div className="button-row" data-reveal data-motion="rise" data-delay="290"><a className="button button-orange" href="/contact">Find my setup</a><a className="button button-outline" href="#solutions">Explore BiteLogic</a></div>
      <div className="hero-reassurance" data-reveal data-motion="rise" data-delay="320"><Headphones size={18}/><span>Setup, training and ongoing support.</span></div>
    </div><HeroStage/>
  </section>
  <div className="audience-strip"><div className="container"><span>MADE FOR YOUR KIND OF BUSY</span><div data-stagger>{['Restaurants','Cafés','Fast-food counters','Takeaways'].map(name=><span key={name} data-reveal data-motion="drop">{name}</span>)}</div></div></div>
  <HospitalityScene/>
  <section className="section solutions-section" id="solutions"><div className="container">
    <div className="section-heading"><div><span className="eyebrow" data-reveal data-motion="slide">ONE PARTNER. TWO SIDES OF YOUR BUSINESS.</span><h2><span className="line-mask"><span data-reveal data-motion="text">Run it better.</span></span><span className="line-mask"><span data-reveal data-motion="text" data-delay="100">Grow it smarter.</span></span></h2></div><p data-reveal data-motion="rise">Everything has its place. Explore what helps your team work better, and what brings customers back.</p></div>
    <div className="solution-paths">
      <article className="solution-path management-path" data-reveal data-motion="card"><div className="path-heading"><span className="eyebrow">MANAGEMENT</span><LayoutGrid size={25}/></div><h3>Less chasing.<br/>More control.</h3><p>Bring your orders, kitchen, stock and billing into a clearer flow.</p><ServiceRows group="management"/><a className="button button-dark" href="/management">Explore management</a></article>
      <article className="solution-path marketing-path" data-reveal data-motion="card" data-delay="80"><div className="path-heading"><span className="eyebrow">MARKETING</span><Gift size={25}/></div><h3>Great first visits.<br/>More next visits.</h3><p>Build your presence, stay in touch and give customers a reason to return.</p><ServiceRows group="marketing"/><div className="marketing-note"><span>Find you.</span><span>Try you.</span><span>Come back.</span></div><a className="button button-dark" href="/marketing">Explore marketing</a></article>
    </div>
    <div className="support-inline" data-reveal data-motion="slide"><a href="/support"><Headphones size={26}/><div><strong>And the part that holds it all together: support.</strong><span>Setup, team training and someone to ask when you need a hand.</span></div><span className="support-inline-link">Explore support</span></a><SelectServiceButton id="support" title="Setup, training & ongoing support"/></div>
    <WebsiteOffer/>
  </div></section>
  <BusinessSelector/>
  <section className="section story-section"><div className="container story-layout"><div data-reveal data-motion="slide"><span className="eyebrow">BEYOND THE FIRST ORDER</span><h2>One good visit.<br/><span className="orange-text">A reason to return.</span></h2><p>The experience doesn’t end at the bill. Connect your restaurant’s online presence, loyalty programme and customer communication.</p><a className="button button-outline" href="/marketing/loyalty-rewards">Explore loyalty & rewards</a></div><div className="story-demo" data-reveal data-motion="grow"><LoyaltyDemo/></div></div></section>
  <SupportBand/>
  <Faq items={[{question:'What can BiteLogic help my business with?',answer:'Management covers POS and billing, QR ordering, kitchen workflow, inventory, business insights and staff access. Marketing covers websites, loyalty, WhatsApp communication and branded digital experiences. Setup and support bring it together.'},{question:'Do I have to buy everything together?',answer:'Start with what your business needs. Tell us what you want to improve and we’ll discuss the scope, configuration and support that fit your outlet.'},{question:'Will this work for a small café or a busy food counter?',answer:'Both are part of the businesses we build for. The right setup depends on how people order, how the kitchen receives the work and how your team handles service.'},{question:'How do I get a price or a demo?',answer:'Send us a short enquiry on WhatsApp. We’ll discuss your requirements, show the relevant workflow and put together a proposal with a clear scope.'}]}/>
  <ClosingCTA/>
</main></PageShell>}
