/** Small wrappers around Apps Script services shared by the other files. */

function getScriptProperty(key) {
  return PropertiesService.getScriptProperties().getProperty(key);
}

function setScriptProperty(key, value) {
  PropertiesService.getScriptProperties().setProperty(key, value);
}

/** GET a URL and parse the JSON body. Throws on any non-200 response. */
function fetchJson(url) {
  const response = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  const status = response.getResponseCode();
  if (status !== 200) {
    throw new Error(`HTTP ${status} from ${url}`);
  }
  return JSON.parse(response.getContentText());
}
