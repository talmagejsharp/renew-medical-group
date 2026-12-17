const img = (name, alt, cls = "") =>
  `<img class="${cls}" src="/images/${name}" alt="${alt}" loading="lazy">`;

export function team() {
  const people = [
    ["charles2.png", "Charles Carpenter", "CHARLES CARPENTER, MD, MPH", "CHIEF MEDICAL OFFICER"],
    ["oren2.png", "Oren Raphael", "OREN RAPHAEL, MD", "MEDICAL DIRECTOR"],
    ["erika3.png", "Erika Kamish", "ERIKA KAMISH, PA", "CLINICAL DIRECTOR"],
    ["FRED-BASS.png", "Fred Bass", "FRED BASS", "CEO"],
    ["Alisha-Bass3.png", "Alisha Bass", "ALISHA BASS, CADC II", "DIRECTOR OF OPERATIONS"],
    ["glynis.png", "Glynis Franz", "GLYNIS FRANZ", "DIRECTOR OF STRATEGIC PARTNERSHIPS"],
  ];
  return /* HTML */ `<section class="home-team">
    <div class="home-wrap">
      <h2>OUR TEAM</h2>
      <div class="home-team-grid">
        ${people.map(([photo, alt, name, title], i) => `<article class="home-person"><div class="home-person-photo">${img(photo, `${alt}'s headshot`)}${i === 4 ? `<a class="home-badge" href="https://ccappbadges.org/badge-certifications/?Cert_Number=A068940826" target="_blank" rel="noopener noreferrer" aria-label="Verify Alisha Bass credentials">${img("unnamed-8-1.png", "Certified Alcohol and Drug Counselor credential badge")}</a>` : ""}</div>${i === 4 ? '<a class="home-verify" href="https://ccappbadges.org/badge-certifications/?Cert_Number=Ci36360822" target="_blank" rel="noopener noreferrer">VERIFY CREDENTIALS</a>' : ""}<p>– ${name}<br>${title}</p></article>`).join("")}
      </div>
    </div>
  </section>`;
}

export function home() {
  return /* HTML */ `<div class="home-page">
    <section class="home-hero">
      <div class="home-hero-main">
        <div class="home-hero-copy">
          <h1>Leadership in<br /><span>Behavioral Health</span></h1>
          <p>The National Leader in Medical and Operational Expertise in the Behavioral Health Field.</p>
          <div class="home-actions">
            <a class="home-primary" href="/contact/">Contact Us <span>↗</span></a
            ><a class="home-secondary" href="tel:+18052030527">(805) 203-0527 <span>↗</span></a>
          </div>
        </div>
      </div>
      <div class="home-hero-bottom">
        <div class="home-hero-intro">
          <small>ONE INTEGRATED PARTNER</small><strong>Expertise behind<br />every step of care.</strong>
        </div>
        <a href="/contact/"
          ><strong>Medical Leadership</strong
          ><small>Experienced direction for your treatment program.</small></a
        ><a href="/contact/"
          ><strong>Clinical Oversight</strong
          ><small>Support for consistent, patient-centered care.</small></a
        ><a href="/contact/"
          ><strong>Compliance Support</strong
          ><small>Guidance through complex clinical requirements.</small></a
        >
      </div>
    </section>
    <section class="home-approach">
      <div class="home-wrap home-approach-grid">
        ${img("Copy-of-Addiction-Detox-Services-by-WellnessMD-Group-12-04-2024_10_08_AM.png", "Healthcare professionals", "home-approach-image")}
        <div>
          <h2>A 360° APPROACH TO CARE AND COMPLIANCE</h2>
          <p>
            Renew Medical Group provides integrated medical and clinical leadership services for
            behavioral health and treatment organizations, helping programs operate safely, compliantly,
            and with confidence across the United States.
          </p>
          <p>
            From detox and residential treatment to mental health services and outpatient programs, we
            support organizations in running smoothly, staying compliant, and delivering consistent,
            ethical care.
          </p>
        </div>
      </div>
    </section>
    <section class="home-partner" id="whatwedo">
      <div class="home-wrap">
        <h2>RENEW MEDICAL GROUP IS YOUR TRUSTED PARTNER IN CARE</h2>
        <div class="home-partner-columns">
          <p>
            Renew Medical Group brings together medical leadership, clinical oversight, and operational
            expertise to support healthcare organizations. Our integrated approach helps treatment
            programs meet clinical and regulatory expectations, as well as payor expectations, without
            compromising patient care.
          </p>
          <p>
            By seamlessly integrating with your team, we deliver personalized, professional care aligned
            with the highest standards. Together, we support treatment centers in providing ethical,
            high-quality care for individuals facing addiction and mental health challenges.
          </p>
        </div>
      </div>
    </section>
    <div class="home-banner" role="img" aria-label="Healthcare professionals working together"></div>
    <section class="home-services" id="home-services">
      <div class="home-wrap home-services-grid">
        <h2>OUR SERVICES</h2>
        <div>
          ${[
            ["CLINICAL DIRECTOR SERVICES", "/clinical-director-services/"],
            ["MEDICAL DIRECTOR SERVICES", "/medical-director-services/"],
            ["PSYCHIATRIC SERVICES", "/#home-contact"],
            ["ACCREDITATION SERVICES", "/accreditation-services/"],
          ]
            .map(
              ([label, url]) => `<a href="${url}"><span class="home-service-icon">↗</span>${label}</a>`,
            )
            .join("")}
        </div>
      </div>
    </section>
    <section class="home-why">
      <div class="home-wrap">
        <div class="home-why-heading">
          <p>WHY RENEW MEDICAL GROUP</p>
          <h2>CLINICAL EXPERTISE. OPERATIONAL PRECISION.<br />NATIONWIDE IMPACT.</h2>
        </div>
        <p class="home-why-intro">
          Renew Medical Group is built to support treatment organizations that function under difficult
          regulatory and clinical circumstances. Our integrated model aligns patient care with
          operational and regulatory requirements.
        </p>
        <div class="home-why-grid">
          <ul>
            <li>
              <strong>Medical &amp; Clinical Leadership</strong> – Providing medical and clinical
              director services to treatment centers and providers
            </li>
            <li>
              <strong>Compliance Expertise</strong> — Our team helps programs operate safely and stay
              aligned with regulatory requirements
            </li>
            <li>
              <strong>National Reach</strong> — We serve providers across multiple states, offering
              scalable support regardless of location
            </li>
            <li>
              <strong>Personalized Approach</strong> — We integrate with your existing team to deliver
              tailored, professional care and operational support
            </li>
            <li>
              <strong>Comprehensive Support Across Levels of Care</strong> — From detox and residential
              treatment to outpatient programs, we help organizations deliver ethical care
            </li>
          </ul>
          ${img("9148-1.jpg", "Clinical Leadership", "home-why-image")}
        </div>
      </div>
    </section>
    ${team()} ${affiliates()}
  </div>`;
}

export function affiliates() {
  return /* HTML */ `<section class="home-affiliates">
    <div class="home-wrap">
      <h2>AFFILIATE TREATMENT CENTERS</h2>
      <div class="home-logos">
        ${img("journey-logo.png", "Journey Hillside Tarzana Logo")}${img("btr-logo.png", "Bridges to Recovery Logo")}${img("refine-recovery.png", "Refine Recovery")}${img("stillwater-logo.png", "Stillwater Logo")}
      </div>
    </div>
  </section>`;
}
