/**
 * Morning Routine: shared class counts.
 *
 * This small script keeps each class's counts in a Google Sheet, so the
 * Morning Routine page shows the same counts on every computer.
 *
 * SETUP (about five minutes, once):
 *  1. In Google Drive (your Gmail account works best), make a new blank Google Sheet.
 *     Call it "Morning Routine Data".
 *  2. In that sheet: Extensions → Apps Script. Delete what is there and paste ALL of this file.
 *  3. Change TEACHER_PASSWORD below to your own password, then press Save (the disk icon).
 *  4. Deploy → New deployment → the gear next to "Select type" → Web app.
 *       Description: Morning Routine
 *       Execute as:  Me
 *       Who has access: Anyone
 *     Press Deploy, then Authorise access and allow it (choose your account,
 *     "Advanced" → "Go to … (unsafe)" if Google warns you: it is your own script).
 *  5. Copy the "Web app" link that ends in /exec. Paste it into the Morning Routine page
 *     (⚙ Manage classes → Google connection), or send it to Claude to build into the page.
 *
 * If you change this code later: Deploy → Manage deployments → edit (pencil) →
 * Version: New version → Deploy. The link stays the same.
 *
 * The class passwords are only there to stop children opening the wrong class.
 * They are stored as plain text in the sheet, so don't reuse a real password.
 */

const TEACHER_PASSWORD = 'change-me';

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Classes');
  if (!sh) {
    sh = ss.insertSheet('Classes');
    sh.appendRow(['Class', 'Password', 'Data (do not edit by hand)', 'Last saved']);
    sh.setFrozenRows(1);
    sh.getRange('A1:D1').setFontWeight('bold');
    sh.setColumnWidth(3, 420);
  }
  return sh;
}

function findRow_(sh, name) {
  const names = sh.getRange(1, 1, Math.max(sh.getLastRow(), 1), 1).getValues();
  const want = String(name).trim().toLowerCase();
  for (let i = 1; i < names.length; i++) {
    if (String(names[i][0]).trim().toLowerCase() === want) return i + 1;
  }
  return 0;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  return run_(e.parameter.action, e.parameter);
}

function doPost(e) {
  let body = {};
  try { body = JSON.parse(e.postData.contents || '{}'); } catch (err) {}
  return run_(e.parameter.action, body);
}

function run_(action, p) {
  try {
    const sh = sheet_();
    if (action === 'list') {
      const last = sh.getLastRow();
      const names = last > 1 ? sh.getRange(2, 1, last - 1, 1).getValues().map(r => String(r[0]).trim()).filter(String) : [];
      return out_({ ok: true, classes: names.sort((a, b) => a.localeCompare(b, 'en', { numeric: true })) });
    }

    if (action === 'open' || action === 'save') {
      const row = findRow_(sh, p.name);
      if (!row) return out_({ ok: false, error: 'That class was not found. It may have been removed.' });
      const pass = String(sh.getRange(row, 2).getValue());
      if (pass !== String(p.pass || '')) return out_({ ok: false, error: 'That password is not right. Try again.' });
      if (action === 'open') {
        let data = {};
        try { data = JSON.parse(sh.getRange(row, 3).getValue() || '{}'); } catch (err) {}
        return out_({ ok: true, data: data });
      }
      const lock = LockService.getScriptLock();
      lock.waitLock(10000);
      try {
        sh.getRange(row, 3, 1, 2).setValues([[JSON.stringify(p.data || {}), new Date()]]);
      } finally { lock.releaseLock(); }
      return out_({ ok: true });
    }

    if (action === 'add' || action === 'remove') {
      if (String(p.teacher || '') !== TEACHER_PASSWORD) return out_({ ok: false, error: 'The teacher password is not right.' });
      const name = String(p.name || '').trim();
      if (!name) return out_({ ok: false, error: 'Type a class name.' });
      const row = findRow_(sh, name);
      if (action === 'add') {
        if (row) return out_({ ok: false, error: 'There is already a class called ' + name + '.' });
        sh.appendRow([name, String(p.pass || ''), JSON.stringify(p.data || {}), new Date()]);
      } else if (row) {
        sh.deleteRow(row);
      }
      return out_({ ok: true });
    }

    return out_({ ok: false, error: 'Unknown action.' });
  } catch (err) {
    return out_({ ok: false, error: String(err && err.message || err) });
  }
}
