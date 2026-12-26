// Demo order helper. Customer contact and payment details are never stored.
window.CakeGalleryCheckout = {
  createDemoOrder({items,total,deliveryDate}) {
    return {
      id:'CG-' + Date.now().toString().slice(-7),
      items,total,deliveryDate,
      status:'Order received (demo)',
      createdAt:new Date().toISOString()
    };
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('[data-checkout]');
  const summary = document.querySelector('[data-order-summary]');
  if (!form || !summary) return;
  const now = new Date();
  form.elements.deliveryDate.min = [
    now.getFullYear(),
    String(now.getMonth()+1).padStart(2,'0'),
    String(now.getDate()).padStart(2,'0')
  ].join('-');

  const storage = window.CakeGalleryStorage;
  const products = storage.get('cg-inr-admin-products', window.CAKE_PRODUCTS || []);
  const items = window.CakeGalleryCart.items();
  const currency = new Intl.NumberFormat('en-IN', {
    style:'currency', currency:'INR', maximumFractionDigits:0
  });
  if (!items.length) {
    summary.textContent = 'Your shopping bag is empty.';
    return;
  }
  summary.replaceChildren();
  let subtotal = 0;
  items.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;
    const unit = Math.round(product.price * (1 - (product.discount || 0)/100) * Number(item.size || 1) + (item.extra || 0));
    const total = unit * item.qty;
    subtotal += total;
    const row = document.createElement('article');
    row.className = 'checkout-item';
    const image = document.createElement('img');
    image.src = product.image || 'assets/images/birthday.jpg';
    image.alt = '';
    const details = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = product.name;
    const meta = document.createElement('small');
    meta.textContent = (item.size || 1) + ' KG · Qty ' + item.qty;
    details.append(title,meta);
    const price = document.createElement('b');
    price.textContent = currency.format(total);
    row.append(image,details,price);
    summary.append(row);
  });
  const delivery = subtotal >= 3000 ? 0 : 99;
  const discount = storage.get('cg-inr-coupon','').toUpperCase() === 'CAKE10' ? Math.round(subtotal*.1) : 0;
  const totals = document.createElement('div');
  totals.className = 'checkout-totals';
  function addTotal(label, value, grand = false) {
    const row = document.createElement('p');
    if (grand) row.className = 'grand-total';
    const text = document.createElement('span');
    const amount = document.createElement('strong');
    text.textContent = label;
    amount.textContent = value;
    row.append(text,amount);
    totals.append(row);
  }
  addTotal('Subtotal', currency.format(subtotal));
  addTotal('Delivery', delivery ? currency.format(delivery) : 'Free');
  if (discount) addTotal('Coupon discount', '− ' + currency.format(discount));
  addTotal('Total', currency.format(subtotal + delivery - discount), true);
  summary.append(totals);
});
