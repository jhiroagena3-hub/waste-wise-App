import { financeModules, portalRoutes } from './module-list.js';
import { addIcons } from './icons.js';
import { connectModuleTable, element } from './tables.js';
import { connectDemoControls } from './demo-controls.js';
import { connectAdminNavigation, connectHeaderMenus, setBreadcrumb, showPlaceholder } from './admin-navigation.js';

// SECTION 01 — Shared workspace and route state
const main = document.querySelector('#finance-main');
const view = document.querySelector('#finance-view');
const moduleStyles = document.createElement('style');
document.head.append(moduleStyles);
let routeNumber = 0;
let disconnectModule;
const navigation = connectAdminNavigation(main);
connectHeaderMenus();
addIcons(document);
document.querySelector('.brand').addEventListener('click', navigation.close);

async function readFragment(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error('Unable to load an interface file.');
  return response.text();
}
// END SECTION 01 — Shared workspace and route state

// SECTION 02 — Keep the existing module routes and direct report links
async function showRoute(focus = false) {
  const [id, viewKey] = location.hash.slice(1).toLowerCase().split('/');
  if (id === 'finance') {
    history.replaceState(null, '', '#fin-01');
    return showRoute(focus);
  }
  const route = financeModules.get(id) ?? portalRoutes.get(id) ?? financeModules.get('fin-01');
  if (route.id !== id) history.replaceState(null, '', '#' + route.id);
  const request = ++routeNumber;
  view.setAttribute('aria-busy', 'true');
  navigation.close();
  navigation.select(route.id);
  setBreadcrumb(route.id, route.title);

  try {
    if (route.directory) {
      const directory = '../modules/' + route.directory + '/';
      const pagePath = new URL(directory, import.meta.url);
      const [markup, styles, module] = await Promise.all([
        readFragment(new URL('module.html', pagePath)),
        readFragment(new URL('module.css', pagePath)),
        import(directory + 'module.js')
      ]);
      const tableMarkup = module.views ? await readFragment(new URL('table.html', import.meta.url)) : null;
      if (request !== routeNumber) return;

      disconnectModule?.();
      disconnectModule = undefined;
      // The checked-in stylesheet is ready before measuring the chart or its panels.
      moduleStyles.textContent = styles;
      // Only checked-in HTML templates are inserted. Record values use textContent.
      view.innerHTML = markup;
      if (module.views) {
        view.querySelector('[data-table-slot]').innerHTML = tableMarkup;
        connectModuleTable(view, module.views, viewKey);
      } else {
        disconnectModule = module.connect(view);
      }
      addIcons(view);
    } else {
      disconnectModule?.();
      disconnectModule = undefined;
      moduleStyles.textContent = '';
      showPlaceholder(view, route);
    }
    document.title = route.title + ' | Wastewise Admin';
    main.scrollTop = 0;
    if (focus) main.focus({ preventScroll: true });
  } catch {
    if (request === routeNumber) {
      disconnectModule?.();
      disconnectModule = undefined;
      view.replaceChildren(element('p', 'This workspace could not load. Open it through Live Server and refresh.', 'empty-state'));
    }
  } finally {
    if (request === routeNumber) view.setAttribute('aria-busy', 'false');
  }
}

window.addEventListener('hashchange', () => showRoute(true));
connectDemoControls(document.querySelector('[data-demo-controls]'), () => showRoute());
showRoute();
// END SECTION 02 — Keep the existing module routes and direct report links
