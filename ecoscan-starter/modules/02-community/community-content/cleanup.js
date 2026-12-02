// SECTION 02 — Content-specific facts and links
ECOScan.communityContent.push({
  type: ECOScan.communityPostTypes.CLEANUP,
  sample: { ...cleanupSample, postType: ECOScan.communityPostTypes.CLEANUP },
  render(post, { fact, action, relation, page, map, slot }) {
    fact('Organizer', post.organizer);
    fact('Starts', ECOScan.communityDate(post.startsAt));
    fact('Ends', ECOScan.communityDate(post.endsAt));
    fact('Meeting point', post.location);
    fact('Registration deadline', ECOScan.communityDate(post.deadline));
    const registration = ECOScan.cleanupRegistration;
    const linked = registration?.activityId === post.id;
    if (Number.isInteger(post.capacity)) fact('Volunteer capacity', post.capacity);
    if (linked) {
      const count = Number(registration.isRegistered());
      fact('Local registrations', count);
      if (Number.isInteger(post.capacity)) fact('Available local slots', Math.max(0, post.capacity - count));
      const button = action(count ? 'Cancel Registration' : 'Join Cleanup', registration.toggle);
      button.disabled = !count && !registration.canJoin();
    }
    map();
    page('Open Community Cleanups', 'cleanups');
    relation('Related report', post.reportId);
  }
});
// END SECTION 02 — Content-specific facts and links

// SECTION 03 — Shared cleanup timing and status
ECOScan.cleanupActivityStatus = function (activity, now = Date.now()) {
  if (activity.status === 'Cancelled' || activity.status === 'Completed') return activity.status;
  if (now >= Date.parse(activity.endsAt)) return 'Completed';
  if (now >= Date.parse(activity.startsAt)) return 'Ongoing';
  return 'Upcoming';
};
// END SECTION 03 — Shared cleanup timing and status
