// PetroCore Energy — Client-Side Form Validation & Acknowledgements
document.addEventListener('DOMContentLoaded', () => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // 1. Footer Newsletter Form
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    const nlInput = document.getElementById('newsletter-email');
    const nlError = document.getElementById('newsletter-error');
    const nlSuccess = document.getElementById('newsletter-success');

    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = nlInput?.value.trim() || '';
      if (!emailRegex.test(val)) {
        nlInput?.classList.add('is-error');
        nlError?.classList.add('is-visible');
        nlSuccess?.classList.remove('is-visible');
        return;
      }
      nlInput?.classList.remove('is-error');
      nlError?.classList.remove('is-visible');
      nlSuccess?.classList.add('is-visible');
      newsletterForm.reset();
    });
  }

  // 2. Contact & Quotation Request Form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const fields = [
      { id: 'contact-name', errorId: 'error-name', validate: (v) => v.length >= 2 },
      { id: 'contact-email', errorId: 'error-email', validate: (v) => emailRegex.test(v) },
      { id: 'contact-company', errorId: 'error-company', validate: (v) => v.length >= 2 },
      { id: 'contact-service', errorId: 'error-service', validate: (v) => v !== '' },
      { id: 'contact-message', errorId: 'error-message', validate: (v) => v.length >= 10 }
    ];
    const successBanner = document.getElementById('contact-success');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      fields.forEach(({ id, errorId, validate }) => {
        const el = document.getElementById(id);
        const err = document.getElementById(errorId);
        const val = el?.value.trim() || '';
        if (!validate(val)) {
          el?.classList.add('is-error');
          err?.classList.add('is-visible');
          isValid = false;
        } else {
          el?.classList.remove('is-error');
          err?.classList.remove('is-visible');
        }
      });

      if (!isValid) {
        successBanner?.classList.remove('is-visible');
        return;
      }

      const nameVal = document.getElementById('contact-name')?.value.trim() || 'Partner';
      if (successBanner) {
        successBanner.innerHTML = `<strong>Quotation Request Received:</strong> Thank you, ${nameVal}. Our regional operations desk will respond within 4 business hours.`;
        successBanner.classList.add('is-visible');
      }
      contactForm.reset();
    });
  }
});
