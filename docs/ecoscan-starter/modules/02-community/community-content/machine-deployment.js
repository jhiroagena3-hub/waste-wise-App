// SECTION 02 — Content-specific facts and links
ECOScan.communityContent.push({
  type: ECOScan.communityPostTypes.MACHINE_DEPLOYMENT,
  sample: { ...machine_deploymentSample, postType: ECOScan.communityPostTypes.MACHINE_DEPLOYMENT },
  render(post, { fact, action, relation, page, map, slot }) {
    fact('Machine', post.machine);
    fact('Model', post.model);
    fact('Deployment date', ECOScan.communityDate(post.deployedAt));
    fact('Installation location', post.location);
    fact('Operating hours', post.hours);
    fact('Supported waste', post.categories);
    fact('Partner', post.partner);
    map();
    action('View Machine Details', () => ECOScan.openMachineConcept(post.model));
    page('Open Bin Locator', 'bins');
  }
});
// END SECTION 02 — Content-specific facts and links
