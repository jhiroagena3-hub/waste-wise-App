// SECTION 01 — Configurable demonstration poll
ECOScan.sampleCommunityPolls = [{
  id: 'demo-poll-collection',
  postType: ECOScan.communityPostTypes.POLL,
  author: 'ECOScan Demo',
  date: 'Sample community poll',
  text: 'A practice poll about organizing a community recycling collection.',
  demoPoll: true,
  poll: {
    question: 'When would you prefer a neighborhood recycling pickup?',
    opensAt: '2026-01-01T00:00:00+08:00',
    closesAt: '2030-12-31T23:59:00+08:00',
    options: [
      { id: 'weekday', label: 'Weekday evening', sampleVotes: 4 },
      { id: 'saturday', label: 'Saturday morning', sampleVotes: 6 },
      { id: 'sunday', label: 'Sunday afternoon', sampleVotes: 2 }
    ]
  },
  supports: 0,
  supported: false,
  comments: []
}];
// END SECTION 01 — Configurable demonstration poll

// SECTION 02 — Schedule and future publisher permission
ECOScan.canPublishOfficialPoll = permissions => permissions?.canPublishPolls === true;

function communityPollWindow(poll, now = Date.now()) {
  const opens = Date.parse(poll.opensAt);
  const closes = Date.parse(poll.closesAt);
  if (!Number.isFinite(opens) || !Number.isFinite(closes) || closes <= opens) return { state: 'Unavailable' };
  if (now < opens) return { state: 'Opens', time: opens };
  if (now >= closes) return { state: 'Closed', time: closes };
  return { state: 'Closes', time: closes, canVote: true };
}
// END SECTION 02 — Schedule and future publisher permission

ECOScan.connectCommunityPolls = function (profile, onChange) {
  // SECTION 03 — Save one answer per poll and profile
  const { createElement, findById } = ECOScan.shared;
  const votes = ECOScan.connectPersonalStorage(profile, 'poll-votes', {});
  const template = findById('community-poll-template');
  let boundaryTimer;

  function readVote(postId) {
    return votes.read()[postId];
  }

  function saveVote(post, answer) {
    const saved = votes.read();
    if (saved[post.id] || !communityPollWindow(post.poll).canVote ||
        !post.poll.options.some(option => option.id === answer)) return false;
    return votes.write({ ...saved, [post.id]: answer });
  }
  // END SECTION 03 — Save one answer per poll and profile

  // SECTION 04 — Render the single-choice poll and results
  function render(post) {
    if (!post.poll?.options?.length) return null;
    const { poll } = post;
    const panel = template.content.firstElementChild.cloneNode(true);
    const field = part => panel.querySelector('[data-poll-' + part + ']');
    const selected = readVote(post.id);
    const schedule = communityPollWindow(poll);
    field('question').textContent = poll.question;
    field('schedule').textContent = schedule.time
      ? schedule.state + ' · ' + new Date(schedule.time).toLocaleString() : schedule.state;
    field('demo').hidden = !post.demoPoll;
    field('demo').textContent = 'Demo poll · Results include sample votes and your local vote.';
    field('vote').hidden = Boolean(selected) || !schedule.canVote;
    const answer = poll.options.find(option => option.id === selected);
    if (answer) field('selection').textContent = 'Your answer: ' + answer.label;

    const counts = poll.options.map(option => {
      const sample = post.demoPoll && Number.isSafeInteger(option.sampleVotes) && option.sampleVotes >= 0 ? option.sampleVotes : 0;
      return sample + Number(option.id === selected);
    });
    const total = counts.reduce((sum, number) => sum + number, 0);
    if (post.demoPoll) field('demo').textContent += ' They represent this demonstration.';
    poll.options.forEach((option, index) => {
      const label = createElement('label');
      const input = createElement('input');
      input.type = 'radio';
      input.name = 'poll-answer';
      input.value = option.id;
      input.required = true;
      input.checked = option.id === selected;
      input.disabled = Boolean(selected) || !schedule.canVote;
      label.append(input, createElement('span', '', option.label));
      field('options').append(label);

      const percentage = total ? Math.round(counts[index] / total * 100) : 0;
      const result = createElement('li', 'small');
      const meter = createElement('meter');
      meter.max = 100;
      meter.value = percentage;
      meter.setAttribute('aria-label', option.label + ': ' + percentage + '%');
      result.append(createElement('span', '', option.label + ' · ' + counts[index] + ' (' + percentage + '%)'), meter);
      field('results').append(result);
    });

    field('form').onsubmit = event => {
      event.preventDefault();
      const answer = new FormData(event.target).get('poll-answer');
      if (saveVote(post, answer)) onChange();
      else if (readVote(post.id) || !communityPollWindow(poll).canVote) onChange();
      else field('feedback').textContent = 'Could not save your vote on this browser.';
    };
    return panel;
  }
  // END SECTION 04 — Render the single-choice poll and results

  // SECTION 05 — Refresh visible polls at opening or closing time
  function refreshAtBoundary(posts) {
    clearTimeout(boundaryTimer);
    const now = Date.now();
    const times = posts.filter(post => post.poll).map(post => communityPollWindow(post.poll, now).time)
      .filter(time => time > now);
    if (times.length) boundaryTimer = setTimeout(onChange, Math.min(Math.min(...times) - now, 2147483647));
  }

  return { render, refreshAtBoundary };
  // END SECTION 05 — Refresh visible polls at opening or closing time
};
