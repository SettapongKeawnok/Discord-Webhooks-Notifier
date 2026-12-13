# CE KMITL Announcement → Discord Notifier

A Google Apps Script bot that watches the announcement board of the Department of Computer Engineering, KMITL, and posts each new announcement to a Discord channel as a rich embed.

## How it works

1. A time-driven trigger runs `checkAndNotify()` every few minutes.
2. The script reads the department's announcement API and takes the 10 newest announcements.
3. It compares their IDs with the IDs already sent, which are stored in Script Properties.
4. For each new announcement, oldest first, it fetches the body, converts the HTML to Discord markdown, and shortens it with a "read more" link. It then sends an embed colored by category.
5. If anything fails, the error is posted to an optional error webhook.

On the very first run it only records the current announcements, so the channel isn't flooded with old posts.

## Project structure

```
src/
  main.js      Trigger entry point and the main notify flow
  scraper.js   Announcement API, HTML → Discord markdown, truncation
  discord.js   Embed building and webhook posting (retries once on 429)
  storage.js   Sent-ID history in Script Properties
  http.js      Shared helpers for Script Properties and JSON fetching
  config.js    URLs, limits, colors and embed settings
  test.js      Manual test helpers to run from the editor
```

## Setup

1. Install [clasp](https://github.com/google/clasp) and log in with `clasp login`.
2. Copy `.clasp.example.json` to `.clasp.json` and set your own `scriptId` (Apps Script editor → Project Settings → IDs). Or run `clasp create` to make a new project. Then run `clasp push`.
   `.clasp.json` is git-ignored, so your script ID is not published.
3. In **Project Settings → Script Properties**, add:
   - `DISCORD_WEBHOOK_URL` (required): the channel that receives announcements
   - `ERROR_WEBHOOK_URL` (optional): a channel for error reports
4. Run `testFetchAnnouncements` to check the API, then `testDiscordWebhook` to check the embed.
5. Add a **time-driven trigger** for `checkAndNotify` (for example, every 10 minutes).

## Configuration

Edit `src/config.js` to change how many announcements are checked, how many sent IDs are kept, the description length, the delay between messages, and the embed colors and images.
