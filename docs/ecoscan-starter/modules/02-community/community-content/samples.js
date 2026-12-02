// SECTION 01 — Labeled Philippine demonstration records
// Stable IDs preserve saved bookmarks and interactions.
const before_afterSample = {
  "demoContent": true,
  "author": "ECOScan Demo",
  "date": "Sample community post",
  "supports": 0,
  "comments": [],
  "id": "demo-content-before-after",
  "title": "Walkway clearing demonstration",
  "text": "An illustrative comparison linked to the original demo waste report.",
  "beforePhoto": "assets/demo-reports/mixed-waste.jpg",
  "afterPhoto": "assets/demo-content/clean-walkway.jpg",
  "location": "Sample walkway · Manila",
  "completedAt": "2026-11-29T11:00:00+08:00",
  "wasteCollected": "18 kg (sample)",
  "volunteers": 6,
  "duration": "2 hours",
  "summary": "Loose waste was removed and recyclables were grouped for collection.",
  "reportId": "demo-report-01"
};
const community_recognitionSample = {
  "demoContent": true,
  "author": "ECOScan Demo",
  "date": "Sample community post",
  "supports": 0,
  "comments": [],
  "id": "demo-content-community-recognition",
  "title": "Recognizing cleanup volunteers",
  "text": "This demonstration recognizes the contribution of volunteers who helped sort material and prepare the collection area.",
  "photo": "assets/demo-reports/mixed-waste.jpg",
  "recipient": "Demo shoreline volunteer group",
  "recipientType": "Organization",
  "recognizedAt": "2026-11-30T09:00:00+08:00",
  "category": "Community participation",
  "cleanupId": "demo-content-cleanup",
  "campaignId": "demo-content-campaign"
};
const cleanupSample = {
  "demoContent": true,
  "author": "ECOScan Demo",
  "date": "Sample community post",
  "supports": 0,
  "comments": [],
  "id": "demo-content-cleanup",
  "title": "Barangay walkway cleanup",
  "text": "A sample volunteer activity to collect and sort litter along a neighborhood walkway.",
  "photo": "assets/demo-reports/mixed-waste.jpg",
  "organizer": "Demo barangay volunteer team",
  "startsAt": "2027-01-16T08:00:00+08:00",
  "endsAt": "2027-01-16T11:00:00+08:00",
  "deadline": "2027-01-15T17:00:00+08:00",
  "location": "Illustrative meeting point · Manila",
  "coordinates": {
    "latitude": 14.59,
    "longitude": 120.99
  },
  "capacity": 20,
  "reportId": "demo-report-01"
};
const collection_announcementSample = {
  "demoContent": true,
  "author": "ECOScan Demo",
  "date": "Sample community post",
  "supports": 0,
  "comments": [],
  "id": "demo-content-collection-announcement",
  "title": "Saturday recyclables collection notice",
  "text": "An illustrative schedule for segregated recyclables.",
  "at": "2027-01-23T09:00:00+08:00",
  "area": "Sample barangay service area · Manila",
  "location": "Illustrative drop-off point · Manila",
  "coordinates": {
    "latitude": 14.59,
    "longitude": 120.99
  },
  "categories": [
    "Clean bottles",
    "Dry cardboard",
    "Aluminium cans"
  ],
  "instructions": "Place each material in a separate labeled bag.",
  "organizer": "Demo barangay collection team",
  "status": "Scheduled",
  "scheduleNote": "Sample schedule. No actual service is announced."
};
const environmental_awarenessSample = {
  "demoContent": true,
  "author": "ECOScan Demo",
  "date": "Sample community post",
  "supports": 0,
  "comments": [],
  "id": "demo-content-environmental-awareness",
  "title": "Sort waste before the barangay collection",
  "text": "Keeping recyclables clean and separating food scraps makes the correct collection stream easier to identify.",
  "photo": "assets/demo-reports/recyclables.jpg",
  "topic": "Proper waste segregation",
  "publisher": "Wastewise demo education team",
  "instructions": [
    "Set up labeled bins for food scraps, recyclables and residual waste.",
    "Empty bottles and keep paper dry.",
    "Check your barangay’s accepted items and pickup schedule."
  ]
};
const machine_deploymentSample = {
  "demoContent": true,
  "author": "ECOScan Demo",
  "date": "Sample community post",
  "supports": 0,
  "comments": [],
  "id": "demo-content-machine-deployment",
  "title": "ECOScan SmartSort concept deployment",
  "text": "Illustrative concept placement for separated recyclables. Photo is a generated concept illustration.",
  "photo": "assets/demo-content/smartsort-concept.jpg",
  "machine": "ECOScan SmartSort",
  "model": "SmartSort",
  "deployedAt": "2026-11-25T09:00:00+08:00",
  "location": "Sample installation point · Quezon City",
  "coordinates": {
    "latitude": 14.65,
    "longitude": 121.04
  },
  "hours": "Sample operating window: 08:00–17:00",
  "categories": [
    "Recyclables"
  ],
  "status": "Demo concept",
  "partner": "Demo community partner"
};
const waste_recoverySample = {
  "demoContent": true,
  "author": "ECOScan Demo",
  "date": "Sample community post",
  "supports": 0,
  "comments": [],
  "id": "demo-content-waste-recovery",
  "title": "From market trimmings to sorted organic material",
  "text": "A sample story about sorting food waste for processing.",
  "photos": [
    "assets/demo-reports/food-waste.jpg"
  ],
  "source": "Illustrative market sorting station",
  "category": "Food waste",
  "received": "12 kg (sample)",
  "recoverable": "Separated fruit and vegetable scraps",
  "recoveredOrganic": "8 kg (sample)",
  "product": "Separated organic feedstock",
  "processedAt": "2026-11-27T09:00:00+08:00",
  "impact": "Recovery, emissions and agricultural benefits have not been measured in this demo.",
  "reportId": "demo-report-06"
};
const campaignSample = {
  "demoContent": true,
  "author": "ECOScan Demo",
  "date": "Sample community post",
  "supports": 0,
  "comments": [],
  "id": "demo-content-campaign",
  "title": "Keep neighborhood waterways clear",
  "text": "An illustrative campaign for cleanup supplies and responsible recycling.",
  "photo": "assets/demo-reports/recyclables.jpg",
  "organizer": "Wastewise demo team",
  "objectives": [
    "Reduce litter near waterways",
    "Sort collected recyclables"
  ],
  "startsAt": "2027-01-10T08:00:00+08:00",
  "endsAt": "2027-02-28T17:00:00+08:00",
  "status": "Upcoming",
  "location": "Sample service area · Manila",
  "coordinates": {
    "latitude": 14.59,
    "longitude": 120.99
  },
  "fundingTarget": 5000,
  "raised": 1250,
  "supporters": 5,
  "cleanupIds": [
    "demo-content-cleanup"
  ],
  "updates": [
    "Demo signup and sorting materials planned."
  ]
};
// END SECTION 01 — Labeled Philippine demonstration records
