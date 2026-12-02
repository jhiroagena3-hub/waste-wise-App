// SECTION 01 — Approved feed post types
// These are saved values. Keep them stable if the visible labels change.
ECOScan.communityPostTypes = Object.freeze({
  REPORT: 'waste-report',                     // CT-01
  CLEANUP: 'cleanup',                         // CT-02
  CAMPAIGN: 'campaign',                       // CT-03
  BEFORE_AFTER: 'before-after',               // CT-04
  MACHINE_DEPLOYMENT: 'machine-deployment',   // CT-05
  WASTE_RECOVERY: 'waste-recovery',           // CT-06
  AWARENESS: 'environmental-awareness',       // CT-07
  COLLECTION: 'collection-announcement',      // CT-08
  RECOGNITION: 'community-recognition',        // CT-09
  POLL: 'poll'                                // CT-10
});
// END SECTION 01 — Approved feed post types

// SECTION 02 — Read older reports without rewriting them
ECOScan.getCommunityPostType = function (post) {
  return post.postType ?? ECOScan.communityPostTypes.REPORT;
};
// END SECTION 02 — Read older reports without rewriting them
