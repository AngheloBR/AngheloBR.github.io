(() => {
  const root = document.documentElement;
  const button = document.querySelector('#lang');
  const input = document.querySelector('input');
  const entries = [...document.querySelectorAll('.entry')];
  const normal = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  function filter() {
    const words = normal(input.value).trim().split(/\s+/);
    for (const item of entries) {
      const value = normal(item.textContent + ' ' + item.dataset.tags);
      item.hidden = !words.every(word => value.includes(word));
    }
    document.querySelector('[role=status]').hidden = entries.some(e => !e.hidden);
  }
  function translate(lang) {
    root.lang = lang;
    for (const el of document.querySelectorAll('[data-en]')) {
      el.dataset.es ??= el.textContent;
      el.textContent = el.dataset[lang];
    }
    input.placeholder = lang === 'es' ? 'Buscar DNS, VPN, Samba…' : 'Search DNS, VPN, Samba…';
    button.textContent = lang === 'es' ? 'EN' : 'ES';
    button.ariaLabel = lang === 'es' ? 'English' : 'Español';
    filter();
    window.dispatchEvent(new Event('portfolio-lang'));
  }
  button.onclick = () => {
    translate(root.lang === 'es' ? 'en' : 'es');
    try { localStorage.setItem('lang',root.lang); } catch {}
  };
  input.oninput = filter;
  translate(root.lang === 'en' ? 'en' : 'es');
})();
