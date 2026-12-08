// Пошук технологій за назвою
fetch('data/technologies.json')
  .then(r => r.json())
  .then(items => {
    const q = document.getElementById('query');
    const ul = document.getElementById('results');
    const show = list => ul.innerHTML = list.map(t => `<li>${t.name} — SAE ${t.sae}</li>`).join('');
    show(items);
    q.addEventListener('input', () =>
      show(items.filter(t => t.name.toLowerCase().includes(q.value.toLowerCase()))));
  });
