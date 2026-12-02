// SECTION 01 — Machine inquiry form
ECOScan.startMachines = function () {
  const inquiryForm = document.querySelector('#machines .demo-form');
  ECOScan.shared.connectDemoForm(inquiryForm);

  // SECTION 02 — Open the equipment concept referenced by a feed post
  ECOScan.openMachineConcept = function (model) {
    ECOScan.showSection('machines');
    const card = [...document.querySelectorAll('[data-machine-model]')].find(item => item.dataset.machineModel === model);
    if (!card) return;
    const selection = inquiryForm.querySelector('select');
    const option = [...selection.options].find(item => item.textContent.trim() === model);
    if (option) selection.value = option.value;
    card.focus();
  };
  // END SECTION 02 — Open the equipment concept referenced by a feed post
};
// END SECTION 01 — Machine inquiry form
