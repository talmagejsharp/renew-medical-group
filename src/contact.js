const phone = "1 (805) 203-0527";
const email = "support@renewmedical.com";

function contactForm() {
  // Public validation data shared by the site's Gravity Forms contact forms.
  const state = "WyJbXSIsImIyN2MyYmE5NTBiZGVkNjkzMDk1ODIwNzgwNDU2MDZjIl0=";
  return /* HTML */ `<form
    class="rmg-form"
    action="https://renewmedicalgroup.com/contact/#gf_2"
    method="post"
    enctype="multipart/form-data"
  >
    <input type="hidden" name="is_submit_2" value="1" />
    <input type="hidden" name="gform_submit" value="2" />
    <input type="hidden" name="state_2" value="${state}" />
    <input type="hidden" name="gform_target_page_number_2" value="0" />
    <input type="hidden" name="gform_source_page_number_2" value="1" />
    <div class="rmg-form-grid">
      <fieldset class="rmg-name">
        <legend>Name <span>(Required)</span></legend>
        <div class="rmg-two">
          <label
            >First<input name="input_12.3" autocomplete="given-name" placeholder="First" required
          /></label>
          <label
            >Last<input name="input_12.6" autocomplete="family-name" placeholder="Last" required
          /></label>
        </div>
      </fieldset>
      <label
        >Email <span>(Required)</span
        ><input type="email" name="input_2" autocomplete="email" placeholder="Email" required
      /></label>
      <label
        >Phone <span>(Required)</span
        ><input type="tel" name="input_10" autocomplete="tel" placeholder="Phone" required
      /></label>
      <fieldset class="rmg-interest">
        <legend>Interested in: * <span>(Required)</span></legend>
        ${["Medical and Clinical Directors", "Family Support & Intervention", "TMS Services", "Accreditation Services", "General inquiry"].map((item, i) => `<label><input type="radio" name="input_7" value="${item}" ${i === 0 ? "required" : ""}><span>${item}</span></label>`).join("")}
      </fieldset>
      <label class="rmg-message"
        >Your Message<textarea name="input_11" rows="5" placeholder="Your Message"></textarea>
      </label>
    </div>
    <button type="submit">Send Message</button>
  </form>`;
}

export function form() {
  return contactForm();
}

function contactDetails() {
  return /* HTML */ `<aside class="rmg-contact-details">
    <h2>Contact information.</h2>
    <div class="rmg-detail">
      <h3>Phone</h3>
      <a href="tel:+18052030527">${phone}</a>
    </div>
    <div class="rmg-detail">
      <h3>Email Address</h3>
      <a href="mailto:${email}">${email}</a>
    </div>
    <div class="rmg-detail">
      <h3>Connect with Us</h3>
      <div class="rmg-social">
        <a href="https://www.facebook.com/profile.php?id=61570850942463" aria-label="Facebook">f</a>
        <a href="https://www.instagram.com/renewmedicalgroup/" aria-label="Instagram">◎</a>
      </div>
    </div>
  </aside>`;
}

export function contactSection() {
  return /* HTML */ `<section
    id="home-contact"
    class="rmg-home-contact"
    aria-labelledby="rmg-home-contact-title"
  >
    <div class="rmg-contact">
      <aside class="rmg-contact-details">
        <h2>Contact Us</h2>
        <p>
          Tel: <a href="tel:+18052030527">(805) 203-0527</a><br />Email:
          <a href="mailto:support@renewmedicalgroup.com">support@renewmedicalgroup.com</a>
        </p>
        <a class="button" href="/contact/">Let’s Talk Health</a>
      </aside>
      <div class="rmg-form-card">
        <h2 id="rmg-home-contact-title">Contact Us</h2>
        ${contactForm()}
      </div>
    </div>
  </section>`;
}

export function contactPage() {
  return /* HTML */ `<section class="rmg-contact-page" aria-labelledby="rmg-contact-title">
    <div class="rmg-contact-hero"><h1 id="rmg-contact-title">Contact</h1></div>
    <div class="rmg-contact rmg-page-contact">
      ${contactDetails()}
      <div class="rmg-form-card">
        <h2>Contact Us</h2>
        ${contactForm()}
      </div>
    </div>
  </section>`;
}
