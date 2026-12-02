# Phase 02 Community Content

Open `ecoscan-starter/index.html` with Live Server and choose **All posts**. The demo posts appear alongside saved feed records. **Cleanups** and **Campaigns** show their respective post types. **Nearby** uses valid saved map points and the existing distance options. Set a browser test position near latitude 14.59, longitude 120.99 to try 1 km and 20 km.

Edit the eight labeled sample objects in `samples.js`, Section 01. Keep existing IDs stable so bookmarks, comments, and relationships still point to the same post. A browser that has saved a demo record keeps its saved version. Use a fresh browser profile to preview sample changes without clearing your normal data. Demo dates use Philippine time. Generated images and sample statistics illustrate the prototype.

| Deliverable | Independent editing file | What to check |
| --- | --- | --- |
| P2-01 Cleanup | `cleanup.js`, Sections 02–03 | Join or cancel the linked activity and check the same state on Community Cleanups. Registrations use the existing local boolean and actual local notification. Edit capacity, date, deadline, organizer and location in the sample. |
| P2-02 Campaign | `campaign.js`, Section 02 | View the campaign, inspect the funding meter, or open the local pledge form. A saved pledge carries the originating campaign ID. A campaign without a target hides the pledge form. |
| P2-03 Before & After | `before-after.js`, Section 02 | Check photo pairing, supplied cleanup facts, and the original report link. The two photos are illustrations. |
| P2-04 Machine Deployment | `machine-deployment.js`, Section 02 | Open the individual map and the catalog entry. Set the model to SmartSort, BioRecover, or BioDecomp to link to the corresponding inquiry option. |
| P2-05 Waste Recovery | `waste-recovery.js`, Section 02 | Add only available measurements and reference existing report, cleanup, or campaign IDs. Missing recovery fields stay hidden. |
| P2-06 Environmental Awareness | `environmental-awareness.js`, Section 02 | Edit the topic, instructions, publisher, and optional HTTP(S) references. |
| P2-07 Collection Announcement | `collection-announcement.js`, Sections 02–03 | Edit the dates, service area, accepted waste, instructions, and status. The supported display labels include Scheduled, Ongoing, Completed, Postponed, and Cancelled. The notification hook accepts an actual supplied schedule-change event with a stable ID and timestamp. |
| P2-08 Community Recognition | `community-recognition.js`, Section 02 | Edit recipient, contribution, and related record IDs. A profile button appears only when the recipient profile ID matches the available local profile. Verified contribution details require supplied source data. |

`content.js`, Sections 01–03, connects the content types to the shared card, facts, dates, relationships, and map viewer. `content.css`, Section 01, styles the facts and side-by-side comparison. The existing card owns bookmarks, comments, reactions, and sharing. Relationship buttons appear only if the original ID exists. For HTML edits, run `node ecoscan-starter/build.js` from the project root, then refresh.

## Current local boundaries

- The existing cleanup page manages one demonstration activity and one registration for this browser. Attendance, shared participant totals, and organizer controls require a backend.
- Campaign amounts and supporters shown in demo data are illustrative. Pledges save locally. They do not affect raised totals or move money.
- Machine status is supplied by post data. Device telemetry, verified recovery measurements, official publisher workflows, schedule-event delivery, and authoritative volunteer verification require trusted data sources.
