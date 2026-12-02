ECOScan.connectVolunteerProfile = function (profile, community, cleanups, { readVerifiedActivity = () => null } = {}) {
  // SECTION 01 — Local profile fields and picture settings
  const { createElement, findById } = ECOScan.shared;
  const details = ECOScan.connectPersonalStorage(profile, 'volunteer-profile', {});
  const page = findById('volunteer-profile');
  const activityPage = findById('volunteer-activities');
  const form = findById('local-profile-form');
  const submit = form.querySelector('button[type="submit"]');
  const feedback = form.querySelector('[data-profile-feedback]');
  const maxPictureBytes = 1024 * 1024;
  const pictureTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

  function readDetails() {
    const saved = details.read();
    return { displayName: saved.displayName || 'Guest', bio: saved.bio || '', picture: saved.picture || '' };
  }
  // END SECTION 01 — Local profile fields and picture settings

  // SECTION 02 — Render and save the profile
  function showProfile() {
    const data = readDetails();
    page.querySelector('[data-profile-name]').textContent = data.displayName;
    const bio = page.querySelector('[data-profile-bio]');
    bio.hidden = !data.bio;
    bio.textContent = data.bio;
    const joined = page.querySelector('[data-profile-joined]');
    const joinedAt = profile.readCreatedAt();
    joined.hidden = !joinedAt;
    joined.textContent = joinedAt ? 'Local profile created ' + new Date(joinedAt).toLocaleDateString() : '';
    const avatar = page.querySelector('[data-profile-avatar]');
    avatar.textContent = data.displayName.charAt(0).toUpperCase();
    if (data.picture) {
      const image = createElement('img');
      image.src = data.picture;
      image.alt = 'Local profile picture';
      avatar.replaceChildren(image);
    }
    form.elements.displayName.value = data.displayName;
    form.elements.bio.value = data.bio;

    const owned = community.getWasteReports().filter(profile.owns);
    page.querySelector('[data-volunteer-stat="submitted"]').textContent = owned.length;
    page.querySelector('[data-volunteer-stat="resolved"]').textContent = owned.filter(report => report.status === 'Resolved').length;
    page.querySelector('[data-volunteer-stat="registered"]').textContent = Number(cleanups.isRegistered());
    // A future authenticated service can supply verified records through this reader.
    const verified = readVerifiedActivity(profile.readId());
    for (const field of ['attendance', 'hours']) {
      const total = verified?.[field];
      page.querySelector('[data-volunteer-stat="' + field + '"]').textContent =
        Number.isFinite(total) && total >= 0 ? total : 'No verified records';
    }
  }

  function readPicture(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const name = form.elements.displayName.value.trim();
    const bio = form.elements.bio.value.trim();
    const file = form.elements.picture.files[0];
    if (!name) { feedback.textContent = 'Enter a display name.'; return; }
    if (file && (!pictureTypes.includes(file.type) || file.size > maxPictureBytes)) {
      feedback.textContent = 'Choose a JPEG, PNG, WebP, or GIF up to 1 MB.';
      return;
    }

    submit.disabled = true;
    try {
      const picture = file ? await readPicture(file) : form.elements.removePicture.checked ? '' : readDetails().picture;
      if (!details.write({ displayName: name, bio, picture })) {
        feedback.textContent = 'Could not save the profile on this browser.';
        return;
      }
      form.elements.picture.value = '';
      form.elements.removePicture.checked = false;
      feedback.textContent = 'Profile saved on this browser.';
      showProfile();
      document.dispatchEvent(new Event('ecoscan:local-profile-updated'));
    } catch (error) {
      feedback.textContent = 'Could not read the profile picture.';
    } finally {
      submit.disabled = false;
    }
  });
  // END SECTION 02 — Render and save the profile

  // SECTION 03 — Show actual following and cleanup activity
  function showActivities() {
    const following = activityPage.querySelector('[data-volunteer-following]');
    const posts = new Map(community.getWasteReports().map(post => [post.id, post]));
    const followedIds = community.followedIds();
    following.replaceChildren(...followedIds.map(id => ECOScan.createPersonalPostRow(posts.get(id), community.openPost)));
    if (!followedIds.length) following.append(createElement('p', 'muted', 'You are not following any reports yet.'));

    activityPage.querySelector('[data-volunteer-registration]').textContent = cleanups.isRegistered()
      ? 'Active local cleanup registration.' : 'No active cleanup registration.';
    const history = activityPage.querySelector('[data-volunteer-history]');
    const recorded = cleanups.getHistory();
    history.replaceChildren(...recorded.slice().reverse().map(entry => createElement('li', '',
      (entry.registered ? 'Registered for a cleanup' : 'Canceled cleanup registration') +
      ' · ' + new Date(entry.occurredAt).toLocaleString())));
    if (!recorded.length) history.append(createElement('li', 'muted', 'No dated cleanup activity has been recorded on this profile.'));

    const achievements = activityPage.querySelector('[data-volunteer-achievements]');
    const supplied = readVerifiedActivity(profile.readId())?.achievements;
    const labels = Array.isArray(supplied) ? supplied.filter(label => typeof label === 'string') : [];
    achievements.replaceChildren(...labels.map(label => createElement('li', '', label)));
    achievements.hidden = !labels.length;
  }
  // END SECTION 03 — Show actual following and cleanup activity

  // SECTION 04 — Connect the profile and its activity shortcuts
  function openActivity(section) {
    ECOScan.showSection('volunteer-activities');
    if (!section) return;
    const heading = findById('volunteer-' + section + '-heading');
    heading?.focus();
  }

  page.querySelectorAll('[data-volunteer-action]').forEach(button => {
    button.onclick = () => {
      const action = button.dataset.volunteerAction;
      if (action === 'reports') community.openMyReports();
      else openActivity(action);
    };
  });
  document.addEventListener('ecoscan:section-shown', event => {
    if (event.detail === page.id) showProfile();
    if (event.detail === activityPage.id) showActivities();
  });

  ECOScan.readVolunteerDetails = readDetails;
  return { readDetails, openActivity };
  // END SECTION 04 — Connect the profile and its activity shortcuts
};
