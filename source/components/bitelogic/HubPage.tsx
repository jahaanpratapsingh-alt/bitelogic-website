import {solutions} from '@/lib/solutions';
import {PageShell,ClosingCTA} from './SiteChrome';
import {Icon} from './Icon';
import {Headphones} from 'lucide-react';
import HubShowcase from './HubShowcase';
import SupportBand from './SupportBand';
import SelectServiceButton from './SelectServiceButton';
import '@/app/hubs.css';

export default function HubPage({group}:{group:'management'|'marketing'}) {
  const management = group === 'management';
  const photo = management
    ? {src:'/photos/chef-at-work.jpg',width:1600,height:1067,alt:'A chef carefully plating food in a working restaurant kitchen'}
    : {src:'/photos/barista-coffee.jpg',width:1000,height:1500,alt:'A barista pouring steamed milk into a freshly prepared coffee'};

  return <PageShell><main id="main" className={`hub-page hub-page-${group}`}>
    <section className="container hub-hero">
      <div className="hub-hero-copy" data-reveal data-motion="rise">
        <span className="eyebrow">BITELOGIC {group.toUpperCase()}</span>
        <h1>{management
          ? <>Orders to bills.<br/><span className="orange-text">All in order.</span></>
          : <>Bring people in.<br/><span className="orange-text">Bring them back.</span></>}</h1>
        <p>{management
          ? 'Manage orders, kitchen work, stock and billing in a setup built around your outlet.'
          : 'Help customers find you, stay in touch and return with websites, loyalty and WhatsApp marketing.'}</p>
        <div className="hub-hero-actions">
          <a className="button button-orange" href={'/contact?interest='+group}>
            {management?'Discuss my operations':'Discuss my growth'}
          </a>
          <a className="text-link" href="#hub-offerings">Explore the tools</a>
        </div>
        <a className="hub-hero-support" href="/support"><Headphones size={18}/><span>Setup, training and ongoing support</span></a>
      </div>
      <div className="hub-demo" data-reveal data-motion="grow">
        <HubShowcase group={group}/>
      </div>
    </section>

    <section className="section hub-solutions" id="hub-offerings">
      <div className="container">
        <div className="section-heading" data-reveal data-motion="rise">
          <div>
            <span className="eyebrow">FIND YOUR STARTING POINT</span>
            <h2>{management?'Tools for your everyday operations.':'More ways to reach your customers.'}</h2>
          </div>
          <p>{management
            ? 'Choose the parts you need. We’ll help you set them up and support the people using them.'
            : 'Choose the channels that fit your business. We’ll help you build a connected customer experience.'}</p>
        </div>
        <div className="offering-grid" data-stagger>
          {solutions.filter(s=>s.group===group).map(s=>
            <article className="offering-card" key={s.slug} data-reveal data-motion="card">
              <a className="offering-card-link" href={`/${group}/${s.slug}`}>
                <span className="offering-icon"><Icon name={s.icon} size={27}/></span>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <span className="offering-more">Explore this solution</span>
              </a>
              <SelectServiceButton id={s.slug} title={s.title}/>
            </article>
          )}
          {management&&<article className="offering-card hub-support-card" data-reveal data-motion="card">
            <a className="offering-card-link" href="/support">
              <span className="offering-icon"><Headphones size={27} strokeWidth={1.65}/></span>
              <h3>Setup, training & support</h3>
              <p>Help choosing your setup, training your team and working through everyday questions.</p>
              <span className="offering-more">Explore this solution</span>
            </a>
            <SelectServiceButton id="support" title="Setup, training & support"/>
          </article>}
        </div>
      </div>
    </section>

    <section className="section hub-life-section">
      <div className="container">
        <figure className="hub-life-photo" data-reveal data-motion="grow">
          <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy"/>
          <figcaption>
            <span className="eyebrow">{management?'BUILT AROUND THE WAY YOU WORK':'BEYOND THE FIRST ORDER'}</span>
            <h2>{management?'Less chasing. More control.':'Great first visits. More next visits.'}</h2>
            <p>{management
              ? 'Bring your orders, kitchen, stock and billing into a clearer flow.'
              : 'Build your presence, stay in touch and give customers a reason to return.'}</p>
          </figcaption>
        </figure>
      </div>
    </section>

    <section className="section other-half">
      <div className="container other-half-inner" data-reveal data-motion="rise">
        <span className="eyebrow">THE OTHER SIDE OF A STRONG BUSINESS</span>
        <h2>{management?'A smoother service deserves a next visit.':'Great marketing needs a great experience.'}</h2>
        <a className="button button-outline" href={management?'/marketing':'/management'}>
          {management?'Explore marketing':'Explore management'}
        </a>
      </div>
    </section>
    <SupportBand compact/>
    <ClosingCTA interest={group}/>
  </main></PageShell>;
}
