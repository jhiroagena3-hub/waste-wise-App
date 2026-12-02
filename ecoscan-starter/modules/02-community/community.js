ECOScan.startCommunity = function (onReportCountChanged, localReportProfile) {
  // SECTION 01 — Report settings
  const { findById, createElement, readStoredData, writeStoredData, showNotification } = ECOScan.shared;
  const { communityPostTypes, getCommunityPostType } = ECOScan;

  // Default name for new reports from this browser.
  const guestName = 'Guest';
  // Link the photo to a confirmed GPS reading only if both timestamps are within one minute.
  const photoGpsWindowMs = 60000;
  // END SECTION 01 — Report settings

  // SECTION 02 — Report draft, photo, and publishing
  const reportForm = findById('report-form');
  const descriptionInput = findById('report-text');
  const wasteType = findById('report-type');
  const defaultWasteType = wasteType.value;
  const formMessage = findById('report-form-message');
  const publishButton = reportForm.querySelector('[type="submit"]');
  const requirements = reportForm.querySelector('[data-report-requirements]');
  const locationPicker = ECOScan.location.connectPicker(findById('waste-location-dialog'), reportForm);
  const attachedPhoto = ECOScan.connectReportPhoto(
    reportForm, findById('report-camera-dialog'), findById('report-photo-dialog'), updatePublishButton
  );
  const reportDialog = ECOScan.connectReportDialog(
    findById('report-dialog'),
    document.querySelectorAll('#feed [data-open-report]'),
    { hasDraft, resetDraft }
  );

  function hasDraft() {
    return Boolean(descriptionInput.value || wasteType.value !== defaultWasteType ||
      attachedPhoto.read() || locationPicker.hasDraft());
  }

  function resetDraft() {
    reportForm.reset();
    locationPicker.reset();
    duplicateWarning.resetReview();
    attachedPhoto.reset();
    formMessage.textContent = '';
  }

  function missingRequirements() {
    const missing = [];
    if (!descriptionInput.value.trim()) missing.push('a description');
    if (!wasteType.value) missing.push('a waste category');
    if (attachedPhoto.read()?.method !== 'in-app-camera') missing.push('an accepted camera photo');
    if (!ECOScan.location.isPoint(locationPicker.readConfirmedPoint()) || !locationPicker.readDescription()) {
      missing.push('a confirmed waste location');
    }
    return missing;
  }

  function updatePublishButton() {
    const missing = missingRequirements();
    publishButton.disabled = missing.length > 0;
    requirements.textContent = missing.length ? 'To publish, add ' + missing.join(', ') + '.' : '';
  }

  descriptionInput.addEventListener('input', updatePublishButton);
  wasteType.addEventListener('change', updatePublishButton);
  reportForm.addEventListener('ecoscan:report-location-confirmation-changed', updatePublishButton);
  reportForm.closest('dialog').addEventListener('close', attachedPhoto.closeCamera);
  updatePublishButton();

  // Ordinary report text can be pasted, but the form never accepts external images.
  function includesFile(data) {
    return data && (data.files?.length || Array.from(data.types).includes('Files'));
  }

  reportForm.addEventListener('paste', event => {
    if (includesFile(event.clipboardData)) event.preventDefault();
  });
  reportForm.addEventListener('dragover', event => {
    if (includesFile(event.dataTransfer)) event.preventDefault();
  });
  reportForm.addEventListener('drop', event => {
    if (includesFile(event.dataTransfer)) event.preventDefault();
  });

  function publishReport(event) {
    event.preventDefault();
    formMessage.textContent = '';
    // Recheck at submit time even if the browser button was enabled or bypassed.
    updatePublishButton();
    if (publishButton.disabled) {
      formMessage.textContent = 'Complete the required fields before publishing.';
      return;
    }
    const { image, ...evidence } = attachedPhoto.read();
    const wasteLocation = locationPicker.readConfirmedPoint();
    evidence.locationReference = 'wasteLocation';
    if (wasteLocation.gpsReading &&
        Math.abs(Date.parse(wasteLocation.gpsReading.capturedAt) - Date.parse(evidence.capturedAt)) <= photoGpsWindowMs) {
      evidence.gpsReadingReference = 'wasteLocation.gpsReading';
    }
    if (!duplicateWarning.canPublish()) return;

    const ownerProfileId = localReportProfile.getOrCreateId();
    if (!ownerProfileId) {
      formMessage.textContent = 'Could not save your local report profile. Your draft is still here.';
      return;
    }

    const progress = ECOScan.reportTracking.createInitialProgress();
    const report = {
      id: 'report-' + new Date(progress.createdAt).getTime(),
      postType: communityPostTypes.REPORT,
      ownerProfileId,
      author: ECOScan.readVolunteerDetails?.().displayName || guestName,
      date: new Date(progress.createdAt).toLocaleString(),
      text: descriptionInput.value.trim(),
      location: locationPicker.readDescription(),
      wasteLocation,
      type: wasteType.value,
      ...progress,
      supports: 0,
      supported: false,
      comments: [],
      photo: image,
      photoEvidence: [evidence]
    };

    // Save before updating the feed so a failed write leaves the draft intact.
    if (!writeStoredData('posts', [report, ...posts])) {
      formMessage.textContent = 'Could not save the report. Browser storage may be full or disabled. Your draft is still here.';
      return;
    }

    posts.unshift(report);
    ECOScan.emitLocalNotification({
      id: report.id + ':reported', category: 'report-status', occurredAt: report.createdAt,
      title: 'Waste report submitted', message: 'Your report was saved on this browser as Reported.',
      target: { postId: report.id }
    });
    resetDraft();
    reportDialog.close();
    feedFilters.resetAfterPublish();
    showNotification('Report published in your local demo.');
  }
  // END SECTION 02 — Report draft, photo, and publishing

  // SECTION 03 — Feed filters and report list
  const reportList = findById('posts');
  const feedFilters = ECOScan.connectCommunityFeedFilters(findById('community-feed-filters'), renderPosts);

  function renderPosts() {
    const visiblePosts = posts.filter(feedFilters.matches);

    reportList.replaceChildren();
    if (!visiblePosts.length) {
      reportList.append(createElement('div', 'panel muted', feedFilters.emptyMessage()));
    }
    visiblePosts.forEach(post => {
      const isWasteReport = getCommunityPostType(post) === communityPostTypes.REPORT;
      const poll = getCommunityPostType(post) === communityPostTypes.POLL ? polls.render(post) : null;
      const component = ECOScan.communityContent.find(item => item.type === getCommunityPostType(post));
      const card = isWasteReport ? renderWasteReportCard(post) :
        renderPostCard(post, poll ? { fillDetails: details => details.append(poll) } : component ? {
          status: component.type === communityPostTypes.CLEANUP && post.startsAt ? ECOScan.cleanupActivityStatus(post) : post.status,
          fillDetails: details => ECOScan.renderCommunityContent(details, post, component, {
            openPost: openReportInFeed, openMap: openLocationViewer,
            hasPost: id => posts.some(item => item.id === id)
          })
        } : undefined);
      card.dataset.postId = post.id;
      if (isWasteReport) card.dataset.reportId = post.id;
      reportList.append(card);
    });
    polls.refreshAtBoundary(visiblePosts);

    // Count local reports independently of the selected feed filter.
    onReportCountChanged(posts.filter(post => localReportProfile.owns(post) &&
      getCommunityPostType(post) === communityPostTypes.REPORT).length);
  }

  function openReportInFeed(reportId) {
    if (findById('feed').hidden) ECOScan.showSection('feed');
    feedFilters.showAllPosts();
    const card = Array.from(reportList.children).find(item => item.dataset.postId === reportId);
    if (!card) {
      showNotification('This post is no longer available.');
      return;
    }
    card.tabIndex = -1;
    card.focus({ preventScroll: true });
    card.scrollIntoView({ block: 'start' });
  }
  // END SECTION 03 — Feed filters and report list

  // SECTION 04 — Connect the shared post card
  const renderPostCard = ECOScan.connectCommunityPostCard(findById('community-post-card'), {
    commentAuthor: guestName,
    attachBookmark: (button, id) => savedPosts.attachBookmark(button, id),
    onSupport: togglePostSupport,
    onSave: savePosts,
    onCommentSaved: post => ECOScan.emitLocalNotification({
      id: post.id + ':comment:' + post.comments.length, category: 'interaction',
      title: 'Comment added', message: 'Your comment was saved on this browser.',
      target: { postId: post.id }
    }),
    onChange: renderPosts
  });
  // Waste reports add their details. Other supported records use the shared card alone.
  const following = ECOScan.connectReportFollowing();
  const openLocationViewer = ECOScan.location.connectViewer(document.querySelector('[data-report-location-viewer]'));

  function viewReportLocation(report) {
    openLocationViewer({
      point: report.wasteLocation,
      label: report.location,
      category: report.type,
      status: report.status
    });
  }

  const renderWasteReportCard = ECOScan.connectWasteReportCard(
    renderPostCard,
    viewReportLocation,
    following
  );
  // END SECTION 04 — Connect the shared post card

  // SECTION 05 — Report data storage
  const existingPosts = readStoredData('posts', []);
  const existingPostIds = new Set(existingPosts.map(post => post.id));
  // Append only missing examples. Keep the saved version if it has comments or reactions.
  ECOScan.activeLocalProfileId = localReportProfile.readId;
  const demoPosts = [...ECOScan.communityDemoPosts, ...ECOScan.sampleCommunityPolls, ...ECOScan.communityContent.map(component => component.sample)];
  const posts = [...existingPosts, ...demoPosts.filter(post => !existingPostIds.has(post.id))];

  function savePosts() {
    const saved = writeStoredData('posts', posts);
    if (!saved) {
      showNotification('Browser storage is unavailable or full. Changes will last only for this session.');
    }
    return saved;
  }

  function togglePostSupport(post) {
    post.supported = !post.supported;
    post.supports = (post.supports ?? 0) + (post.supported ? 1 : -1);
    const saved = savePosts();
    renderPosts();
    return saved;
  }
  // END SECTION 05 — Report data storage

  // SECTION 06 — Start the Community Feed
  const polls = ECOScan.connectCommunityPolls(localReportProfile, renderPosts);
  const savedPosts = ECOScan.connectSavedPosts(localReportProfile, {
    getPosts: () => posts,
    openPost: openReportInFeed
  });
  function getWasteReports() {
    return posts.filter(post => getCommunityPostType(post) === communityPostTypes.REPORT);
  }
  ECOScan.connectMyReports(findById('my-reports-dialog'), findById('open-my-reports'), {
    getReports: getWasteReports,
    owns: localReportProfile.owns,
    openReport: openReportInFeed,
    viewLocation: viewReportLocation
  });
  const duplicateWarning = ECOScan.connectDuplicateWarning(findById('duplicate-warning-dialog'), {
    form: reportForm,
    category: wasteType,
    picker: locationPicker,
    getReports: getWasteReports,
    follow: following,
    support: togglePostSupport,
    openReport: reportId => {
      reportDialog.close();
      openReportInFeed(reportId);
      showNotification('Your draft is still in Create report.');
    }
  });
  document.addEventListener('ecoscan:cleanup-change', renderPosts);
  reportForm.onsubmit = publishReport;
  renderPosts();

  return {
    getWasteReports,
    getPosts: () => posts,
    openPost: openReportInFeed,
    followedIds: following.getIds,
    openMyReports: () => {
      if (findById('feed').hidden) ECOScan.showSection('feed');
      const button = findById('open-my-reports');
      button.focus();
      button.click();
    }
  };
  // END SECTION 06 — Start the Community Feed
};
