/* cms-loader.js — reads site-content.json and populates every data-cms field */
(async function () {
  try {
    const res = await fetch('/site-content.json');
    if (!res.ok) return;
    const c = await res.json();

    const set = (sel, val) => {
      const el = document.querySelector(sel);
      if (el && val !== undefined) el.textContent = val;
    };

    /* ── HERO ── */
    set('[data-cms="hero_headline"]',    c.hero?.headline);
    set('[data-cms="hero_body"]',        c.hero?.body);
    set('[data-cms="hero_btn_primary"]', c.hero?.btn_primary);
    set('[data-cms="hero_btn_secondary"]',c.hero?.btn_secondary);

    /* ── TRUST BAR ── */
    document.querySelectorAll('[data-cms-trust-value]').forEach((el, i) => {
      if (c.trust?.[i]) el.textContent = c.trust[i].value;
    });
    document.querySelectorAll('[data-cms-trust-label]').forEach((el, i) => {
      if (c.trust?.[i]) el.textContent = c.trust[i].label;
    });

    /* ── SERVICES ── */
    ['interior', 'signature', 'shield'].forEach(key => {
      set(`[data-cms="service_${key}_name"]`,      c.services?.[key]?.name);
      set(`[data-cms="service_${key}_desc"]`,      c.services?.[key]?.desc_short);
      set(`[data-cms="service_${key}_desc_full"]`, c.services?.[key]?.desc_full);
      set(`[data-cms="service_${key}_price"]`,     c.services?.[key]?.price);
    });

    /* ── ADD-ONS ── */
    document.querySelectorAll('[data-cms-addon-name]').forEach((el, i) => {
      if (c.addons?.[i]) el.textContent = c.addons[i].name;
    });
    document.querySelectorAll('[data-cms-addon-price]').forEach((el, i) => {
      if (c.addons?.[i]) el.textContent = c.addons[i].price;
    });

    /* ── TESTIMONIALS ── */
    document.querySelectorAll('[data-cms-testimonial-quote]').forEach((el, i) => {
      if (c.testimonials?.[i]) el.textContent = c.testimonials[i].quote;
    });
    document.querySelectorAll('[data-cms-testimonial-author]').forEach((el, i) => {
      if (c.testimonials?.[i]) el.textContent = `${c.testimonials[i].author} — ${c.testimonials[i].city}`;
    });

    /* ── CTA ── */
    set('[data-cms="cta_headline"]', c.cta?.headline);
    set('[data-cms="cta_body"]',     c.cta?.body);
    set('[data-cms="cta_button"]',   c.cta?.button);

    /* ── CONTACT ── */
    set('[data-cms="contact_phone"]',         c.contact?.phone);
    set('[data-cms="contact_email"]',         c.contact?.email);
    set('[data-cms="contact_hours_weekday"]', c.contact?.hours_weekday);
    set('[data-cms="contact_hours_weekend"]', c.contact?.hours_weekend);

    /* ── EMAIL LINKS ── */
    const emailLink = document.querySelector('[data-cms-href="contact_email"]');
    if (emailLink && c.contact?.email) emailLink.href = `mailto:${c.contact.email}`;
    const phoneLink = document.querySelector('[data-cms-href="contact_phone"]');
    if (phoneLink && c.contact?.phone) phoneLink.href = `tel:${c.contact.phone}`;

  } catch (e) {
    /* Silently fail — hardcoded HTML content shows as fallback */
  }
})();
