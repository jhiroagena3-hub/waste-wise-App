// SECTION 01 — Content registration and future publishing permissions
ECOScan.communityContent = [];
ECOScan.canPublishCommunityContent = (type, permissions = {}) =>
  permissions.communityContent?.includes(type) === true;
// END SECTION 01 — Content registration and future publishing permissions

// SECTION 02 — Reuse the post card and shared navigation
ECOScan.renderCommunityContent = function (slot, post, component, context) {
  const { createElement } = ECOScan.shared;
  const facts = createElement('dl', 'content-facts');
  const actions = createElement('div', 'report-card-actions');
  function fact(label, value) {
    if (value === undefined || value === null || value === '' || (Array.isArray(value) && !value.length)) return;
    const group = createElement('div');
    group.append(createElement('dt', '', label), createElement('dd', '', Array.isArray(value) ? value.join(', ') : value));
    facts.append(group);
  }
  function action(label, callback) {
    const button = createElement('button', 'outline', label);
    button.type = 'button';
    button.onclick = callback;
    actions.append(button);
    return button;
  }
  function relation(label, id) {
    if (id && context.hasPost(id)) action(label, () => context.openPost(id));
  }
  function page(label, id) {
    action(label, () => ECOScan.showSection(id));
  }
  function map() {
    if (ECOScan.location.isPoint(post.coordinates)) action('View Location', () => context.openMap({
      title: 'Community post location', point: post.coordinates, label: post.location,
      category: ECOScan.communityPostTypeLabel(post), status: post.status
    }));
  }
  if (post.demoContent) slot.append(createElement('p', 'muted small', 'Demo content · Illustrative details'));
  component.render(post, { fact, action, relation, page, map, slot });
  if (facts.childElementCount) slot.append(facts);
  if (actions.childElementCount) slot.append(actions);
};
// END SECTION 02 — Reuse the post card and shared navigation

// SECTION 03 — Date formatting and geographic compatibility
ECOScan.communityDate = value => value && Number.isFinite(Date.parse(value))
  ? new Date(value).toLocaleString('en-PH', { timeZone: 'Asia/Manila', dateStyle: 'medium', timeStyle: 'short' }) + ' PHT' : '';
ECOScan.communityCoordinates = post => [post.wasteLocation, post.coordinates].find(ECOScan.location.isPoint);
// END SECTION 03 — Date formatting and geographic compatibility
