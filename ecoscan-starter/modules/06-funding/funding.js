// SECTION 01 — Funding pledge form
ECOScan.startFunding = function () {
  const pledgeForm = document.querySelector('#funding .demo-form');
  ECOScan.shared.connectDemoForm(pledgeForm);

  // SECTION 02 — Open a campaign from its existing feed record
  ECOScan.openCampaignFunding = function (campaign, focusPledge = false) {
    const { findById } = ECOScan.shared;
    const campaignTitle = findById('funding-campaign-title');
    campaignTitle.textContent = campaign.title;
    findById('funding-campaign-description').textContent = campaign.text;
    const reference = pledgeForm.elements.campaignId;
    reference.disabled = false;
    reference.defaultValue = campaign.id;
    reference.value = campaign.id;
    pledgeForm.hidden = !(campaign.fundingTarget > 0);
    ECOScan.showSection('funding');
    if (focusPledge && !pledgeForm.hidden) pledgeForm.querySelector('select').focus();
    else campaignTitle.focus();
  };
  // END SECTION 02 — Open a campaign from its existing feed record
};
// END SECTION 01 — Funding pledge form
