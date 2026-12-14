/**
 * GameVault website forms -> email.
 *
 * The Contact page and the "Request to join the Discord" popup post here.
 * Each submission is emailed to TO_EMAIL from your own Gmail, with Reply-To
 * set to the visitor, so pressing Reply in Gmail answers them directly.
 *
 * Deploy: Deploy > New deployment > Web app,
 *   Execute as: Me, Who has access: Anyone.
 * Then paste the Web app URL into FORM_ENDPOINT in src/config.ts.
 */

// Where the emails go (normally the account that owns this script).
const TO_EMAIL = 'gamevaultapp.info@gmail.com';

// Optional: the ID of a Google Sheet to log every submission in (the long id in
// the sheet's URL, between /d/ and /edit). Leave empty to skip logging.
const SHEET_ID = '';

function doPost(e) {
  try {
    const raw = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Keep every value a short, trimmed string.
    const data = {};
    Object.keys(raw).forEach(function (key) {
      data[key] = String(raw[key] == null ? '' : raw[key]).trim().slice(0, 5000);
    });

    // Hidden spam trap: real visitors never fill this in.
    if (data.website) return reply_({ ok: true });

    if (!isEmail_(data.email)) return reply_({ ok: false, error: 'Please enter a valid email.' });

    // Stop one address from flooding the inbox (and using up the daily email quota).
    if (tooMany_(data.email)) {
      return reply_({ ok: false, error: 'Too many messages. Please try again later, or email us directly.' });
    }
    if (MailApp.getRemainingDailyQuota() < 1) {
      return reply_({ ok: false, error: 'We cannot take messages right now. Please email us directly.' });
    }

    let subject;
    let fields;
    if (data.type === 'discord') {
      subject = '[Discord] Join request from ' + (data.discord || 'unknown');
      fields = [
        ['Discord username', data.discord],
        ['Email', data.email],
        ['Where they play', data.platforms],
        ['Message', data.message],
      ];
    } else if (data.type === 'contact') {
      subject = '[Contact] ' + (data.topic || 'Message') + ', from ' + (data.name || data.email);
      fields = [
        ['Name', data.name],
        ['Email', data.email],
        ['Topic', data.topic],
        ['Message', data.message],
      ];
    } else {
      return reply_({ ok: false, error: 'Unknown form.' });
    }

    const body =
      fields
        .filter(function (f) { return f[1]; })
        .map(function (f) { return f[0] + ':\n' + f[1]; })
        .join('\n\n') +
      '\n\n--\nSent from the GameVault website. Reply to this email to answer them.';

    MailApp.sendEmail({
      to: TO_EMAIL,
      subject: subject.replace(/[\r\n]+/g, ' ').slice(0, 200),
      body: body,
      replyTo: data.email,
      name: 'GameVault Website',
    });

    if (SHEET_ID) log_(data);

    return reply_({ ok: true });
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: 'Something went wrong.' });
  }
}

// Opening the Web app URL in a browser shows this, so you can check it is live.
function doGet() {
  return reply_({ ok: true, message: 'GameVault form endpoint is running.' });
}

// Run this once from the editor (select it, press Run) to approve sending email
// and to get a test message in your inbox.
function testEmail() {
  const result = doPost({
    postData: {
      contents: JSON.stringify({
        type: 'contact',
        name: 'Test Visitor',
        email: TO_EMAIL,
        topic: 'General question',
        message: 'This is a test from the Apps Script editor.',
      }),
    },
  });
  console.log(result.getContent());
}

function log_(data) {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Date', 'Form', 'Name / Discord', 'Email', 'Topic / Platforms', 'Message']);
  }
  sheet.appendRow([
    new Date(),
    data.type,
    data.type === 'discord' ? data.discord : data.name,
    data.email,
    data.type === 'discord' ? data.platforms : data.topic,
    data.message,
  ]);
}

// At most MAX_PER_HOUR submissions from one email address in an hour.
const MAX_PER_HOUR = 3;
function tooMany_(email) {
  const cache = CacheService.getScriptCache();
  const key = 'n:' + email.toLowerCase();
  const count = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(count), 60 * 60);
  return count > MAX_PER_HOUR;
}

function isEmail_(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value || '');
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
