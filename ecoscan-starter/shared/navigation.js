ECOScan.startNavigation = function (defaultSectionId) {
  // SECTION 01 — Show a section and highlight its menu button
  const { findById } = ECOScan.shared;
  const sections = document.querySelectorAll('.page');
  const menuButtons = document.querySelectorAll('.nav');

  function showSection(sectionId) {
    if (!findById(sectionId)?.classList.contains('page')) sectionId = defaultSectionId;

    sections.forEach(section => {
      section.hidden = section.id !== sectionId;
    });

    menuButtons.forEach(button => {
      const active = button.dataset.page === sectionId;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });

    window.scrollTo(0, 0);
    // Desktop Community Feed has its own scroll area. A menu visit starts at the heading.
    if (sectionId === 'feed') findById('feed').querySelector('.feed-main').scrollTop = 0;
    document.dispatchEvent(new CustomEvent('ecoscan:section-shown', { detail: sectionId }));
  }
  // END SECTION 01 — Show a section and highlight its menu button

  // SECTION 02 — Connect navigation buttons and open the starting section
  document.querySelectorAll('[data-page]').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      showSection(button.dataset.page);
    });
  });

  ECOScan.showSection = showSection;
  showSection(defaultSectionId);
  // END SECTION 02 — Connect navigation buttons and open the starting section
};
