// SECTION 01 — Store preferences separately for each local profile
ECOScan.connectPersonalStorage = function (profile, key, emptyValue) {
  const { readStoredData, writeStoredData } = ECOScan.shared;

  function readProfiles() {
    return readStoredData(key, {});
  }

  function read() {
    const id = profile.readId();
    return id ? readProfiles()[id] ?? emptyValue : emptyValue;
  }

  function write(value) {
    const id = profile.getOrCreateId();
    return Boolean(id && writeStoredData(key, { ...readProfiles(), [id]: value }));
  }

  return { read, write };
};
// END SECTION 01 — Store preferences separately for each local profile
