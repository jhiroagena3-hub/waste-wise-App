import { icon } from './icons.js';
import { financeGroups, financeModules, portalRoutes, workspaceGroups } from './module-list.js';
import { element } from './tables.js';

// SECTION 01 — Build the collapsible sidebar groups
export function connectAdminNavigation(main) {
  const sidebar = document.querySelector('#finance-sidebar');
  const nav = sidebar.querySelector('nav');
  const mobileToggle = document.querySelector('#finance-nav-toggle');
  const backdrop = document.querySelector('.nav-backdrop');
  const drawerLayout = window.matchMedia('(max-width: 1020px)');
  let financeSection;
  let lastRoute;

  function makeSummary(label, className, iconName) {
    const summary = element('summary', '', className);
    if (iconName) summary.append(icon(iconName));
    summary.append(document.createTextNode(label), element('span', '', 'chevron'));
    return summary;
  }

  function makeLink(id, title, iconName) {
    const link = element('a', '', iconName ? 'nav-link' : 'nav-link finance-link');
    link.href = '#' + id;
    if (iconName) link.append(icon(iconName));
    link.append(document.createTextNode(title));
    return link;
  }

  workspaceGroups.forEach(group => {
    const section = element('details', '', 'nav-section');
    section.open = true;
    section.append(makeSummary(group.title, 'nav-heading'));
    group.links.forEach(([id, title, iconName]) => {
      if (id !== 'finance') {
        section.append(makeLink(id, title, iconName));
        return;
      }
      financeSection = element('details', '', 'finance-section');
      financeSection.append(makeSummary(title, 'finance-toggle', iconName));
      const links = element('div', '', 'finance-links');
      financeGroups.forEach(({ title: heading, modules }) => {
        links.append(element('p', heading, 'finance-group-title'));
        modules.forEach(([moduleId, , label]) => links.append(makeLink(moduleId, label)));
      });
      financeSection.append(links);
      section.append(financeSection);
    });
    nav.append(section);
  });
  // END SECTION 01 — Build the collapsible sidebar groups

  // SECTION 02 — Mobile drawer, focus, and route selection
  function showDrawer(show, returnFocus = false) {
    const visible = show && drawerLayout.matches;
    sidebar.classList.toggle('is-open', visible);
    backdrop.hidden = !visible;
    main.inert = visible;
    mobileToggle.setAttribute('aria-expanded', String(visible));
    mobileToggle.setAttribute('aria-label', visible ? 'Close navigation' : 'Open navigation');
    if (visible) (nav.querySelector('[aria-current="page"]') ?? nav.querySelector('summary')).focus();
    else if (returnFocus) mobileToggle.focus();
  }

  mobileToggle.addEventListener('click', () => showDrawer(backdrop.hidden));
  backdrop.addEventListener('click', () => showDrawer(false, true));
  drawerLayout.addEventListener('change', () => showDrawer(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !backdrop.hidden) showDrawer(false, true);
  });
  nav.addEventListener('click', event => {
    const link = event.target.closest('.nav-link');
    if (!link) return;
    showDrawer(false);
    if (location.hash === link.hash) main.focus({ preventScroll: true });
  });

  return {
    select(id) {
      const finance = financeModules.has(id);
      if (finance && id !== lastRoute) {
        financeSection.closest('.nav-section').open = true;
        financeSection.open = true;
      }
      const summary = financeSection.querySelector('summary');
      summary.classList.toggle('is-active', finance);
      if (!finance && id !== lastRoute) financeSection.open = false;
      nav.querySelectorAll('.nav-link').forEach(link => {
        if (link.hash === '#' + id) {
          link.setAttribute('aria-current', 'page');
          if (id !== lastRoute) link.closest('.nav-section').open = true;
        } else link.removeAttribute('aria-current');
      });
      lastRoute = id;
    },
    close() { showDrawer(false); }
  };
  // END SECTION 02 — Mobile drawer, focus, and route selection
}

// SECTION 03 — Breadcrumbs, placeholders, and header menus
export function setBreadcrumb(id, title) {
  const breadcrumb = document.querySelector('[data-breadcrumb]');
  const items = [['Admin', '#overview']];
  if (financeModules.has(id)) items.push(['Finance', id === 'fin-01' ? '' : '#fin-01']);
  else if (id !== 'overview') items.push([portalRoutes.get(id).group, '']);
  items.push([title, '']);
  breadcrumb.replaceChildren(...items.map(([label, href], index) => {
    const li = element('li');
    if (index === items.length - 1) li.setAttribute('aria-current', 'page');
    if (href) {
      const link = element('a', label);
      link.href = href;
      li.append(link);
    } else li.textContent = label;
    return li;
  }));
}

export function showPlaceholder(view, route) {
  const panel = element('section', '', 'panel portal-placeholder');
  panel.append(element('h2', 'Not yet available'),
    element('p', route.id === 'overview' ? 'Finance is available in this local preview. Other admin workspaces are planned.'
      : 'This admin workspace is planned.'),
    makeFinanceLink());
  const heading = element('h1', route.title, 'page-intro');
  view.replaceChildren(heading, panel);
}

function makeFinanceLink() {
  const link = element('a', 'Open Financial Overview', 'button button-primary');
  link.href = '#fin-01';
  return link;
}

export function connectHeaderMenus() {
  const menus = [...document.querySelectorAll('.header-menu')];
  menus.forEach(menu => menu.addEventListener('toggle', () => {
    if (menu.open) menus.forEach(other => { if (other !== menu) other.open = false; });
  }));
  document.addEventListener('click', event => {
    menus.forEach(menu => {
      if (!menu.contains(event.target) || event.target.closest('[data-close-menu]')) menu.open = false;
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const openMenu = menus.find(menu => menu.open && menu.contains(document.activeElement));
    if (!openMenu) return;
    openMenu.open = false;
    openMenu.querySelector('summary').focus();
  });
}
// END SECTION 03 — Breadcrumbs, placeholders, and header menus
