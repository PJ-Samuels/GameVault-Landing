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

// Bump this whenever you change the script. Opening the Web app URL shows it,
// so you can tell whether the live deployment has your latest code.
const VERSION = '2: formatted emails';

function doPost(e, skipLimit) {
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
    if (!skipLimit && tooMany_(data.email)) {
      return reply_({ ok: false, error: 'Too many messages. Please try again later, or email us directly.' });
    }
    if (MailApp.getRemainingDailyQuota() < 1) {
      return reply_({ ok: false, error: 'We cannot take messages right now. Please email us directly.' });
    }

    let subject;
    let email;
    if (data.type === 'discord') {
      subject = '[Discord] Join request from ' + (data.discord || 'unknown');
      email = {
        title: 'Discord join request',
        intro: (data.discord || 'Someone') + ' wants an invite to the Discord server.',
        sections: [
          {
            heading: 'Who',
            rows: [
              ['Discord username', data.discord],
              ['Email', data.email],
            ],
          },
          { heading: 'Where they play', text: data.platforms },
          { heading: 'Message', text: data.message },
        ],
      };
    } else if (data.type === 'contact') {
      subject = '[Contact] ' + (data.topic || 'Message') + ', from ' + (data.name || data.email);
      email = {
        title: 'New contact message',
        intro: (data.name || data.email) + ' sent a message from the Contact page.',
        sections: [
          {
            heading: 'From',
            rows: [
              ['Name', data.name],
              ['Email', data.email],
              ['Topic', data.topic],
            ],
          },
          { heading: 'Message', text: data.message },
        ],
      };
    } else {
      return reply_({ ok: false, error: 'Unknown form.' });
    }
    subject = subject.replace(/[\r\n]+/g, ' ').slice(0, 200);

    MailApp.sendEmail({
      to: TO_EMAIL,
      subject: subject,
      body: plainText_(email),
      htmlBody: html_(email, data.email, subject),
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
  return reply_({ ok: true, message: 'GameVault form endpoint is running.', version: VERSION });
}

// Run this from the editor (select it, press Run) to approve sending email and to
// get a test message in your inbox. It skips the hourly limit, so you can run it
// as often as you like.
function testEmail() {
  const result = doPost({
    postData: {
      contents: JSON.stringify({
        type: 'contact',
        name: 'Test Visitor',
        email: TO_EMAIL,
        // A new time every run, so Gmail shows each test as its own email.
        topic: 'Test ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'h:mm:ss a'),
        message: 'This is a test from the Apps Script editor.\nScript version: ' + VERSION,
      }),
    },
  }, true);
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

// ---- Email layout ----------------------------------------------------------
// Email apps ignore most CSS, so the layout is tables with inline styles.

const BRAND = '#4a64e4';
const NAVY = '#2c3562';

// Fallback for email apps that only show plain text.
function plainText_(email) {
  const parts = [email.title.toUpperCase(), email.intro];
  email.sections.forEach(function (s) {
    const rows = (s.rows || []).filter(function (r) { return r[1]; });
    if (!rows.length && !s.text) return;
    parts.push('== ' + s.heading + ' ==');
    if (rows.length) parts.push(rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n'));
    if (s.text) parts.push(s.text);
  });
  parts.push('--\nSent from the GameVault website. Reply to this email to answer them.');
  return parts.join('\n\n');
}

function html_(email, visitorEmail, subject) {
  const font = "font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;";
  const sections = email.sections
    .map(function (s) {
      const rows = (s.rows || []).filter(function (r) { return r[1]; });
      if (!rows.length && !s.text) return '';
      let inner = '';
      if (rows.length) {
        inner +=
          '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' +
          rows
            .map(function (r) {
              const value = r[0] === 'Email'
                ? '<a href="mailto:' + esc_(r[1]) + '" style="color:' + BRAND + ';text-decoration:none;">' + esc_(r[1]) + '</a>'
                : esc_(r[1]);
              return (
                '<tr>' +
                '<td style="' + font + 'padding:6px 12px 6px 0;width:140px;color:#76747b;font-size:13px;vertical-align:top;">' + esc_(r[0]) + '</td>' +
                '<td style="' + font + 'padding:6px 0;color:#1d1c1f;font-size:15px;font-weight:600;vertical-align:top;">' + value + '</td>' +
                '</tr>'
              );
            })
            .join('') +
          '</table>';
      }
      if (s.text) {
        inner +=
          '<div style="' + font + 'background:#f4f5fb;border-left:3px solid ' + BRAND + ';border-radius:6px;' +
          'padding:14px 16px;color:#1d1c1f;font-size:15px;line-height:1.55;white-space:pre-wrap;">' +
          esc_(s.text) + '</div>';
      }
      return (
        '<tr><td style="padding:0 28px 22px;">' +
        '<div style="' + font + 'font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;' +
        'color:' + BRAND + ';padding-bottom:8px;margin-bottom:10px;border-bottom:1px solid #e6e7ef;">' +
        esc_(s.heading) + '</div>' + inner + '</td></tr>'
      );
    })
    .join('');

  const replyHref = 'mailto:' + encodeURIComponent(visitorEmail) + '?subject=' + encodeURIComponent('Re: ' + subject);
  const sent = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "EEE, MMM d, yyyy 'at' h:mm a z");

  return (
    '<!DOCTYPE html><html><body style="margin:0;padding:0;background:#eceef4;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eceef4;padding:24px 12px;">' +
    '<tr><td align="center">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">' +
    // Header bar
    '<tr><td style="background:' + NAVY + ';padding:18px 28px;">' +
    '<span style="' + font + 'color:#ffffff;font-size:16px;font-weight:700;letter-spacing:0.3px;">GameVault</span>' +
    '<span style="' + font + 'color:#acb6ff;font-size:13px;"> &nbsp;·&nbsp; Website</span>' +
    '</td></tr>' +
    // Title
    '<tr><td style="padding:26px 28px 20px;">' +
    '<div style="' + font + 'font-size:22px;font-weight:700;color:#1d1c1f;margin-bottom:6px;">' + esc_(email.title) + '</div>' +
    '<div style="' + font + 'font-size:14px;color:#76747b;">' + esc_(email.intro) + '</div>' +
    '</td></tr>' +
    sections +
    // Reply button
    '<tr><td style="padding:4px 28px 28px;">' +
    '<a href="' + replyHref + '" style="' + font + 'display:inline-block;background:' + BRAND + ';color:#ffffff;' +
    'font-size:14px;font-weight:600;text-decoration:none;padding:11px 20px;border-radius:8px;">Reply to ' + esc_(visitorEmail) + '</a>' +
    '</td></tr>' +
    // Footer
    '<tr><td style="' + font + 'background:#f7f7fa;padding:14px 28px;font-size:12px;color:#9a98a1;">' +
    'Sent from the GameVault website on ' + esc_(sent) + '. Pressing Reply also answers them.' +
    '</td></tr>' +
    '</table></td></tr></table></body></html>'
  );
}

function esc_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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
