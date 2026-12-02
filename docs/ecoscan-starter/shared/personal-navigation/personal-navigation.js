ECOScan.connectPersonalNavigation = function (community, volunteerProfile) {
  // SECTION 01 — Display the current local profile
  const { findById, createElement } = ECOScan.shared;
  const menu = findById('personal-profile-menu');
  const trigger = menu.querySelector('summary');
  const avatar = menu.querySelector('[data-personal-avatar]');
  const name = menu.querySelector('[data-personal-name]');

  function showProfile() {
    const data = volunteerProfile.readDetails();
    name.textContent = data.displayName;
    trigger.setAttribute('aria-label', 'Personal navigation for ' + data.displayName);
    avatar.textContent = data.displayName.charAt(0).toUpperCase();
    if (!data.picture) return;

    const photo = createElement('img');
    photo.alt = '';
    photo.src = data.picture;
    avatar.replaceChildren(photo);
  }

  showProfile();
  document.addEventListener('ecoscan:local-profile-updated', showProfile);
  // END SECTION 01 — Display the current local profile

  // SECTION 02 — Open existing pages or report dialogs
  function openPage(pageId) {
    ECOScan.showSection(pageId);
    const heading = findById(pageId).querySelector('h1');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }

  const actions = {
    profile: () => openPage('volunteer-profile'),
    reports: community.openMyReports,
    saved: () => openPage('saved-posts'),
    following: () => volunteerProfile.openActivity('following'),
    activities: () => openPage('volunteer-activities')
  };

  menu.querySelectorAll('[data-personal-action]').forEach(button => {
    button.onclick = () => {
      menu.open = false;
      actions[button.dataset.personalAction]();
    };
  });
  // END SECTION 02 — Open existing pages or report dialogs

  // SECTION 03 — Close on click outside or Escape
  document.addEventListener('click', event => {
    if (!event.composedPath().includes(menu)) menu.open = false;
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      trigger.focus();
    }
  });
  // END SECTION 03 — Close on click outside or Escape
};
