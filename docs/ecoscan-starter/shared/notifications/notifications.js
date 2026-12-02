// SECTION 01 — Categories and local event entry point
ECOScan.emitLocalNotification = function (event) {
  document.dispatchEvent(new CustomEvent('ecoscan:local-notification', { detail: event }));
};

const notificationCategories = {
  'report-status': { label: 'Report status', icon: '✓' },
  'followed-update': { label: 'Followed report', icon: '↻' },
  interaction: { label: 'Community interaction', icon: '✎' },
  'cleanup-registration': { label: 'Cleanup registration', icon: '✓' },
  'cleanup-upcoming': { label: 'Upcoming cleanup', icon: '◷' },
  campaign: { label: 'Campaign update', icon: '⚑' },
  recognition: { label: 'Volunteer recognition', icon: '★' },
  announcement: { label: 'Official announcement', icon: '!' }
};
// END SECTION 01 — Categories and local event entry point

ECOScan.connectNotifications = function (profile, community) {
  // SECTION 02 — Local records, deduplication, and read state
  const { findById, createElement } = ECOScan.shared;
  const storage = ECOScan.connectPersonalStorage(profile, 'in-app-notifications', []);
  const root = findById('header-notifications');
  const trigger = root.querySelector('summary');
  const count = root.querySelector('[data-notification-unread]');
  const list = root.querySelector('[data-notification-list]');
  const readAll = root.querySelector('[data-notification-read-all]');
  const feedback = root.querySelector('[data-notification-feedback]');
  let currentFilter = 'all';

  function records() {
    const data = storage.read();
    return Array.isArray(data) ? data : [];
  }

  function add(event) {
    if (typeof event?.id !== 'string' || !event.id ||
        typeof event.title !== 'string' || !Object.hasOwn(notificationCategories, event.category)) return;
    const previous = records();
    if (previous.some(item => item.id === event.id)) return;
    const item = {
      id: event.id, title: event.title, message: event.message || '', category: event.category,
      occurredAt: event.occurredAt || new Date().toISOString(), target: event.target, read: false
    };
    storage.write([item, ...previous]);
    render();
  }

  function markRead(id) {
    const previous = records();
    const updated = previous.map(item => !id || item.id === id ? { ...item, read: true } : item);
    feedback.textContent = storage.write(updated) ? '' : 'Could not update the notification on this browser.';
    render();
  }
  // END SECTION 02 — Local records, deduplication, and read state

  // SECTION 03 — Notification details, times, and links
  function relativeTime(occurredAt) {
    const value = Date.parse(occurredAt);
    if (!Number.isFinite(value)) return 'Time unavailable';
    const seconds = Math.round((value - Date.now()) / 1000);
    const format = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' });
    if (Math.abs(seconds) < 60) return 'Just now';
    if (Math.abs(seconds) < 3600) return format.format(Math.trunc(seconds / 60), 'minute');
    if (Math.abs(seconds) < 86400) return format.format(Math.trunc(seconds / 3600), 'hour');
    return format.format(Math.trunc(seconds / 86400), 'day');
  }

  function openTarget(target) {
    root.open = false;
    if (target.postId) community.openPost(target.postId);
    else ECOScan.showSection(target.pageId);
  }

  function itemRow(item, existingPostIds) {
    const row = createElement('article', 'notification-row' + (item.read ? '' : ' is-unread'));
    const category = notificationCategories[item.category];
    const label = category ? category.icon + ' ' + category.label : 'Notification';
    row.append(createElement('p', 'muted small', label + ' · ' + relativeTime(item.occurredAt)),
      createElement('strong', '', item.title));
    if (item.message) row.append(createElement('p', 'small', item.message));
    const actions = createElement('div', 'notification-row-actions');
    const target = item.target;
    const available = target?.postId ? existingPostIds.has(target.postId) : findById(target?.pageId)?.classList.contains('page');
    if (target && !available) actions.append(createElement('small', 'muted', 'The linked item is no longer available.'));
    if (available) {
      const link = createElement('button', 'outline', 'Open');
      link.type = 'button';
      link.onclick = () => {
        if (!item.read) markRead(item.id);
        openTarget(target);
      };
      actions.append(link);
    }

    if (!item.read) {
      const mark = createElement('button', 'outline', 'Mark as read');
      mark.type = 'button';
      mark.onclick = () => {
        markRead(item.id);
        root.querySelector('[data-notification-filter][aria-pressed="true"]').focus();
      };
      actions.append(mark);
    }
    row.append(actions);
    return row;
  }
  // END SECTION 03 — Notification details, times, and links

  // SECTION 04 — Bell, filters, and panel actions
  function render() {
    const items = records();
    const unread = items.filter(item => !item.read);
    count.hidden = !unread.length;
    count.textContent = unread.length;
    trigger.setAttribute('aria-label', 'Notifications, ' + unread.length + ' unread');
    readAll.disabled = !unread.length;

    const visible = currentFilter === 'unread' ? unread : items;
    const existingPostIds = new Set(community.getPosts().map(post => post.id));
    list.replaceChildren(...visible.map(item => itemRow(item, existingPostIds)));
    if (!visible.length) list.append(createElement('p', 'muted small', currentFilter === 'unread'
      ? 'No unread notifications.' : 'No notifications yet.'));
  }

  root.querySelectorAll('[data-notification-filter]').forEach(button => {
    button.onclick = () => {
      currentFilter = button.dataset.notificationFilter;
      root.querySelectorAll('[data-notification-filter]').forEach(option => {
        option.setAttribute('aria-pressed', String(option === button));
      });
      render();
    };
  });
  readAll.onclick = () => markRead();
  root.addEventListener('toggle', () => { if (root.open) render(); });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && root.open) {
      root.open = false;
      trigger.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.composedPath().includes(root)) root.open = false;
  });
  document.addEventListener('ecoscan:local-notification', event => add(event.detail));
  render();
  // END SECTION 04 — Bell, filters, and panel actions
};
