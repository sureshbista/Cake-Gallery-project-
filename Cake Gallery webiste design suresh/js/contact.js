document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const message = form.elements.message;
  const count = form.querySelector('[data-message-count]');
  const result = form.querySelector('[data-contact-result]');
  function updateCount() {
    count.textContent = message.value.length + ' / 2000 characters';
    result.hidden = true;
  }
  form.addEventListener('input', updateCount);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    result.textContent = 'Your enquiry is ready for preview. This demo has not sent your message.';
    result.hidden = false;
    result.scrollIntoView({behavior:'smooth',block:'nearest'});
  });
  updateCount();
});
