/** Sends messages to Discord webhooks. */

function sendAnnouncementToDiscord(item) {
  const webhookUrl = getScriptProperty(CONFIG.PROPERTY_KEYS.WEBHOOK_URL);
  if (!webhookUrl) {
    throw new Error(`Missing script property ${CONFIG.PROPERTY_KEYS.WEBHOOK_URL}`);
  }
  postToWebhook(webhookUrl, buildAnnouncementPayload(item));
}

function buildAnnouncementPayload(item) {
  return {
    username: CONFIG.BOT_NAME,
    embeds: [
      {
        title: item.title,
        url: item.url,
        description: item.description || '',
        color: CONFIG.TYPE_COLORS[item.typeId] || CONFIG.DEFAULT_COLOR,
        thumbnail: { url: CONFIG.EMBED.THUMBNAIL_URL },
        image: { url: CONFIG.EMBED.BANNER_URL },
        fields: [{ name: CONFIG.EMBED.CATEGORY_LABEL, value: item.category, inline: true }],
        footer: { text: CONFIG.EMBED.FOOTER_TEXT },
        timestamp: item.date,
      },
    ],
  };
}

/**
 * Reports an error to the optional error webhook.
 * Never throws: it runs inside the main error handler.
 */
function sendErrorToDiscord(errorMessage) {
  const webhookUrl = getScriptProperty(CONFIG.PROPERTY_KEYS.ERROR_WEBHOOK_URL);
  if (!webhookUrl) return;

  const payload = {
    username: `${CONFIG.BOT_NAME} (Error)`,
    embeds: [
      {
        title: '⚠️ Script Execution Error',
        description: '```' + String(errorMessage).slice(0, CONFIG.MAX_ERROR_LENGTH) + '```',
        color: CONFIG.ERROR_COLOR,
        timestamp: new Date().toISOString(),
      },
    ],
  };

  try {
    postToWebhook(webhookUrl, payload);
  } catch (err) {
    Logger.log(`Could not report error to Discord: ${err.message}`);
  }
}

/** POSTs JSON to a webhook, retrying once on rate limit (HTTP 429). */
function postToWebhook(url, payload) {
  const options = {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  };

  let response = UrlFetchApp.fetch(url, options);
  if (response.getResponseCode() === 429) {
    Utilities.sleep(CONFIG.RATE_LIMIT_RETRY_MS);
    response = UrlFetchApp.fetch(url, options);
  }

  const status = response.getResponseCode();
  if (status >= 400) {
    throw new Error(`Discord error ${status}: ${response.getContentText()}`);
  }
}
