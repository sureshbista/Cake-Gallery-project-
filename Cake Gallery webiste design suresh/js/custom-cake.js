document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('[data-custom-builder]');
  if (!form) return;
  const cards = [...document.querySelectorAll('[data-occasion]')];
  const estimate = document.querySelector('[data-estimate]');
  const result = document.querySelector('[data-request-result]');
  const file = form.elements.reference;
  const preview = document.querySelector('[data-reference-preview]');
  const currency = new Intl.NumberFormat('en-IN', {
    style:'currency', currency:'INR', maximumFractionDigits:0
  });
  let previewUrl;

  const today = new Date();
  form.elements.date.min = [
    today.getFullYear(),
    String(today.getMonth()+1).padStart(2,'0'),
    String(today.getDate()).padStart(2,'0')
  ].join('-');

  function updateSummary() {
    document.querySelectorAll('[data-summary]').forEach(node => {
      node.textContent = form.elements[node.dataset.summary]?.value || 'Choose occasion';
    });
    cards.forEach(card => {
      card.setAttribute('aria-pressed', String(card.dataset.occasion === form.elements.occasion.value));
    });
    // Illustrative pricing. The bakery confirms the final quote.
    const weight = parseFloat(form.elements.weight.value) || 1;
    const tiers = Math.min(5, Math.max(1, Number(form.elements.tiers.value) || 1));
    estimate.textContent = currency.format(1500 * weight + (tiers - 1) * 750);
    result.hidden = true;
  }

  cards.forEach(card => card.addEventListener('click', () => {
    form.elements.occasion.value = card.dataset.occasion;
    updateSummary();
    document.querySelector('#cake-builder').scrollIntoView({behavior:'smooth'});
    form.elements.occasion.focus({preventScroll:true});
  }));

  file.addEventListener('change', () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
    preview.hidden = true;
    preview.removeAttribute('src');
    file.setCustomValidity('');
    const image = file.files[0];
    if (!image) return;
    if (!['image/jpeg','image/png','image/webp'].includes(image.type) || image.size > 8*1024*1024) {
      file.setCustomValidity('Choose a JPG, PNG or WebP image under 8 MB.');
      file.reportValidity();
      return;
    }
    previewUrl = URL.createObjectURL(image);
    preview.src = previewUrl;
    preview.hidden = false;
  });

  form.addEventListener('input', updateSummary);
  form.addEventListener('change', updateSummary);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    result.textContent = 'Your ' + form.elements.occasion.value + ' cake plan is ready. Estimated starting price: ' + estimate.textContent + '. This preview has not been sent to the bakery.';
    result.hidden = false;
    result.scrollIntoView({behavior:'smooth', block:'nearest'});
  });
  updateSummary();
});
