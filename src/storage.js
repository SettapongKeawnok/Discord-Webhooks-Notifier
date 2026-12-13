/** Remembers which announcement IDs were already sent. */

function getSentIds() {
  const raw = getScriptProperty(CONFIG.STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

/** Saves only the most recent CONFIG.MAX_STORED_IDS IDs. */
function saveSentIds(ids) {
  const recentIds = ids.slice(-CONFIG.MAX_STORED_IDS);
  setScriptProperty(CONFIG.STORAGE_KEY, JSON.stringify(recentIds));
}
