/**
 * Global settings.
 * Webhook URLs are secrets and live in Script Properties, not in this file.
 */
const CONFIG = {
  API_URL: 'https://www.ce.kmitl.ac.th/api/announcement',
  DETAIL_API_URL: 'https://www.ce.kmitl.ac.th/api/announcement/detail',
  WEB_BASE_URL: 'https://www.ce.kmitl.ac.th/Announcement',

  MAX_FETCH_ITEMS: 10,          // latest announcements checked on each run
  MAX_STORED_IDS: 30,           // sent IDs remembered to avoid duplicates
  MAX_DESCRIPTION_LENGTH: 350,  // characters of announcement body shown in Discord
  MAX_ERROR_LENGTH: 1500,       // characters of an error message sent to Discord

  SEND_DELAY_MS: 1000,          // pause between Discord messages
  RATE_LIMIT_RETRY_MS: 2000,    // wait before retrying after HTTP 429

  STORAGE_KEY: 'SENT_ANNOUNCE_IDS',
  PROPERTY_KEYS: {
    WEBHOOK_URL: 'DISCORD_WEBHOOK_URL',
    ERROR_WEBHOOK_URL: 'ERROR_WEBHOOK_URL',
  },

  BOT_NAME: 'CE KMITL Notifier',
  EMBED: {
    THUMBNAIL_URL: 'https://admin.curriculum.kmitl.ac.th/api/media/file/%E0%B8%84%E0%B8%AD%E0%B8%A1-2.png',
    BANNER_URL: 'https://i.ibb.co/fY5r5gTH/CE-KMITL-Banner-Text.png',
    FOOTER_TEXT: 'CE KMITL Announcement',
    CATEGORY_LABEL: 'หมวดหมู่',
    READ_MORE_LABEL: 'อ่านเพิ่มเติม',
  },
  DEFAULT_CATEGORY: '-',

  // Embed side-bar color for each ANNOUNCE_TYPE
  TYPE_COLORS: {
    1: 0xe67e22, // รายวิชา (orange)
    2: 0x9b59b6, // โปรเจค (purple)
    3: 0x3498db, // ฝึกงานและสหกิจ (blue)
    4: 0xf1c40f, // ทุนการศึกษา (yellow)
    5: 0x2ecc71, // รับสมัครงาน (green)
    6: 0x95a5a6, // ทั่วไป (gray)
  },
  DEFAULT_COLOR: 0x95a5a6,
  ERROR_COLOR: 0xe74c3c,
};
