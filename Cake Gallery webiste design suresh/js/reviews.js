// Sample reviews. Replace with genuine customer feedback before publishing.
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('[data-review-grid]');
  if (!grid) return;
  const reviews = [
    {name:'Ananya Sharma', occasion:'Birthday cake', rating:5, text:'The cake looked beautiful and the vanilla layers were soft and delicious. It was a lovely centrepiece.'},
    {name:'Rohan Mehta', occasion:'Wedding cake', rating:5, text:'The design matched our celebration beautifully. We loved the attention to detail.'},
    {name:'Priya Patel', occasion:'Anniversary cake', rating:5, text:'Fresh flavours and elegant decoration made our anniversary feel extra special.'},
    {name:'Neha Rao', occasion:'Custom cake', rating:4, text:'The chocolate cake was rich and the personalised message was a lovely touch.'},
    {name:'Arjun Singh', occasion:'Cupcake order', rating:5, text:'The cupcakes were beautifully presented and easy to share with our guests.'}
  ];
  let start = 0;
  function render() {
    grid.replaceChildren();
    for (let i = 0; i < 3; i++) {
      const review = reviews[(start + i) % reviews.length];
      const card = document.createElement('article');
      card.className = 'review-card';
      const stars = document.createElement('div');
      stars.className = 'review-stars';
      stars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5-review.rating);
      stars.setAttribute('aria-label', review.rating + ' out of 5 stars');
      const quote = document.createElement('blockquote');
      quote.textContent = '“' + review.text + '”';
      const person = document.createElement('div');
      person.className = 'review-person';
      const avatar = document.createElement('span');
      avatar.className = 'review-avatar';
      avatar.textContent = review.name.split(' ').map(part => part[0]).join('');
      avatar.setAttribute('aria-hidden','true');
      const details = document.createElement('div');
      const name = document.createElement('strong');
      name.textContent = review.name;
      const occasion = document.createElement('small');
      occasion.textContent = review.occasion;
      details.append(name, occasion);
      person.append(avatar, details);
      card.append(stars, quote, person);
      grid.append(card);
    }
  }
  document.querySelector('[data-review-prev]').addEventListener('click', () => {
    start = (start + reviews.length - 1) % reviews.length;
    render();
  });
  document.querySelector('[data-review-next]').addEventListener('click', () => {
    start = (start + 1) % reviews.length;
    render();
  });
  render();
});
