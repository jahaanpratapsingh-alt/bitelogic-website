import {solutions,type Solution} from '@/lib/solutions';
import {PageShell,ClosingCTA,Faq} from './SiteChrome';
import {ProductDemo} from './ProductDemo';
import {Icon} from './Icon';
import {Headphones,Check} from 'lucide-react';
import SelectServiceButton from './SelectServiceButton';

export default function SolutionPage({solution:s}:{solution:Solution}) {
  const related = solutions.filter(x=>s.related.includes(x.slug)).slice(0,3);
  const management = s.group === 'management';
  const photo = management
    ? {src:'/photos/chef-at-work.jpg',width:1800,height:1193,alt:'A chef preparing a plated dish while the restaurant kitchen works around him'}
    : {src:'/photos/barista-coffee.jpg',width:1200,height:1800,alt:'Steamed milk being poured into a cup of coffee at a café counter'};

  return <PageShell><main id="main">
    <section className="container product-hero">
      <div className="product-copy" data-reveal data-motion="rise">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <a href={'/'+s.group}>{management?'Management':'Marketing'}</a><span>/</span><span>{s.title}</span>
        </nav>
        <span className="eyebrow">{s.eyebrow}</span>
        <h1>{s.headline}</h1>
        <p>{s.description}</p>
        <div className="button-row">
          <a className="button button-orange" href={`/contact?interest=${s.group}&solution=${encodeURIComponent(s.title)}`}>Discuss my setup</a>
          <a className="text-link" href="#how-it-works">See how it works</a>
        </div>
        <div className="solution-enquiry-choice">
          <SelectServiceButton id={s.slug} title={s.title}/>
          <span>Include in my enquiry</span>
        </div>
        <div className="hero-reassurance"><Headphones size={18}/><span>Setup and support, part of the conversation.</span></div>
      </div>
      <div className={'product-visual visual-'+s.slug} data-reveal data-motion="grow">
        <ProductDemo kind={s.slug}/>
      </div>
    </section>

    <section className="section product-outcomes">
      <div className="container outcome-grid" data-stagger>
        {s.outcomes.map(o=>
          <article data-reveal data-motion="drop" key={o.title}>
            <span className="outcome-check"><Check size={23}/></span>
            <h3>{o.title}</h3><p>{o.body}</p>
          </article>
        )}
      </div>
    </section>

    <section className="section workflow-section" id="how-it-works">
      <div className="container">
        <div className="section-heading" data-reveal data-motion="rise">
          <div><span className="eyebrow">A CLEAR WAY FORWARD</span><h2>How it comes together.</h2></div>
          <p>A practical workflow, configured around your business and the people using it.</p>
        </div>
        <div className="workflow-steps" data-stagger>
          {s.steps.map((step,i)=>
            <article key={step.title} data-reveal data-motion="drop">
              <span className="workflow-icon"><Icon name={i===0?s.icon:i===1?'Settings2':'Check'} size={25}/></span>
              <h3>{step.title}</h3><p>{step.body}</p>
            </article>
          )}
        </div>
      </div>
    </section>

    <section className="section solution-life-section">
      <div className="container">
        <figure className="solution-life-photo" data-reveal data-motion="grow">
          <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy"/>
          <figcaption>
            <span className="eyebrow">{management?'BUILT AROUND YOUR OUTLET':'BEYOND THE FIRST ORDER'}</span>
            <h2>{management?'Food is your thing. The flow is ours.':'One good visit. A reason to return.'}</h2>
            <p>{management
              ? 'Give the counter, kitchen and owner a clearer view of the same service.'
              : 'The experience doesn’t end at the bill. Connect your restaurant’s online presence, loyalty programme and customer communication.'}</p>
          </figcaption>
        </figure>
      </div>
    </section>

    <section className="product-support">
      <div className="container" data-reveal data-motion="rise">
        <Headphones size={42} strokeWidth={1.4}/>
        <div><span className="eyebrow">WITH YOU BEYOND SETUP</span><h2>Someone to help it all click.</h2><p>We’ll work through the setup, introduce it to your team and give you a clear way to ask for help.</p></div>
        <a className="button button-outline" href="/support">Explore support</a>
      </div>
    </section>
    <Faq items={s.faqs}/>

    {related.length>0&&<section className="section related-section">
      <div className="container">
        <span className="eyebrow">WORKS BETTER TOGETHER</span><h2>Explore the next part.</h2>
        <div className="offering-grid related-grid" data-stagger>
          {related.map(r=>
            <article key={r.slug} className="offering-card" data-reveal data-motion="drop">
              <a className="offering-card-link" href={`/${r.group}/${r.slug}`}>
                <Icon name={r.icon} size={26}/>
                <h3>{r.title}</h3><p>{r.short}</p>
                <span className="offering-more">Explore this solution</span>
              </a>
              <SelectServiceButton id={r.slug} title={r.title}/>
            </article>
          )}
        </div>
      </div>
    </section>}
    <ClosingCTA title="Would this work for your outlet?" description="Tell us what you’re working with and what you’d like to improve. We’ll take it from there." interest={s.group}/>
  </main></PageShell>;
}
