// PetroCore Energy — Global UI Interactions (Modals, FAQ Accordions, Pricing Toggle)
document.addEventListener('DOMContentLoaded', () => {
  // Video / Corporate Overview Modal
  const videoOpenBtn = document.getElementById('video-open-btn');
  const videoModal = document.getElementById('video-modal');
  const videoCloseBtn = document.getElementById('video-close-btn');

  videoOpenBtn?.addEventListener('click', () => videoModal?.classList.add('is-open'));
  videoCloseBtn?.addEventListener('click', () => videoModal?.classList.remove('is-open'));
  videoModal?.addEventListener('click', (e) => {
    if (e.target === videoModal) videoModal.classList.remove('is-open');
  });

  // Escape key closes any open modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => m.classList.remove('is-open'));
    }
  });

  // Delegated FAQ Accordion
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    const item = trigger.closest('.faq-item');
    item?.classList.toggle('is-open');
  });

  // Pricing Billing Cycle Toggle (pages/pricing.html)
  const billingToggle = document.getElementById('billing-cycle-toggle');
  if (billingToggle) {
    let isAnnual = false;
    billingToggle.addEventListener('click', () => {
      isAnnual = !isAnnual;
      billingToggle.textContent = isAnnual ? 'Switch to Monthly Billing' : 'Switch to Annual Billing (Save 15%)';
      document.querySelectorAll('[data-monthly][data-annual]').forEach((el) => {
        el.textContent = isAnnual ? el.getAttribute('data-annual') : el.getAttribute('data-monthly');
      });
    });
  }
});
