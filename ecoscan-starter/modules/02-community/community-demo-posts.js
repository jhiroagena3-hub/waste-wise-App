(function () {
  // SECTION 01 — Fictional waste report examples
  // The map pins and generated photos are illustrative. They do not record real incidents.
  const photos = {
    mixed: 'assets/demo-reports/mixed-waste.jpg',
    recyclable: 'assets/demo-reports/recyclables.jpg',
    food: 'assets/demo-reports/food-waste.jpg'
  };

  const examples = [
    {
      id: 'demo-report-01', title: 'Litter beside a walkway', location: 'Manila',
      latitude: 14.581, longitude: 120.978, type: 'Mixed waste', status: 'Reported', photo: photos.mixed,
      text: 'Loose packaging and a few trash bags are blocking part of the pedestrian path in this sample scenario.'
    },
    {
      id: 'demo-report-02', title: 'Bottles and cans near a loading bay', location: 'Pasay',
      latitude: 14.537, longitude: 120.995, type: 'Recyclables', status: 'Under review', photo: photos.recyclable,
      text: 'Empty bottles, cans, and cardboard were set aside. A demo collection crew is checking where to pick them up.'
    },
    {
      id: 'demo-report-03', title: 'Food scraps awaiting collection', location: 'Makati',
      latitude: 14.553, longitude: 121.026, type: 'Food waste', status: 'Reported', photo: photos.food,
      text: 'The sample report shows vegetable trimmings and fruit peels left beside a collection container.'
    },
    {
      id: 'demo-report-04', title: 'Recyclables cleared from a bench area', location: 'Mandaluyong',
      latitude: 14.583, longitude: 121.036, type: 'Recyclables', status: 'Resolved', photo: photos.recyclable,
      text: 'In this example, volunteers separated bottles and cans for collection. The image illustrates the debris before removal.'
    },
    {
      id: 'demo-report-05', title: 'Mixed waste at a roadside corner', location: 'San Juan',
      latitude: 14.602, longitude: 121.036, type: 'Mixed waste', status: 'Under review', photo: photos.mixed,
      text: 'A fictional cleanup team is reviewing a pile of bagged household waste and loose wrappers.'
    },
    {
      id: 'demo-report-06', title: 'Organic waste sorted for pickup', location: 'Quezon City',
      latitude: 14.651, longitude: 121.049, type: 'Food waste', status: 'Resolved', photo: photos.food,
      text: 'This sample follows a food-waste report through collection. The photo represents the original scraps.'
    },
    {
      id: 'demo-report-07', title: 'Cardboard and bottles left outdoors', location: 'Pasig',
      latitude: 14.575, longitude: 121.085, type: 'Recyclables', status: 'Reported', photo: photos.recyclable,
      text: 'The demo reporter marked an area where cardboard, drink bottles, and cans need to be collected.'
    },
    {
      id: 'demo-report-08', title: 'Bagged rubbish cleared from a path', location: 'Taguig',
      latitude: 14.524, longitude: 121.053, type: 'Mixed waste', status: 'Resolved', photo: photos.mixed,
      text: 'The fictional cleanup has finished. The photo illustrates the litter that prompted the report.'
    },
    {
      id: 'demo-report-09', title: 'Food waste beside a pickup point', location: 'Marikina',
      latitude: 14.633, longitude: 121.096, type: 'Food waste', status: 'Under review', photo: photos.food,
      text: 'The sample report flags loose fruit and vegetable scraps for review before the next collection.'
    },
    {
      id: 'demo-report-10', title: 'Litter near a neighborhood footpath', location: 'Parañaque',
      latitude: 14.479, longitude: 121.010, type: 'Mixed waste', status: 'Reported', photo: photos.mixed,
      text: 'The fictional reporter noticed loose wrappers and household bags beside the footpath during a walk.'
    }
  ];
  // END SECTION 01 — Fictional waste report examples

  // SECTION 02 — Convert the examples into feed records
  ECOScan.communityDemoPosts = examples.map(({ location, latitude, longitude, ...example }) => ({
    ...example,
    postType: ECOScan.communityPostTypes.REPORT,
    author: 'ECOScan Demo',
    date: 'Sample report',
    location: 'Demo location · ' + location,
    wasteLocation: { latitude, longitude },
    supports: 0,
    supported: false,
    comments: []
  }));
  // END SECTION 02 — Convert the examples into feed records
})();
