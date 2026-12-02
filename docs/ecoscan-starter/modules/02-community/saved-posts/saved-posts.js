ECOScan.connectSavedPosts = function (profile, { getPosts, openPost }) {
  // SECTION 01 — Read and change saved IDs
  const { findById, createElement, showNotification } = ECOScan.shared;
  const storage = ECOScan.connectPersonalStorage(profile, 'saved-posts', []);
  const filter = findById('saved-posts-filter');
  const list = findById('saved-posts-list');

  function savedIds() {
    const saved = storage.read();
    return new Set(Array.isArray(saved) ? saved.filter(id => typeof id === 'string') : []);
  }

  function toggle(postId) {
    const ids = savedIds();
    if (ids.has(postId)) ids.delete(postId);
    else ids.add(postId);
    if (!storage.write([...ids])) {
      showNotification('Could not update saved posts on this browser.');
      return;
    }
    document.querySelectorAll('[data-save-post]').forEach(button => {
      if (button.dataset.savePost === postId) showState(button, ids.has(postId));
    });
    renderPage();
  }
  // END SECTION 01 — Read and change saved IDs

  // SECTION 02 — Attach the shared card bookmark
  function showState(button, saved) {
    button.setAttribute('aria-pressed', String(saved));
    button.textContent = saved ? 'Saved' : 'Save';
    button.title = saved ? 'Remove from saved posts' : 'Save this post';
  }

  function attachBookmark(button, postId) {
    button.dataset.savePost = postId;
    showState(button, savedIds().has(postId));
    button.onclick = () => toggle(postId);
  }
  // END SECTION 02 — Attach the shared card bookmark

  // SECTION 03 — Filter and render the dedicated page
  function matches(post) {
    if (filter.value === 'all') return true;
    if (!post) return false;
    const type = ECOScan.getCommunityPostType(post);
    if (filter.value === 'others') return !['waste-report', 'cleanup', 'campaign'].includes(type);
    return type === filter.value;
  }

  function renderPage() {
    const postsById = new Map(getPosts().map(post => [post.id, post]));
    const ids = [...savedIds()].reverse();
    list.replaceChildren();
    ids.forEach(id => {
      const post = postsById.get(id);
      if (!matches(post)) return;

      const row = ECOScan.createPersonalPostRow(post, openPost);
      const remove = createElement('button', 'outline', 'Unsave');
      remove.type = 'button';
      remove.onclick = () => toggle(id);
      row.querySelector('.personal-post-actions').append(remove);
      list.append(row);
    });
    if (!list.childElementCount) {
      list.append(createElement('p', 'muted', ids.length ? 'No saved posts match this filter.' : 'You have no saved posts yet.'));
    }
  }

  filter.addEventListener('change', renderPage);
  document.addEventListener('ecoscan:section-shown', event => {
    if (event.detail === 'saved-posts') renderPage();
  });
  return { attachBookmark };
  // END SECTION 03 — Filter and render the dedicated page
};
