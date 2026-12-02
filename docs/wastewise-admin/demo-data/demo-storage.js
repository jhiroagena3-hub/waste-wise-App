import { demoKey } from './demo-config.js';
import { seedDemo } from './demo-seeder.js';
import { validateDemo } from './demo-validator.js';

// SECTION 01 — Read only the finance demo storage key
let dataset = null;
let integrity = null;
let message = '';

export function demoState() {
  return { dataset, integrity, message };
}

export function restoreDemo() {
  dataset = null;
  integrity = null;
  message = '';
  try {
    const stored = localStorage.getItem(demoKey);
    if (!stored) return demoState();
    const candidate = JSON.parse(stored);
    integrity = validateDemo(candidate);
    if (integrity.passed) dataset = candidate;
    else message = 'Saved demo records failed validation. Reset the demo to restore the original dataset.';
  } catch {
    integrity = { passed: false, checks: [{ label: 'Saved demo records are readable', passed: false }] };
    message = 'Could not read saved demo records. Check browser storage or reset the demo.';
  }
  return demoState();
}
// END SECTION 01 — Read only the finance demo storage key

// SECTION 02 — Load, restore the seed, or remove only demo records
export function loadDemo(reset = false) {
  message = '';
  if (!reset && dataset) {
    message = 'Demo data is already loaded.';
    return demoState();
  }

  try {
    const candidate = seedDemo();
    const result = validateDemo(candidate);
    if (!result.passed) {
      if (!dataset) integrity = result;
      message = 'The new dataset failed validation. The saved demo was kept.';
      return demoState();
    }
    localStorage.setItem(demoKey, JSON.stringify(candidate));
    dataset = candidate;
    integrity = result;
    message = reset ? 'Demo data reset to the original records.' : 'Demo data loaded.';
  } catch {
    message = 'Could not save the demo dataset. Check available browser storage.';
  }
  return demoState();
}

export function clearDemo() {
  try {
    localStorage.removeItem(demoKey);
    dataset = null;
    integrity = null;
    message = 'Demo data cleared.';
  } catch {
    message = 'Could not clear the finance demo. Check browser storage.';
  }
  return demoState();
}
// END SECTION 02 — Load, restore the seed, or remove only demo records
