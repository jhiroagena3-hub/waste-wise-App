// SECTION 02 — Content-specific facts and links
ECOScan.communityContent.push({
  type: ECOScan.communityPostTypes.COLLECTION,
  sample: { ...collection_announcementSample, postType: ECOScan.communityPostTypes.COLLECTION },
  render(post, { fact, action, relation, page, map, slot }) {
    fact('Collection date and time', ECOScan.communityDate(post.at));
    fact('Service area', post.area);
    fact('Accepted waste', post.categories);
    fact('Instructions', post.instructions);
    fact('Organizer', post.organizer);
    fact('Schedule update', post.scheduleNote);
    map();
    page('Open Updates', 'updates');
  }
});
// END SECTION 02 — Content-specific facts and links

// SECTION 03 — Future collection updates from a trusted event source
ECOScan.notifyCollectionScheduleChanged = function (post, event) {
  if (!event?.id || !event.occurredAt || !event.message || !post?.id) return;
  ECOScan.emitLocalNotification({
    id: 'collection:' + post.id + ':' + event.id, occurredAt: event.occurredAt,
    category: 'announcement', title: 'Collection schedule updated', message: event.message,
    target: { postId: post.id }
  });
};
// END SECTION 03 — Future collection updates from a trusted event source
