const arrow =
  '<svg aria-hidden="true" viewBox="0 0 16 16" fill="none"><path d="m3.5 6 4.5 4 4.5-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const phoneIcon =
  '<svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M5.3 2.5h2.5l1.1 3.2-1.6 1.4a12.2 12.2 0 0 0 5.6 5.6l1.4-1.6 3.2 1.1v2.5c0 1-.8 1.8-1.8 1.8A13.8 13.8 0 0 1 3.5 4.3c0-1 .8-1.8 1.8-1.8Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const mailIcon =
  '<svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><rect x="2.5" y="4" width="15" height="12" rx="1.5" stroke="currentColor" stroke-width="1.5"/><path d="m3.5 5 6.5 5 6.5-5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';

const serveLinks = [
  ["Substance Abuse Programs", "/substance-abuse-programs/"],
  ["Mental Health Programs", "/mental-health-programs/"],
  ["Eating Disorder Programs", "/eating-disorder-program-services/"],
  ["Behavioral Health Services", "/behavioral-health-services/"],
  ["Sublocade and Vivitrol Coordination", "/sublocade-vivitrol-coordination/"],
];
const serviceLinks = [
  ["Clinical Director Services", "/clinical-director-services/"],
  ["Medical Director Services", "/medical-director-services/"],
  ["Psychiatric Services", "/#home-contact"],
  ["Accreditation Services", "/accreditation-services/"],
];
const menuLinks = (items) =>
  items.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join("");

export function header() {
  return /* HTML */ `<a class="renew-skip" href="#content">Skip to content</a>
    <header class="renew-header" data-renew-header>
      <div class="renew-topbar">
        <div class="renew-topbar__inner">
          <a href="tel:+18052030527">${phoneIcon}<span>1 (805) 203-0527</span></a>
          <a href="mailto:support@renewmedical.com">${mailIcon}<span>support@renewmedical.com</span></a>
        </div>
      </div>
      <div class="renew-navrow">
        <a class="renew-logo" href="/" aria-label="Renew Medical Group home"
          ><img src="/images/renew-logo-white.png" alt="Renew Medical Group"
        /></a>
        <button
          class="renew-menu-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="renew-primary-nav"
        >
          <span class="renew-menu-toggle__icon" aria-hidden="true"><i></i><i></i><i></i></span
          ><span class="renew-menu-toggle__label">Toggle Navigation</span>
        </button>
        <nav class="renew-primary-nav" id="renew-primary-nav" aria-label="Primary navigation">
          <ul class="renew-nav-list">
            <li><a href="/about/">About Us</a></li>
            <li class="renew-has-menu">
              <button
                class="renew-nav-trigger"
                type="button"
                aria-expanded="false"
                aria-controls="renew-serve-menu"
              >
                Who We Serve ${arrow}
              </button>
              <ul class="renew-submenu" id="renew-serve-menu">
                ${menuLinks(serveLinks)}
              </ul>
            </li>
            <li class="renew-has-menu">
              <button
                class="renew-nav-trigger"
                type="button"
                aria-expanded="false"
                aria-controls="renew-services-menu"
              >
                Services ${arrow}
              </button>
              <ul class="renew-submenu" id="renew-services-menu">
                ${menuLinks(serviceLinks)}
              </ul>
            </li>
            <li><a href="/contact/">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>`;
}

export function footer() {
  return /* HTML */ `<footer class="renew-footer">
    <div class="renew-footer__main">
      <div class="renew-footer__brand">
        <a href="/" class="renew-footer__logo" aria-label="Renew Medical Group home"
          ><img src="/images/renew-logo-white.png" alt="Renew Medical Group"
        /></a>
        <p>
          At Renew Medical Group, we partner with treatment centers to deliver exceptional intake and
          care management services through our team of skilled providers.
        </p>
        <div class="renew-socials" aria-label="Social media">
          <a href="https://www.facebook.com/profile.php?id=61570850942463" aria-label="Facebook"
            ><svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z"
                fill="currentColor"
              /></svg></a
          ><a href="https://www.instagram.com/renewmedicalgroup/" aria-label="Instagram"
            ><svg viewBox="0 0 24 24" aria-hidden="true">
              <rect
                x="3.5"
                y="3.5"
                width="17"
                height="17"
                rx="5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              />
              <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2" />
              <circle cx="17.7" cy="6.7" r="1.1" fill="currentColor" /></svg
          ></a>
        </div>
      </div>
      <div class="renew-footer__col">
        <h2>Contact</h2>
        <a href="tel:+18052030527">1 (805) 203-0527</a
        ><a href="mailto:support@renewmedical.com">support@renewmedical.com</a
        ><span>Los Angeles, CA</span><span>Mon to Fri: 9am to 6pm</span>
      </div>
      <div class="renew-footer__col">
        <h2>Useful Links</h2>
        <a href="/about/">About Us</a><a href="/#home-services">Services</a
        ><a href="/contact/">Contact</a><a href="/blog/">Blog</a>
      </div>
      <div class="renew-footer__col">
        <h2>Locations</h2>
        <a href="/texas-medical-clinical-director-services/">Texas</a
        ><a href="/california-medical-clinical-director-services/">California</a
        ><a href="/florida-medical-clinical-director-services/">Florida</a
        ><a href="/illinois-medical-clinical-director-services/">Illinois</a>
      </div>
    </div>
    <div class="renew-footer__bottom">
      <p>
        2026 All Rights Reserved | Web Design &amp; SEO Services by
        <a href="https://groupfractal.com/">GroupFractal Inc.</a>
      </p>
      <nav aria-label="Legal links">
        <a href="/privacy-policy/">Privacy policy</a><a href="/terms-of-service/">Terms of Use</a
        ><a href="/editorial-policy/">Editorial policy</a
        ><a href="/hipaa-notice-of-privacy-practices/">HIPAA notice</a>
      </nav>
    </div>
    <a class="renew-backtop" href="#top" aria-label="Go to top"
      ><svg viewBox="0 0 20 20" aria-hidden="true">
        <path
          d="m4 12 6-6 6 6"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        /></svg
    ></a>
  </footer>`;
}
