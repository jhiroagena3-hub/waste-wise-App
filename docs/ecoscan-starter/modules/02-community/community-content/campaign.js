// SECTION 02 — Content-specific facts and links
ECOScan.communityContent.push({
  type: ECOScan.communityPostTypes.CAMPAIGN,
  sample: { ...campaignSample, postType: ECOScan.communityPostTypes.CAMPAIGN },
  render(post, { fact, action, relation, page, map, slot }) {
    fact('Organizer', post.organizer);
    fact('Objectives', post.objectives);
    fact('Start', ECOScan.communityDate(post.startsAt));
    fact('End', ECOScan.communityDate(post.endsAt));
    const peso = number => new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(number);
    if (Number.isFinite(post.fundingTarget) && post.fundingTarget > 0) {
      fact('Funding target', peso(post.fundingTarget));
      if (Number.isFinite(post.raised) && post.raised >= 0) {
        fact('Amount raised', peso(post.raised));
        const meter = document.createElement('progress');
        meter.className = 'content-progress';
        meter.max = post.fundingTarget;
        meter.value = post.raised;
        meter.setAttribute('aria-label', 'Funding progress: ' + Math.round(post.raised / post.fundingTarget * 100) + '%');
        slot.append(meter);
      }
    }
    fact('Supporters', post.supporters);
    fact('Campaign updates', post.updates);
    (post.cleanupIds || []).forEach((id, index) => relation('Related cleanup ' + (index + 1), id));
    map();
    action('View Campaign', () => ECOScan.openCampaignFunding(post));
    action('Support Campaign', () => {
      if (post.fundingTarget > 0) ECOScan.openCampaignFunding(post, true);
      else ECOScan.showSection('cleanups');
    });
  }
});
// END SECTION 02 — Content-specific facts and links
