// SECTION 01 — Start navigation
ECOScan.startNavigation(ECOScan.dashboard.startingSectionId);
// END SECTION 01 — Start navigation

// SECTION 02 — Start interactive modules
// Connect the Community Feed and Impact here, so neither needs to know how the other works.
const localProfile = ECOScan.connectLocalReportProfile();
const cleanups = ECOScan.startCleanups(localProfile);
const community = ECOScan.startCommunity(ECOScan.updateLocalReportCount, localProfile);
ECOScan.startMachines();
ECOScan.startLocator();
ECOScan.startFunding();
// END SECTION 02 — Start interactive modules

// SECTION 03 — Connect the local personal features
const volunteerProfile = ECOScan.connectVolunteerProfile(localProfile, community, cleanups);
ECOScan.connectNotifications(localProfile, community);
ECOScan.connectPersonalNavigation(community, volunteerProfile);
// END SECTION 03 — Connect the local personal features
