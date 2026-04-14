document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Aktif buton rengini değiştir
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');

    const category = btn.getAttribute('data-category');
    const cards = document.querySelectorAll('#tour-grid .card');

    cards.forEach(card => {
      if (category === 'all' || card.getAttribute('data-category') === category) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});
