# Phase 04 personal experience

Open `ecoscan-starter/index.html` through VS Code Live Server. Use the avatar in the header for personal pages and the bell for notifications. The Community Feed keeps its five primary filters.

For HTML edits, run `node ecoscan-starter/build.js` from the project root, then refresh. For CSS or JavaScript edits, save and refresh.

## 01 — Saved Posts

Files are under `modules/02-community/saved-posts/`.

| File and sections | Where to edit |
| --- | --- |
| `saved-posts.html`, 01–02 | Page heading, the All saved, Reports, Cleanups, Campaigns, and Others filters, and the results container. |
| `saved-posts.css`, 01–02 | Bookmark icon, selected styling, and compact personal post rows. |
| `saved-posts.js`, 01–03 | Storage of unique post IDs, the bookmark label, filter rules, and empty or unavailable rows. |
| `modules/02-community/post-card/post-card.html` and `post-card.js`, 06 and JS 08 | The shared bookmark control and compact link to the original post. |

Save a post from its card. Refresh, then open **Saved Posts** from the avatar menu. Open the original, try the category filters, and choose **Unsave** to remove a bookmark. Unavailable records appear under All saved and can be removed. Saved records contain only IDs and belong to the current browser profile.

## 02 — Community Polls

Files are under `modules/02-community/community-polls/`.

| File and sections | Where to edit |
| --- | --- |
| `community-polls.html`, 01 | Poll question, choices, vote button, and results placement. |
| `community-polls.css`, 01 | Choice spacing, panel styling, and result meters. |
| `community-polls.js`, 01–02 | Example question, choice IDs and labels, dates with an explicit time zone, sample counts, and the future publisher permission. |
| `community-polls.js`, 03–05 | Single local vote, results, and the automatic schedule refresh. |

In **All posts**, open the **Demo poll**. Select one answer and vote. Refresh to check that the chosen answer and results remain. Voting closes at the configured time. Use an isolated browser profile to test again without clearing your usual data. The demo combines clearly labeled sample counts with the current profile's single vote. The future official publishing rule requires `canPublishPolls`. There is no official publisher or shared vote service in this phase.

## 03 — Volunteer Profile

Files are under `shared/volunteer-profile/`.

| File and sections | Where to edit |
| --- | --- |
| `volunteer-profile.html`, 01–03 | Profile fields, contribution labels, and activity sections. |
| `volunteer-profile.css`, 01–02 | Picture and form styling, and participation layout. |
| `volunteer-profile.js`, 01–04 | Picture limits, editable details, actual report and cleanup counts, activity history, and shortcuts. |
| `modules/07-cleanups/cleanups.js`, 02 and 04 | Local cleanup registration events and the activity data the profile reads. |

Open **My Profile** from the avatar, save a name, optional biography, and optional picture, then refresh. Report totals use assigned report ownership. Active registration uses the existing local cleanup record. New successful registrations and cancellations add dated participation entries. Existing undated registrations still count as active when applicable. The creation date appears when it was recorded. Editing this page updates the local header profile and preserves existing report authors.

The optional `readVerifiedActivity` reader supports future authenticated attendance counts, hours, and achievement labels. The current app leaves verified contributions empty. A cleanup registration does not confirm attendance.

## 04 — Notifications

Files are under `shared/notifications/`.

| File and sections | Where to edit |
| --- | --- |
| `notifications.html`, 01–02 | Bell, unread badge, panel, and filter labels. |
| `notifications.css`, 01–03 | Header styling and desktop and phone panel positioning. |
| `notifications.js`, 01–04 | Eight category icons and labels, unique event IDs, read state, relative times, links, and filters. |

Submit a waste report, save a comment, or register for a cleanup, then open the bell. Try **Unread**, individual **Mark as read**, **Open**, and **Mark all as read**. Refresh to check read-state persistence. Links for unavailable items show a message. The app also records a local cleanup cancellation when that action succeeds.

A future integration can call `ECOScan.emitLocalNotification` with a stable event ID, category, title, time, and a post or page target. Categories for followed report updates, upcoming activities, campaigns, recognition, and announcements are ready for future sources. The app currently generates notices for actual local actions. Email, push, scheduled reminders, and shared delivery require later services.

## 05 — Personal Navigation

Files are under `shared/personal-navigation/`.

| File and sections | Where to edit |
| --- | --- |
| `personal-navigation.html`, 01–02 | Avatar trigger and the five shortcut labels. |
| `personal-navigation.css`, 01–02 | Profile trigger, shortcut panel, and narrow-screen layout. |
| `personal-navigation.js`, 01–03 | Current display name and picture, shortcut destinations, and Escape or click-outside behavior. |

Check **My Profile**, **My Reports**, **Saved Posts**, **Following Reports**, and **My Volunteer Activities** from the header. The profile and bell panels close when you switch between them.

## Local data and test notes

`shared/personal-storage.js`, Section 01, keeps Saved Posts, poll votes, profile details, cleanup history, and notifications partitioned by the existing local profile ID. It uses the existing storage helper. The new keys use the `ecoscan-starter-` prefix followed by `saved-posts`, `poll-votes`, `volunteer-profile`, `cleanup-activity`, `local-report-profile-created-at`, and `in-app-notifications`. Existing report, follow, registration, and profile ID keys retain their previous format.

Browser checks exercised all ten saveable types using test records, voting and schedule changes, saved profile data and actual statistics, local notification sources and read states, and all header shortcuts. The existing report composer, Nearby distances, GPS, OpenStreetMap, reactions, comments, and sharing were also checked.
