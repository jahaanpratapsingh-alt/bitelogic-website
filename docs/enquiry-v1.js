/* BiteLogic enquiry forms use the same service IDs as the rest of the site. */
(() => {
  'use strict';
  const endpoint = 'https://bitelogic-enquiries.pratapmerchandise.chatgpt.site/api/enquiries';
  const whatsapp = 'https://wa.me/919810614836';
  const offer = 'I found the website offer — please share the applicable discount for this setup.';
  const labels = {management:'Management', marketing:'Marketing', both:'Management + Marketing'};
  const storageKey = 'bitelogic-services-v1';
  const services = new Map([
    ['pos-billing', ['POS & billing', 'management']],
    ['qr-ordering', ['QR menu & ordering', 'management']],
    ['qr-self-ordering', ['QR self-ordering', 'management']],
    ['kitchen-workflow', ['Kitchen workflow', 'management']],
    ['inventory', ['Inventory tracking', 'management']],
    ['business-insights', ['Business insights', 'management']],
    ['staff-access', ['Staff access & controls', 'management']],
    ['restaurant-websites', ['Restaurant websites', 'marketing']],
    ['loyalty-rewards', ['Loyalty & rewards', 'marketing']],
    ['whatsapp-marketing', ['WhatsApp marketing', 'marketing']],
    ['branded-apps', ['Branded apps & experiences', 'marketing']],
    ['support', ['Setup, training & support', 'support']]
  ]);
  const titles = ids => ids.map(id => services.get(id)[0]).join(', ');
  const draftLink = lines => whatsapp + '?text=' + encodeURIComponent(lines.join('\n'));

  function setUpMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('#mobile-nav');
    if (!toggle || !nav) return;
    function show(open) {
      nav.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    toggle.addEventListener('click', () => show(nav.hidden));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !nav.hidden) {
        show(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', event => {
      if (!nav.hidden && !toggle.contains(event.target)) show(false);
    });
    window.addEventListener('resize', () => { if (!toggle.offsetWidth) show(false); });
    window.addEventListener('pageshow', () => show(false));
  }

  function readSelections() {
    try {
      const ids = JSON.parse(sessionStorage.getItem(storageKey) || '[]');
      if (Array.isArray(ids)) return [...new Set(ids.filter(id => services.has(id)))];
    } catch { /* Storage may be disabled. */ }
    return [];
  }

  function syncDirectLinks(ids) {
    const lines = ["Hi BiteLogic! I'd like to discuss a setup for my business."];
    if (ids.length) lines.push('', 'Selected services: ' + titles(ids));
    lines.push('', offer);
    for (const link of document.querySelectorAll('header a, footer a, .floating-contact, .contact-direct a')) {
      if (link.href && link.href.startsWith(whatsapp)) link.href = draftLink(lines);
    }
  }

  function normalisePhone(raw) {
    const value = raw.trim().replace(/[\s().-]/g, '');
    const local = value.match(/^(?:0|91|\+91)?([6-9]\d{9})$/);
    if (local) return '+91' + local[1];
    if (/^\+[1-9]\d{7,14}$/.test(value) && !value.startsWith('+91')) return value;
    return '';
  }

  function message(data) {
    const lines = [
      "Hi BiteLogic! I'd like to discuss a setup for my business.", '',
      'Name: ' + data.name,
      'Business: ' + data.business,
      'WhatsApp: ' + data.phone,
      'Interested in: ' + labels[data.interest]
    ];
    if (data.services.length) lines.push('Selected services: ' + titles(data.services));
    if (data.requirements) lines.push('What I need: ' + data.requirements);
    lines.push('', offer, 'Found you through: ' +
      (data.source === 'instagram' ? 'Instagram' : 'the BiteLogic website'));
    return draftLink(lines);
  }

  async function save(data) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        mode: 'cors',
        headers: {'Content-Type':'text/plain;charset=UTF-8'},
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        redirect: 'error',
        body: JSON.stringify(data),
        signal: controller.signal
      });
      if (!response.ok) throw new Error('Save failed');
      const result = await response.json();
      if (result.ok !== true || result.id !== data.id) throw new Error('Save unconfirmed');
    } finally {
      clearTimeout(timeout);
    }
  }

  function setUpForm(form) {
    const field = key => form.elements.namedItem(key);
    const submit = form.querySelector('.form-submit');
    const buttonText = submit.querySelector('span');
    const initialText = buttonText.textContent;
    const status = document.getElementById('enquiry-status');
    const selectionInfo = form.querySelector('.form-selected-services');
    const check = form.querySelector('.interest-options svg');
    const radios = form.querySelectorAll('input[name="interest"]');
    const params = new URLSearchParams(location.search);
    const preferred = params.get('interest');
    const solution = (params.get('solution') || '').trim();
    let ids = readSelections();
    let saving = false;
    let manualChoice = false;
    // Retries reuse a key only for the same form contents in this page's memory.
    let last = null;

    if (solution) {
      const match = [...services].find(([id, [name]]) =>
        id === solution || name.toLowerCase() === solution.toLowerCase());
      if (match && !ids.includes(match[0])) {
        ids.push(match[0]);
        try { sessionStorage.setItem(storageKey, JSON.stringify(ids)); } catch {}
      } else if (!match) {
        field('requirements').value = solution.slice(0, 300);
      }
    }
    if (Object.hasOwn(labels, preferred)) field('interest').value = preferred;

    function showChoice() {
      for (const radio of radios) {
        const label = radio.closest('label');
        label.classList.toggle('chosen', radio.checked);
        if (radio.checked && check && !label.contains(check)) label.append(check);
      }
    }
    function showSelection() {
      const groups = new Set(ids.map(id => services.get(id)[1]));
      if (!manualChoice && groups.size) {
        const management = groups.has('management');
        const marketing = groups.has('marketing');
        field('interest').value = management === marketing ? 'both' : management ? 'management' : 'marketing';
      }
      showChoice();
      selectionInfo.textContent = ids.length ? 'Interested in: ' + titles(ids) : '';
      selectionInfo.hidden = !ids.length;
      syncDirectLinks(ids);
    }
    showSelection();
    window.addEventListener('pageshow', event => {
      if (event.persisted) {
        const restored = readSelections();
        if (JSON.stringify(restored) !== JSON.stringify(ids)) {
          ids = restored;
          clearNotice();
        }
        showSelection();
      } else showChoice();
    });
    form.addEventListener('change', event => {
      if (event.target.name === 'interest') {
        manualChoice = true;
        showChoice();
      }
    });

    function clearNotice() {
      if (saving) return;
      status.replaceChildren();
      buttonText.textContent = initialText;
    }
    form.addEventListener('input', event => {
      if (event.target.setCustomValidity) event.target.setCustomValidity('');
      clearNotice();
    });

    function feedback(saved, url) {
      const notice = document.createElement('div');
      notice.className = saved ? 'form-success' : 'form-error';
      const link = document.createElement('a');
      link.href = url;
      link.rel = 'noreferrer noopener';
      if (saved) {
        notice.append('Your enquiry is saved. Tap Send in WhatsApp to send your message.');
        link.textContent = 'Open WhatsApp again';
        buttonText.textContent = 'Open WhatsApp again';
      } else {
        notice.append('We couldn’t confirm your save. Retry with the button above, or continue on WhatsApp without another save attempt.');
        link.textContent = 'Send on WhatsApp only';
        buttonText.textContent = 'Retry save & open WhatsApp';
      }
      notice.append(document.createElement('br'), link);
      status.replaceChildren(notice);
      if (!saved) notice.scrollIntoView({block:'nearest'});
    }
    function lock(active) {
      saving = active;
      form.setAttribute('aria-busy', String(active));
      for (const control of form.querySelectorAll('input, textarea, button')) control.disabled = active;
      if (active) buttonText.textContent = 'Saving your enquiry…';
    }

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (saving) return;
      const phone = normalisePhone(field('phone').value);
      const name = field('name').value.trim();
      const business = field('businessName').value.trim();
      field('name').setCustomValidity(name ? '' : 'Please enter your name.');
      field('businessName').setCustomValidity(business ? '' : 'Please enter your business name.');
      field('phone').setCustomValidity(phone ? '' : 'Enter a 10-digit Indian number or an international number starting with + and its country code.');
      if (!form.reportValidity()) return;
      const details = {
        name, business, phone, interest:field('interest').value,
        requirements:field('requirements').value.trim(),
        services:ids.slice(), source:form.dataset.source,
        consent:true, consentVersion:'2026-12-12-v1', website:field('website').value
      };
      const url = message(details);
      const fingerprint = JSON.stringify(details);
      if (last && last.key === fingerprint && last.saved) {
        feedback(true, url);
        location.assign(url);
        return;
      }
      clearNotice();
      lock(true);
      try {
        if (!last || last.key !== fingerprint) {
          last = {key:fingerprint, id:crypto.randomUUID(), saved:false};
        }
        await save({id:last.id, ...details});
        last.saved = true;
      } catch {
        lock(false);
        feedback(false, url);
        return;
      }
      lock(false);
      feedback(true, url);
      location.assign(url);
    });
    submit.disabled = false;
    document.getElementById('enquiry-direct').hidden = true;
  }

  setUpMenu();
  const form = document.querySelector('form.lead-form');
  if (form) setUpForm(form);
  else syncDirectLinks(readSelections());

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('bl-arrive');
          observer.unobserve(entry.target);
        }
      }
    }, {threshold:.05});
    document.querySelectorAll('main [data-reveal]').forEach(node => observer.observe(node));
  }
})();
