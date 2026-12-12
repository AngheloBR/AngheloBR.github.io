const searchBox = document.querySelector('#labs input');
const normalizeText = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function filterLabs() {
  const terms = normalizeText(searchBox.value.trim()).split(/\s+/);
  let visible = 0;
  for (const card of document.querySelectorAll('.entry')) {
    const text = normalizeText(card.textContent);
    card.hidden = !terms.every(term => text.includes(term));
    if (!card.hidden) visible++;
  }
  document.querySelector('#labs [role=status]').hidden = visible > 0;
}
searchBox.addEventListener('input', filterLabs);
window.addEventListener('pageshow', filterLabs);
