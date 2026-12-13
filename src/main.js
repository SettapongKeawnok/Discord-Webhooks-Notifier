/**
 * Entry point for the time-driven trigger.
 * Keep this function name: the trigger in Apps Script points to it.
 */
function checkAndNotify() {
  try {
    notifyNewAnnouncements();
  } catch (err) {
    Logger.log(`Error: ${err.message}`);
    sendErrorToDiscord(err.stack || err.message);
  }
}

function notifyNewAnnouncements() {
  const announcements = fetchAnnouncements();
  const sentIds = getSentIds();

  // First run: remember what already exists instead of flooding the channel.
  if (sentIds.length === 0) {
    const initialIds = announcements.map(item => item.id);
    saveSentIds(initialIds);
    Logger.log(`First run: initialized ${initialIds.length} IDs.`);
    return;
  }

  // Oldest first, so Discord shows them in the order they were posted.
  const newItems = announcements
    .filter(item => !sentIds.includes(item.id))
    .reverse();

  if (newItems.length === 0) {
    Logger.log('No new announcements.');
    return;
  }

  for (const item of newItems) {
    sendAnnouncementToDiscord({ ...item, description: fetchAnnouncementDescription(item) });
    sentIds.push(item.id);
    saveSentIds(sentIds); // save after every send, so a later failure cannot cause re-sends
    Utilities.sleep(CONFIG.SEND_DELAY_MS);
  }

  Logger.log(`Sent ${newItems.length} new announcement(s).`);
}
