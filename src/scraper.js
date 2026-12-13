/** Reads announcements from the CE KMITL website API. */

/**
 * Returns the newest announcements, newest first.
 * @return {{id: string, title: string, category: string, typeId: number, url: string, date: string}[]}
 */
function fetchAnnouncements() {
  const data = fetchJson(CONFIG.API_URL);
  const categoryById = buildCategoryMap(data.TYPE);

  return data.ANNOUNCE
    .filter(raw => raw.NOTICE === 0)
    .sort((a, b) => b.ANNOUNCE_ID - a.ANNOUNCE_ID)
    .slice(0, CONFIG.MAX_FETCH_ITEMS)
    .map(raw => toAnnouncement(raw, categoryById));
}

function buildCategoryMap(types) {
  return Object.fromEntries(types.map(type => [type.ID, type.T_TYPE]));
}

function toAnnouncement(raw, categoryById) {
  const id = String(raw.ANNOUNCE_ID);
  return {
    id,
    title: raw.ANNOUNCE_TOPIC.trim(),
    category: categoryById[raw.ANNOUNCE_TYPE] || CONFIG.DEFAULT_CATEGORY,
    typeId: raw.ANNOUNCE_TYPE,
    url: `${CONFIG.WEB_BASE_URL}/Detail?AnnounceId=${id}`,
    date: raw.ANNOUNCE_TIME,
  };
}

/**
 * Fetches the announcement body as short Discord markdown.
 * Returns '' on failure so that one bad detail page never blocks the notification.
 */
function fetchAnnouncementDescription(item) {
  try {
    const detail = fetchJson(`${CONFIG.DETAIL_API_URL}/${item.id}`);
    const text = htmlToDiscordMarkdown(detail.ANNOUNCE_DATA || '');
    return truncateDescription(text, item.url);
  } catch (err) {
    Logger.log(`Warning: could not fetch detail for announcement ${item.id} (${err.message})`);
    return '';
  }
}

/** Cuts long text, closes an unfinished **bold** marker, and adds a "read more" link. */
function truncateDescription(text, url) {
  if (text.length <= CONFIG.MAX_DESCRIPTION_LENGTH) {
    return text;
  }
  let truncated = text.slice(0, CONFIG.MAX_DESCRIPTION_LENGTH).trim();
  const boldMarkerCount = (truncated.match(/\*\*/g) || []).length;
  if (boldMarkerCount % 2 !== 0) {
    truncated += '**';
  }
  return `${truncated}...\n\n[${CONFIG.EMBED.READ_MORE_LABEL}](${url})`;
}

/** Converts the basic HTML used in announcements into Discord markdown. */
function htmlToDiscordMarkdown(html) {
  return html
    .replace(/<\s*\/?\s*(strong|b)\s*>/gi, '**')
    .replace(/<\s*li\s*>/gi, '\n• ')
    .replace(/<\s*br\s*\/?\s*>/gi, '\n')
    .replace(/<\/\s*(p|div|ul|ol|h[1-6])\s*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&') // must be last, or "&amp;lt;" would become "<"
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
