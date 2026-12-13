/** Manual helpers to run from the Apps Script editor. */

/** Sends a fake announcement to the real webhook to check the embed layout. */
function testDiscordWebhook() {
  const mockItem = {
    id: '9999',
    title: '[TEST] ทดสอบระบบแจ้งเตือนประกาศภาควิชาฯ',
    category: 'รับสมัครงาน',
    typeId: 5, // try 1-6 to check each embed color
    url: CONFIG.WEB_BASE_URL,
    date: new Date().toISOString(),
    description: '**ตัวอย่างเนื้อหา**\n• รายการที่ 1\n• รายการที่ 2',
  };

  sendAnnouncementToDiscord(mockItem);
  Logger.log('✅ Test message sent to Discord.');
}

/** Logs the latest announcements without sending anything or changing stored IDs. */
function testFetchAnnouncements() {
  const announcements = fetchAnnouncements();
  Logger.log(JSON.stringify(announcements, null, 2));
}
