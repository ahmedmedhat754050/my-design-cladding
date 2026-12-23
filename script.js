// Portfolio Filtering
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach((card) => {
      if (filter === 'all' || card.dataset.category.includes(filter)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach((q) => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    item.classList.toggle('open');
  });
});

// Instant WhatsApp Quote Builder
const quoteForm = document.getElementById('waQuoteForm');
if (quoteForm) {
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const service = document.getElementById('qService').value;
    const country = document.getElementById('qCountry').value;
    const dimensions = document.getElementById('qDimensions').value.trim();
    const notes = document.getElementById('qNotes').value.trim();

    const lines = [
      'السلام عليكم My Design، تواصلت معكم عبر الموقع الإلكتروني وأرغب في طلب تصميم:',
      `• الخدمة المطلوبة: ${service}`,
      `• الدولة / المدينة: ${country}`,
      dimensions ? `• المقاسات التقريبية: ${dimensions}` : '',
      notes ? `• تفاصيل إضافية: ${notes}` : ''
    ].filter(Boolean);

    const waUrl = `https://wa.me/201111754050?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(waUrl, '_blank', 'noopener');
  });
}
