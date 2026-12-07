(function() {
  const input = document.getElementById('catalog-filter');
  const noResults = document.getElementById('catalog-no-results');
  if (!input) return;

  input.addEventListener('input', function() {
    const query = this.value.toLowerCase().trim();
    const groups = document.querySelectorAll('.catalog-group');
    let totalVisible = 0;

    for (let g = 0; g < groups.length; g++) {
      const group = groups[g];
      const cards = group.querySelectorAll('.catalog-card');
      let groupVisible = 0;

      for (let c = 0; c < cards.length; c++) {
        const card = cards[c];
        const name = (card.getAttribute('data-name') || '').toLowerCase();
        const title = (card.getAttribute('data-title') || '').toLowerCase();
        const desc = (card.getAttribute('data-description') || '').toLowerCase();
        const groupName = (group.getAttribute('data-group') || '').toLowerCase();

        if (!query || name.indexOf(query) >= 0 || title.indexOf(query) >= 0 ||
            desc.indexOf(query) >= 0 || groupName.indexOf(query) >= 0) {
          card.style.display = '';
          groupVisible++;
        } else {
          card.style.display = 'none';
        }
      }

      group.style.display = groupVisible > 0 ? '' : 'none';
      totalVisible += groupVisible;
    }

    noResults.style.display = totalVisible === 0 && query ? '' : 'none';
  });
})();
