import { demoKey } from '../demo-data/demo-config.js';
import { clearDemo, demoState, loadDemo, restoreDemo } from '../demo-data/demo-storage.js';
import { element } from './tables.js';

// SECTION 01 — Remember first launch independently from the records
// The dataset keeps its V1 key. This small marker prevents reloading it after Clear.
const lifecycleKey = demoKey + ':initialized';

function firstLaunch() {
  try { return !localStorage.getItem(lifecycleKey); }
  catch { return false; }
}

function rememberInitialization() {
  try { localStorage.setItem(lifecycleKey, 'yes'); return true; }
  catch { return false; }
}
// END SECTION 01 — Remember first launch independently from the records

// SECTION 02 — Demo menu, confirmations, and actual integrity results
export function connectDemoControls(menu, onChange) {
  const status = menu.querySelector('[data-demo-message]');
  const announcement = document.querySelector('[data-demo-announcement]');
  const summary = menu.querySelector('[data-integrity-summary]');
  const dialog = document.querySelector('[data-validation-dialog]');
  const resultButton = menu.querySelector('[data-demo-results]');
  const actionButtons = menu.querySelectorAll('[data-demo-load], [data-demo-reset], [data-demo-clear]');
  let busy = false;

  function render(state = demoState()) {
    const failed = state.integrity?.passed === false || /^(Could not|The new dataset failed)/.test(state.message);
    menu.dataset.state = failed ? 'error' : state.dataset ? 'loaded' : 'empty';
    const message = state.message || (state.dataset ? 'Fictional records · September–November 2026' : 'No demo records loaded.');
    status.textContent = message;
    announcement.textContent = message;
    const passed = state.integrity?.checks.filter(check => check.passed).length;
    summary.textContent = state.integrity
      ? (state.integrity.passed ? 'Passed' : 'Failed') + ' · ' + passed + '/' + state.integrity.checks.length + ' checks'
      : 'No validation results';
    resultButton.disabled = !state.integrity;
  }

  function run(message, action) {
    if (busy) return;
    busy = true;
    menu.dataset.state = 'loading';
    status.textContent = announcement.textContent = message;
    actionButtons.forEach(button => { button.disabled = true; });
    // Let the loading message paint before generating and checking the demo.
    requestAnimationFrame(() => setTimeout(() => {
      const next = action();
      busy = false;
      actionButtons.forEach(button => { button.disabled = false; });
      render(next);
      onChange();
    }, 0));
  }

  function load(reset) {
    return () => {
      const next = loadDemo(reset);
      if (next.dataset) rememberInitialization();
      return next;
    };
  }

  menu.querySelector('[data-demo-load]').addEventListener('click', () => run('Loading demo records…', load(false)));
  menu.querySelector('[data-demo-reset]').addEventListener('click', () => {
    if (window.confirm('Replace the finance demo with the original fictional records?')) run('Resetting demo records…', load(true));
  });
  menu.querySelector('[data-demo-clear]').addEventListener('click', () => {
    if (!window.confirm('Clear the fictional finance records from this browser?')) return;
    run('Clearing demo records…', () => {
      if (!rememberInitialization()) return { ...demoState(), message: 'Could not remember the cleared state. Existing records were kept.' };
      return clearDemo();
    });
  });

  resultButton.addEventListener('click', () => {
    const { integrity } = demoState();
    if (!integrity) return;
    dialog.querySelector('[data-validation-summary]').textContent = summary.textContent;
    dialog.querySelector('[data-validation-list]').replaceChildren(...integrity.checks.map(check =>
      element('li', (check.passed ? 'Pass — ' : 'Fail — ') + check.label, check.passed ? 'validation-pass' : 'validation-fail')
    ));
    menu.open = false;
    dialog.showModal();
  });
  dialog.addEventListener('close', () => menu.querySelector('summary').focus());

  window.addEventListener('storage', event => {
    if (event.key === demoKey || event.key === null) {
      render(restoreDemo());
      onChange();
    }
  });

  const restored = restoreDemo();
  render(restored);
  if (restored.dataset || restored.integrity) rememberInitialization();
  else if (firstLaunch()) run('Loading the finance demo for the first time…', load(false));
}
// END SECTION 02 — Demo menu, confirmations, and actual integrity results
