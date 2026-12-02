// SECTION 02 — Content-specific facts and links
ECOScan.communityContent.push({
  type: ECOScan.communityPostTypes.AWARENESS,
  sample: { ...environmental_awarenessSample, postType: ECOScan.communityPostTypes.AWARENESS },
  render(post, { fact, action, relation, page, map, slot }) {
    fact('Topic', post.topic);
    fact('Publisher', post.publisher);
    const list = document.createElement('ol');
    list.className = 'content-instructions';
    (post.instructions || []).forEach(step => list.append(ECOScan.shared.createElement('li', '', step)));
    if (list.childElementCount) slot.append(list);
    (post.references || []).forEach(reference => {
      if (!/^https?:\/\//i.test(reference.url)) return;
      const link = ECOScan.shared.createElement('a', 'content-reference', reference.label || reference.url);
      link.href = reference.url; link.rel = 'noopener noreferrer'; link.target = '_blank';
      slot.append(link);
    });
  }
});
// END SECTION 02 — Content-specific facts and links
