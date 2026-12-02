ECOScan.startCleanups = function (profile) {
  // SECTION 01 — Registration button labels
  const { findById, readStoredData, writeStoredData, showNotification, connectDemoForm } = ECOScan.shared;
  const joinLabel = 'Join cleanup (demo)';
  const cancelLabel = 'Cancel registration (demo)';
  // END SECTION 01 — Registration button labels

  // SECTION 02 — Join and cancel registration
  const joinButton = findById('join-cleanup');
  let joined = readStoredData('joined', false);
  const activity = ECOScan.connectPersonalStorage(profile, 'cleanup-activity', []);

  const activityPost = ECOScan.communityContent.find(component => component.type === ECOScan.communityPostTypes.CLEANUP).sample;
  findById('cleanup-activity-title').textContent = activityPost.title;
  findById('cleanup-activity-schedule').textContent = [activityPost.location, ECOScan.communityDate(activityPost.startsAt)].join(' · ');
  function canJoin() {
    return activityPost.capacity > 0 && Date.now() < Date.parse(activityPost.deadline)
      && ECOScan.cleanupActivityStatus(activityPost) === 'Upcoming';
  }

  function updateJoinButton() {
    joinButton.disabled = !joined && !canJoin();
    joinButton.textContent = joined ? cancelLabel : joinLabel;
  }

  function toggle() {
    if (!joined && !canJoin()) return;
    const next = !joined;
    const stored = writeStoredData('joined', next);
    if (!stored) { showNotification('Could not save the cleanup registration.'); return; }
    joined = next;
    updateJoinButton();
    if (stored) {
      const entry = {
        id: 'cleanup-registration:' + Date.now() + ':' + crypto.getRandomValues(new Uint32Array(1))[0],
        registered: joined, occurredAt: new Date().toISOString()
      };
      activity.write([...activity.read(), entry]);
      ECOScan.emitLocalNotification({
        id: entry.id,
        category: 'cleanup-registration', occurredAt: entry.occurredAt,
        title: joined ? 'Cleanup registration saved' : 'Cleanup registration canceled',
        message: 'Your local registration was updated.',
        target: { pageId: 'cleanups' }
      });
    }
    showNotification(stored ? 'Local registration updated.' : 'Registration updated for this session only.');
    document.dispatchEvent(new Event('ecoscan:cleanup-change'));
  }
  joinButton.onclick = toggle;
  updateJoinButton();
  // END SECTION 02 — Join and cancel registration

  // SECTION 03 — Cleanup proposal form
  const proposalForm = document.querySelector('#cleanups .demo-form');
  connectDemoForm(proposalForm);
  // END SECTION 03 — Cleanup proposal form

  // SECTION 04 — Provide the profile with real local activity
  ECOScan.cleanupRegistration = { activityId: activityPost.id, canJoin, toggle, isRegistered: () => joined };
  return { isRegistered: () => joined, getHistory: activity.read };
  // END SECTION 04 — Provide the profile with real local activity
};
