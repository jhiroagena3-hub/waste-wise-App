// SECTION 02 — Content-specific facts and links
ECOScan.communityContent.push({
  type: ECOScan.communityPostTypes.WASTE_RECOVERY,
  sample: { ...waste_recoverySample, postType: ECOScan.communityPostTypes.WASTE_RECOVERY },
  render(post, { fact, action, relation, page, map, slot }) {
    fact('Source', post.source);
    fact('Waste category', post.category);
    fact('Waste received', post.received);
    fact('Recoverable materials', post.recoverable);
    fact('Recovered oil', post.recoveredOil);
    fact('Recovered organic material', post.recoveredOrganic);
    fact('Final product', post.product);
    fact('Processing date', ECOScan.communityDate(post.processedAt));
    fact('Environmental impact', post.impact);
    relation('Related cleanup', post.cleanupId);
    relation('Related campaign', post.campaignId);
    relation('Related report', post.reportId);
    page('Open Impact Monitoring', 'impact');
  }
});
// END SECTION 02 — Content-specific facts and links
