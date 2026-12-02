// SECTION 02 — Content-specific facts and links
ECOScan.communityContent.push({
  type: ECOScan.communityPostTypes.BEFORE_AFTER,
  sample: { ...before_afterSample, postType: ECOScan.communityPostTypes.BEFORE_AFTER },
  render(post, { fact, action, relation, page, map, slot }) {
    if (post.beforePhoto || post.afterPhoto) {
      const comparison = document.createElement('div');
      comparison.className = 'content-comparison';
      for (const [label, source] of [['Before', post.beforePhoto], ['After', post.afterPhoto]]) {
        if (!source) continue;
        const figure = document.createElement('figure');
        const image = document.createElement('img');
        image.src = source;
        image.alt = label + ' illustration';
        figure.append(image, ECOScan.shared.createElement('figcaption', '', label));
        comparison.append(figure);
      }
      slot.append(comparison);
    }
    fact('Cleanup location', post.location);
    fact('Completed', ECOScan.communityDate(post.completedAt));
    fact('Waste collected', post.wasteCollected);
    fact('Volunteers', post.volunteers);
    fact('Duration', post.duration);
    fact('Resolution summary', post.summary);
    relation('View Original Report', post.reportId);
    relation('Related cleanup', post.cleanupId);
  }
});
// END SECTION 02 — Content-specific facts and links
