ECOScan.connectCommunityPostCard = function (template, { commentAuthor, attachBookmark, onSupport, onSave, onCommentSaved, onChange }) {
  const { createElement, showNotification } = ECOScan.shared;
  const findPart = (card, part) => card.querySelector('[data-post-' + part + ']');

  // SECTION 01 — Author Information
  function showAuthor(card, post) {
    const name = post.author || 'Community member';
    findPart(card, 'avatar').textContent = name.charAt(0);
    findPart(card, 'author').textContent = name;
    findPart(card, 'date').textContent = post.date ?? '';
  }
  // END SECTION 01 — Author Information

  // SECTION 02 — Content Identification
  function showIdentification(card, post, status) {
    findPart(card, 'type').textContent = ECOScan.communityPostTypeLabel(post);
    if (!status) return;

    const badge = findPart(card, 'status');
    badge.textContent = status;
    badge.hidden = false;
    if (status === 'Reported') badge.classList.add('reported');
    if (status === 'Under review') badge.classList.add('review');
  }
  // END SECTION 02 — Content Identification

  // SECTION 03 — Main Content
  function showContent(card, post, photoLabel) {
    // textContent displays user-entered text without interpreting it as HTML.
    const title = findPart(card, 'title');
    title.textContent = post.title ?? '';
    title.hidden = !post.title;
    findPart(card, 'text').textContent = post.text ?? '';

    const attachments = findPart(card, 'attachments');
    const photoSources = Array.isArray(post.photos) ? [post.photo, ...post.photos] : [post.photo];
    const photos = new Set(photoSources.filter(source => typeof source === 'string' && source));
    photos.forEach(source => {
      const image = createElement('img', 'photo');
      image.src = source;
      image.alt = photoLabel;
      attachments.append(image);
    });
    attachments.hidden = photos.size === 0;
  }
  // END SECTION 03 — Main Content

  // SECTION 04 — Content-Specific Information
  function showDetails(card, post, fillDetails) {
    const details = findPart(card, 'details');
    if (fillDetails) fillDetails(details);
    else if (post.location) details.append(createElement('p', 'post-location', '⌖ ' + post.location));

    details.hidden = !details.childElementCount;
  }
  // END SECTION 04 — Content-Specific Information

  // SECTION 05 — Engagement Statistics
  function showStatistics(card, post) {
    const supports = post.supports ?? 0;
    const comments = post.comments?.length ?? 0;
    findPart(card, 'support-count').textContent = supports + (supports === 1 ? ' support' : ' supports');
    findPart(card, 'comment-count').textContent = comments + (comments === 1 ? ' comment' : ' comments');

    // Local sharing has no counter. Only show a share count supplied by the data.
    if (Number.isInteger(post.shareCount) && post.shareCount >= 0) {
      const shareCount = findPart(card, 'share-count');
      shareCount.textContent = post.shareCount + (post.shareCount === 1 ? ' share' : ' shares');
      shareCount.hidden = false;
    }
  }
  // END SECTION 05 — Engagement Statistics

  // SECTION 06 — Post Interactions
  // Remember which comment panels are open while the user browses the feed.
  const openComments = new Set();

  function connectActions(card, post, shareOptions) {
    const support = findPart(card, 'support');
    support.classList.toggle('selected', Boolean(post.supported));
    support.setAttribute('aria-pressed', String(Boolean(post.supported)));
    support.onclick = () => onSupport(post);

    const comment = findPart(card, 'comment');
    comment.setAttribute('aria-expanded', String(openComments.has(post.id)));
    comment.onclick = () => {
      if (openComments.has(post.id)) openComments.delete(post.id);
      else openComments.add(post.id);
      onChange();
    };

    attachBookmark(findPart(card, 'bookmark'), post.id);

    findPart(card, 'share').onclick = async () => {
      const summary = shareOptions?.summary ?? post.text;
      const label = shareOptions?.label ?? 'Post';
      try {
        await navigator.clipboard.writeText(summary);
        showNotification(label + ' summary copied.');
      } catch (error) {
        window.prompt('Copy this ' + label.toLowerCase() + ' summary:', summary);
      }
    };
  }
  // END SECTION 06 — Post Interactions

  // SECTION 07 — Comments
  function showComments(card, post) {
    if (!openComments.has(post.id)) return;

    const area = findPart(card, 'comments');
    const list = findPart(card, 'comment-list');
    (post.comments ?? []).forEach(message => list.append(createElement('p', '', message)));
    area.hidden = false;

    const form = area.querySelector('form');
    const input = form.querySelector('input');
    form.onsubmit = event => {
      event.preventDefault();
      const message = input.value.trim();
      if (!message) return;

      post.comments ??= [];
      post.comments.push(commentAuthor + ': ' + message);
      if (onSave()) onCommentSaved(post);
      onChange();
    };
  }
  // END SECTION 07 — Comments

  return function renderPostCard(post, options = {}) {
    const card = template.content.firstElementChild.cloneNode(true);
    showAuthor(card, post);
    showIdentification(card, post, options.status);
    showContent(card, post, options.photoLabel ?? 'Photo attached to post');
    showDetails(card, post, options.fillDetails);
    showStatistics(card, post);
    connectActions(card, post, options.share);
    showComments(card, post);
    return card;
  };
};

// SECTION 08 — Reusable post headings and compact links
(function () {
  // These labels describe the approved types. Each type can add its own details later.
  const types = ECOScan.communityPostTypes;
  const typeLabels = {
    [types.REPORT]: 'Waste report',
    [types.CLEANUP]: 'Cleanup',
    [types.CAMPAIGN]: 'Campaign',
    [types.BEFORE_AFTER]: 'Before & After',
    [types.MACHINE_DEPLOYMENT]: 'Machine deployment',
    [types.WASTE_RECOVERY]: 'Waste recovery',
    [types.AWARENESS]: 'Environmental awareness',
    [types.COLLECTION]: 'Collection announcement',
    [types.RECOGNITION]: 'Community recognition',
    [types.POLL]: 'Community poll'
  };

  ECOScan.communityPostTypeLabel = post => typeLabels[ECOScan.getCommunityPostType(post)] ?? 'Community post';

  ECOScan.createPersonalPostRow = function (post, openPost) {
    const { createElement } = ECOScan.shared;
    const row = createElement('article', 'panel');
    const actions = createElement('div', 'personal-post-actions');
    if (post) {
      if (post.title) row.append(createElement('strong', '', post.title));
      row.append(createElement('p', '', post.text || 'Community post'),
        createElement('p', 'muted small', ECOScan.communityPostTypeLabel(post)));
      const open = createElement('button', 'outline', 'Open original post');
      open.type = 'button';
      open.onclick = () => openPost(post.id);
      actions.append(open);
    } else {
      row.append(createElement('p', 'muted', 'This post is no longer available.'));
    }
    row.append(actions);
    return row;
  };
})();
// END SECTION 08 — Reusable post headings and compact links
