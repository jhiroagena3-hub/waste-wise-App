ECOScan.connectCommunityFeedFilters = function (filters, onChange) {
  // SECTION 01 — Filter settings and controls
  const { communityPostTypes, getCommunityPostType } = ECOScan;
  const supportedPostTypes = new Set(Object.values(communityPostTypes));
  const defaultFilter = 'all';
  const emptyMessages = {
    all: 'No posts yet.',
    nearby: 'No nearby posts found within this distance.',
    reports: 'No reports match this status.',
    cleanups: 'No cleanup posts yet.',
    campaigns: 'No campaign posts yet.'
  };

  const filterBar = filters.querySelector('.feed-filter-bar');
  const buttons = filterBar.querySelectorAll('[data-feed-filter]');
  const nearbyOptions = filters.querySelector('#nearby-report-filter');
  const reportOptions = filters.querySelector('[data-report-status-options]');
  const reportStatus = reportOptions.querySelector('#report-filter');
  let activeFilter = defaultFilter;

  const nearbyFilter = ECOScan.connectNearbyFilter(nearbyOptions, () => {
    if (activeFilter === 'nearby') onChange();
  });
  // END SECTION 01 — Filter settings and controls

  // SECTION 02 — Active filter and visible options
  function showFilter(filter) {
    activeFilter = filter;
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.feedFilter === activeFilter));
    });
    nearbyOptions.hidden = activeFilter !== 'nearby';
    reportOptions.hidden = activeFilter !== 'reports';
  }

  buttons.forEach(button => {
    button.addEventListener('focus', () => {
      // Scroll only the filter bar if keyboard focus reaches a clipped button.
      const bar = filterBar.getBoundingClientRect();
      const focused = button.getBoundingClientRect();
      if (focused.left < bar.left) filterBar.scrollLeft += focused.left - bar.left - 4;
      else if (focused.right > bar.right) filterBar.scrollLeft += focused.right - bar.right + 4;
    });
    button.addEventListener('click', () => {
      if (activeFilter === button.dataset.feedFilter) return;
      showFilter(button.dataset.feedFilter);
      onChange();
    });
  });

  reportStatus.addEventListener('change', onChange);
  showFilter(defaultFilter);
  // END SECTION 02 — Active filter and visible options

  // SECTION 03 — Match posts and explain empty results
  function matches(post) {
    const postType = getCommunityPostType(post);
    if (!supportedPostTypes.has(postType)) return false;

    switch (activeFilter) {
      case 'nearby':
        const point = ECOScan.communityCoordinates(post);
        return Boolean(point && nearbyFilter.matches(point));
      case 'reports':
        return postType === communityPostTypes.REPORT &&
          (reportStatus.value === 'all' || post.status === reportStatus.value);
      case 'cleanups':
        return postType === communityPostTypes.CLEANUP;
      case 'campaigns':
        return postType === communityPostTypes.CAMPAIGN;
      default:
        return true;
    }
  }

  function emptyMessage() {
    if (activeFilter === 'nearby' && !nearbyFilter.isActive()) return emptyMessages.all;
    return emptyMessages[activeFilter];
  }
  // END SECTION 03 — Match posts and explain empty results

  // SECTION 04 — Show a newly published report in All posts
  function resetAfterPublish() {
    showFilter(defaultFilter);
    reportStatus.value = 'all';
    nearbyFilter.reset();
    onChange();
  }

  function showAllPosts() {
    if (activeFilter === defaultFilter) return;
    showFilter(defaultFilter);
    onChange();
  }

  return { matches, emptyMessage, resetAfterPublish, showAllPosts };
  // END SECTION 04 — Show a newly published report in All posts
};
