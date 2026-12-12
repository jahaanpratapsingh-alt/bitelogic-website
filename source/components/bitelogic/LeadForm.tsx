'use client';

import {useEffect, useRef, useState, type FormEvent} from 'react';
import {MessageCircle, Check, ShieldCheck} from 'lucide-react';
import {whatsappLink} from '@/lib/site';
import {
  buildEnquiryMessage, normaliseEnquiryPhone, saveEnquiry,
  ENQUIRY_CONSENT_NOTICE, ENQUIRY_CONSENT_VERSION,
  type EnquiryInterest, type EnquirySource, type EnquirySubmission,
} from '@/lib/enquiry';
import {serviceOptions, useServiceSelection} from './ServiceSelection';

const formStyles = ".contact-layout>*,.ad-layout>*,.form-row>*,.form-field,.lead-form{min-width:0}\n.lead-form{position:relative;container-type:inline-size}\n.lead-form .form-field,.lead-form .interest-field{margin-bottom:17px}\n.lead-form .form-field label,.lead-form .interest-field legend{margin-bottom:6px}\n.lead-form .form-field input,.lead-form .form-field textarea{font-size:1rem;padding:10px 12px;min-width:0;min-height:47px}\n.lead-form .form-field textarea{min-height:69px}\n.lead-form .form-field label>span,.lead-form .interest-options small,.lead-form .form-helper{color:var(--muted)}\n.lead-form .form-field input::placeholder,.lead-form .form-field textarea::placeholder{color:#7a6a60}\n.lead-form .form-helper{margin:9px 0 0;font-size:.8125rem}\n.lead-form .form-privacy{font-size:.875rem;color:#594236;padding-top:13px;margin:0 0 16px;line-height:1.48;gap:8px}\n.lead-form .form-privacy svg{color:#9d430d;margin-top:2px;flex-shrink:0}\n.lead-form .form-privacy a,.lead-form .form-error a{color:#833506;font-weight:600;text-decoration:underline;text-underline-offset:3px}\n.lead-form .form-submit{font-size:1rem;line-height:1.35;padding:14px 10px;white-space:normal}\n.lead-form .form-submit:disabled{cursor:progress;opacity:.72;transform:none}\n.lead-form .form-submit svg{flex-shrink:0}\n.lead-form .form-success,.lead-form .form-error{display:block;font-size:.9rem;padding:12px 14px;line-height:1.5;margin:15px 0 0}\n.lead-form .form-error{color:#762c12}\n.lead-form .form-error a,.lead-form .form-success a{display:inline-block;margin-top:5px}\n.lead-form .form-helper a{text-decoration:underline;text-underline-offset:3px}\n.lead-form .contact-extra{position:absolute;left:-10000px;top:auto;width:1px;height:1px;overflow:hidden}\n.lead-form .form-title{margin-bottom:18px}\n.lead-form .form-selected-services{margin-top:12px;margin-bottom:0;color:var(--ink)}\n.lead-form .interest-options label{position:relative;min-width:0}\n.lead-form .interest-options label>svg{position:absolute;top:7px;right:6px;margin:0}\n.lead-form .interest-options label>span{min-width:0}\n.lead-form .interest-options label>span>strong{overflow-wrap:anywhere}\n@container (max-width:450px){\n .lead-form .form-row{grid-template-columns:minmax(0,1fr);gap:0}\n .lead-form .interest-options{grid-template-columns:minmax(0,1fr)}\n .lead-form .interest-options label{min-height:46px;align-items:center;padding:10px}\n .lead-form .interest-options label>span{display:flex;flex-wrap:wrap;gap:2px 8px;justify-content:space-between;align-items:center;padding-right:19px;width:100%}\n .lead-form .interest-options small{margin:0}\n .lead-form .interest-options label>svg{top:50%;translate:0 -50%;right:9px}\n}\n@container (min-width:451px){\n .lead-form .interest-options label>span{padding:0}\n .lead-form .interest-options label>svg{top:auto;bottom:5px;right:5px;width:12px;height:12px}\n}\n@media(max-width:680px){\n .contact-layout,.ad-layout{grid-template-columns:minmax(0,1fr)}\n .lead-form,.ad-page-v2 .lead-form{padding:21px 17px}\n .lead-form .form-field,.lead-form .interest-field{margin-bottom:14px}\n .lead-form .form-privacy{font-size:.875rem;line-height:1.43}\n .lead-form .form-submit{font-size:.95rem}\n .lead-form .form-title p{font-size:.875rem}\n .contact-layout{padding-block:28px;gap:25px}\n .contact-copy{padding-top:0}\n .contact-copy .check-list,.contact-copy .contact-direct{margin-top:20px}\n .contact-layout:focus-within~.floating-contact,body:has(.lead-form:focus-within) .floating-contact{display:none}\n}\n@media(max-width:375px){.lead-form .form-submit svg{display:none}.ad-page-v2 .ad-top-note{display:none}}\n";

type SaveNotice = {saved: boolean; url: string} | null;
type Attempt = {key: string; id: string; saved: boolean};

export default function LeadForm({compact = false, source = 'website'}: {compact?: boolean; source?: string}) {
  const {selectedServices, select} = useServiceSelection();
  const [interest, setInterest] = useState<EnquiryInterest>('management');
  const [manualInterest, setManualInterest] = useState(false);
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [phone, setPhone] = useState('');
  const [requirements, setRequirements] = useState('');
  const [notice, setNotice] = useState<SaveNotice>(null);
  const [saving, setSaving] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const inFlight = useRef(false);
  // Personal form entries and retry state only live in this component's memory.
  const lastAttempt = useRef<Attempt | null>(null);
  const sourceName: EnquirySource = source === 'instagram' ? 'instagram' : 'website';
  const consentId = sourceName + '-consent';

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const preferred = query.get('interest');
    if (preferred && ['management', 'marketing', 'both'].includes(preferred)) {
      setInterest(preferred as EnquiryInterest);
    }
    const solution = (query.get('solution') || '').trim();
    if (solution) {
      const service = serviceOptions.find(item =>
        item.id === solution || item.title.toLowerCase() === solution.toLowerCase());
      if (service) select(service.id);
      else setRequirements(solution.slice(0, 300));
    }
    setHydrated(true);
  }, [select]);

  useEffect(() => {
    if (manualInterest || !selectedServices.length) return;
    const groups = new Set(selectedServices.map(service => service.group));
    const management = groups.has('management');
    const marketing = groups.has('marketing');
    setInterest(management === marketing ? 'both' : management ? 'management' : 'marketing');
  }, [selectedServices, manualInterest]);

  useEffect(() => {
    setNotice(null);
  }, [name, business, phone, interest, requirements, selectedServices]);

  function unlock() {
    inFlight.current = false;
    setSaving(false);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || !hydrated) return;
    const form = event.currentTarget;
    const nameField = form.elements.namedItem('name') as HTMLInputElement;
    const businessField = form.elements.namedItem('businessName') as HTMLInputElement;
    const phoneField = form.elements.namedItem('phone') as HTMLInputElement;
    const normalPhone = normaliseEnquiryPhone(phone);
    nameField.setCustomValidity(name.trim() ? '' : 'Please enter your name.');
    businessField.setCustomValidity(business.trim() ? '' : 'Please enter your business name.');
    phoneField.setCustomValidity(normalPhone ? '' :
      'Enter a 10-digit Indian number or an international number starting with + and its country code.');
    if (!form.reportValidity()) return;

    const selected = Array.from(new Set(selectedServices.map(service => service.id)));
    const details: Omit<EnquirySubmission, 'id'> = {
      name: name.trim(), business: business.trim(), phone: normalPhone, interest,
      requirements: requirements.trim(), services: selected, source: sourceName,
      consent: true, consentVersion: ENQUIRY_CONSENT_VERSION,
      website: String(new FormData(form).get('website') || ''),
    };
    const url = whatsappLink(buildEnquiryMessage({
      ...details, services: selectedServices.map(service => service.title),
    }));
    const key = JSON.stringify(details);
    if (lastAttempt.current?.key === key && lastAttempt.current.saved) {
      setNotice({saved: true, url});
      window.location.assign(url);
      return;
    }

    inFlight.current = true;
    setSaving(true);
    setNotice(null);
    try {
      if (!lastAttempt.current || lastAttempt.current.key !== key) {
        lastAttempt.current = {key, id: crypto.randomUUID(), saved: false};
      }
      await saveEnquiry({id: lastAttempt.current.id, ...details});
      lastAttempt.current.saved = true;
    } catch {
      unlock();
      setNotice({saved: false, url});
      return;
    }
    unlock();
    setNotice({saved: true, url});
    window.location.assign(url);
  }

  const buttonLabel = saving ? 'Saving your enquiry…' :
    notice ? (notice.saved ? 'Open WhatsApp again' : 'Retry save & open WhatsApp') :
    'Save & open WhatsApp';

  return <>
    <meta name="referrer" content="no-referrer"/>
    <style>{formStyles}</style>
    <form method="post" onSubmit={submit} aria-busy={saving}
      className={'lead-form ' + (compact ? 'lead-form-compact' : '')} data-stagger>
      <div className="form-title" data-reveal data-motion="rise">
        <span className="eyebrow">A LITTLE ABOUT YOUR BUSINESS</span>
        {compact ? <h1>Let’s get you sorted.</h1> : <h2>Let’s get you sorted.</h2>}
        <p>A few details. Then a real conversation.</p>
        {selectedServices.length > 0 && <p className="form-selected-services">
          <span>Interested in: </span>{selectedServices.map(service => service.title).join(', ')}
        </p>}
      </div>
      <div className="form-row" data-reveal data-motion="rise">
        <div className="form-field">
          <label htmlFor={sourceName + '-name'}>Your name</label>
          <input id={sourceName + '-name'} name="name" autoComplete="name"
            placeholder="e.g. Aarav" required maxLength={80} value={name} disabled={saving}
            onChange={event => {event.currentTarget.setCustomValidity(''); setName(event.target.value);}}/>
        </div>
        <div className="form-field">
          <label htmlFor={sourceName + '-business'}>Business name</label>
          <input id={sourceName + '-business'} name="businessName" autoComplete="organization"
            placeholder="Your restaurant or café" required maxLength={100} value={business} disabled={saving}
            onChange={event => {event.currentTarget.setCustomValidity(''); setBusiness(event.target.value);}}/>
        </div>
      </div>
      <div className="form-field" data-reveal>
        <label htmlFor={sourceName + '-phone'}>WhatsApp number</label>
        <input id={sourceName + '-phone'} name="phone" type="tel" inputMode="tel" autoComplete="tel"
          required maxLength={26} placeholder="e.g. +91 98765 43210" value={phone} disabled={saving}
          onChange={event => {event.currentTarget.setCustomValidity(''); setPhone(event.target.value);}}/>
      </div>
      <div className="contact-extra" aria-hidden="true">
        <label htmlFor={sourceName + '-website-url'}>Leave blank</label>
        <input id={sourceName + '-website-url'} type="text" name="website" tabIndex={-1}
          autoComplete="off" maxLength={200} disabled={saving}/>
      </div>
      <fieldset className="interest-field" data-reveal data-motion="rise" disabled={saving}>
        <legend>What would you like help with?</legend>
        <div className="interest-options">
          {[
            {value: 'management', label: 'Management', sub: 'Run things better'},
            {value: 'marketing', label: 'Marketing', sub: 'Bring people back'},
            {value: 'both', label: 'Both', sub: 'The whole picture'},
          ].map(option => <label className={interest === option.value ? 'chosen' : ''} key={option.value}>
            <input type="radio" name="interest" value={option.value} checked={interest === option.value}
              onChange={() => {setInterest(option.value as EnquiryInterest); setManualInterest(true);}}/>
            <span><strong>{option.label}</strong><small>{option.sub}</small></span>
            {interest === option.value && <Check size={15} aria-hidden="true"/>}
          </label>)}
        </div>
      </fieldset>
      <div className="form-field" data-reveal data-motion="rise">
        <label htmlFor={sourceName + '-requirements'}>What needs sorting? <span>Optional</span></label>
        <textarea id={sourceName + '-requirements'} name="requirements"
          placeholder="Orders, inventory, a loyalty programme… tell us what’s on your mind."
          rows={2} maxLength={500} value={requirements} disabled={saving}
          onChange={event => setRequirements(event.target.value)}/>
      </div>
      <div className="form-privacy" id={consentId}>
        <ShieldCheck size={16} aria-hidden="true"/>
        <span>{ENQUIRY_CONSENT_NOTICE} <a href="/privacy/" target="_blank" rel="noopener noreferrer">Privacy</a></span>
      </div>
      <button className="button button-orange form-submit" type="submit" aria-describedby={consentId}
        disabled={!hydrated || saving}><MessageCircle size={21} aria-hidden="true"/><span>{buttonLabel}</span></button>
      <p className="form-helper">Tap Send in WhatsApp to send the message.</p>
      <div role="status" aria-live="polite" aria-atomic="true">
        {notice && <div className={notice.saved ? 'form-success' : 'form-error'}>
          {notice.saved
            ? 'Your enquiry is saved. Tap Send in WhatsApp to send your message.'
            : 'We couldn’t confirm your save. Retry with the button above, or continue on WhatsApp without another save attempt.'}
          <br/><a href={notice.url} rel="noreferrer noopener">
            {notice.saved ? 'Open WhatsApp again' : 'Send on WhatsApp only'}
          </a>
        </div>}
      </div>
      {!hydrated && <p className="form-helper">
        If the form is unavailable, <a href="https://wa.me/919810614836" rel="noopener noreferrer">chat with us directly</a>.
      </p>}
    </form>
  </>;
}
