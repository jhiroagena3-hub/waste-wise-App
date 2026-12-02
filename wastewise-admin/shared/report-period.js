import { defaultPeriod, timeZone } from '../demo-data/demo-config.js';

// SECTION 01 — Shared reporting dates
let selectedPeriod = { ...defaultPeriod };
export const readPeriod = () => selectedPeriod;
const dateLabel = new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium', timeZone });

export function connectPeriod(form, onChange) {
  const start = form.elements.startDate;
  const end = form.elements.endDate;
  const feedback = form.querySelector('[data-period-feedback]');
  start.value = selectedPeriod.from;
  end.value = selectedPeriod.to;

  function showPeriod() {
    const { from, to } = selectedPeriod;
    const label = value => dateLabel.format(new Date(value + 'T00:00:00+08:00'));
    feedback.classList.remove('is-error');
    if (from && to) feedback.textContent = label(from) + ' to ' + label(to);
    else if (from) feedback.textContent = 'From ' + label(from) + ' · balances through latest demo day';
    else if (to) feedback.textContent = 'Through ' + label(to);
    else feedback.textContent = 'All demo dates';
    onChange(selectedPeriod);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (start.value && end.value && start.value > end.value) {
      feedback.classList.add('is-error');
      feedback.textContent = 'The end date must be on or after the start date.';
      end.focus();
      return;
    }
    apply({ from: start.value, to: end.value });
  });
  form.querySelector('[data-period-clear]').addEventListener('click', () => {
    apply({ from: '', to: '' });
  });
  function apply(period) {
    selectedPeriod = { ...period };
    start.value = period.from;
    end.value = period.to;
    showPeriod();
  }

  showPeriod();
  return { apply };
}
// END SECTION 01 — Shared reporting dates
