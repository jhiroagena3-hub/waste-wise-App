window.ECOScan = {};

(function () {
  // SECTION 01 — Shared settings
  // Keep this prefix so the app can read data saved by the original version.
  const storagePrefix = 'ecoscan-starter-';
  const notificationDurationMs = 4500;
  // END SECTION 01 — Shared settings

  // SECTION 02 — Page elements
  function findById(id) {
    return document.getElementById(id);
  }

  // Use textContent so user input is shown as text, even if it contains HTML tags.
  function createElement(tagName, className, text) {
    const node = document.createElement(tagName);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  // END SECTION 02 — Page elements

  // SECTION 03 — Browser storage
  function readStoredData(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(storagePrefix + key)) ?? fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeStoredData(key, value) {
    try {
      localStorage.setItem(storagePrefix + key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }
  // END SECTION 03 — Browser storage

  // SECTION 04 — Feedback popup
  let notificationTimer;
  function showNotification(message) {
    const popup = findById('toast');
    popup.textContent = message;
    popup.hidden = false;
    clearTimeout(notificationTimer);
    notificationTimer = setTimeout(() => { popup.hidden = true; }, notificationDurationMs);
  }
  // END SECTION 04 — Feedback popup

  // SECTION 05 — Local demo forms
  function connectDemoForm(form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const savedRequests = readStoredData('requests', []);
      const fields = Array.from(form.querySelectorAll('input, textarea, select')).filter(field => !field.disabled).map(field => ({
        label: field.closest('label')?.firstChild.textContent.trim() || 'Field',
        value: field.value
      }));

      savedRequests.push({ kind: form.dataset.kind, fields, date: new Date().toISOString() });
      if (writeStoredData('requests', savedRequests)) {
        form.reset();
        showNotification(form.dataset.kind + ' saved locally. Nothing was sent.');
      } else {
        showNotification('Unable to save. Browser storage may be disabled or full.');
      }
    });
  }
  // END SECTION 05 — Local demo forms

  // SECTION 06 — Functions available to modules
  ECOScan.shared = {
    findById, createElement, readStoredData, writeStoredData, showNotification, connectDemoForm
  };
  // END SECTION 06 — Functions available to modules
})();
