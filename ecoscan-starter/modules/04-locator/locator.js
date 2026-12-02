ECOScan.startLocator = function () {
  // SECTION 01 — Sample bin settings
  const { findById, createElement } = ECOScan.shared;
  // Edit these names and locations to change what the directory can search.
  const sampleBins = [
    { name: 'ECOScan Unit 01', location: 'Sample community center', status: 'Available (demo)' },
    { name: 'ECOScan Unit 02', location: 'Sample public market', status: 'Maintenance (demo)' }
  ];
  const emptyResultsMessage = 'No matching sample bins.';
  // END SECTION 01 — Sample bin settings

  // SECTION 02 — Bin search and results
  const searchInput = findById('bin-search');
  const resultList = findById('bin-list');

  function renderBins() {
    const searchText = searchInput.value.toLowerCase();
    const matchingBins = sampleBins.filter(bin => {
      const searchableText = bin.name + ' ' + bin.location;
      return searchableText.toLowerCase().includes(searchText);
    });

    resultList.replaceChildren();
    matchingBins.forEach(bin => {
      const row = createElement('div', 'bin-row');
      const details = createElement('div');
      details.append(createElement('strong', '', bin.name), createElement('small', '', bin.location));
      row.append(details, createElement('span', 'tag', bin.status));
      resultList.append(row);
    });

    if (!matchingBins.length) resultList.append(createElement('p', 'muted', emptyResultsMessage));
  }

  searchInput.oninput = renderBins;
  renderBins();
  // END SECTION 02 — Bin search and results
};
