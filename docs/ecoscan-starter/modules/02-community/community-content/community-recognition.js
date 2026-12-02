// SECTION 02 — Content-specific facts and links
ECOScan.communityContent.push({
  type: ECOScan.communityPostTypes.RECOGNITION,
  sample: { ...community_recognitionSample, postType: ECOScan.communityPostTypes.RECOGNITION },
  render(post, { fact, action, relation, page, map, slot }) {
    fact('Recipient', post.recipient);
    fact('Recipient type', post.recipientType);
    fact('Recognized on', ECOScan.communityDate(post.recognizedAt));
    fact('Recognition category', post.category);
    if (!post.demoContent && post.verifiedContributions?.source) {
      fact('Verification source', post.verifiedContributions.source);
      fact('Verified contributions', post.verifiedContributions.summary);
    }
    relation('Related cleanup', post.cleanupId);
    relation('Related campaign', post.campaignId);
    if (post.recipientProfileId && post.recipientProfileId === ECOScan.activeLocalProfileId?.()) {
      page('Open volunteer profile', 'volunteer-profile');
    }
  }
});
// END SECTION 02 — Content-specific facts and links
