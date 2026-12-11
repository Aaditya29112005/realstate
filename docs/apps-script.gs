/**
 * Lead receiver for the Godrej Golf Reserve landing page.
 *
 * Setup (5 minutes):
 * 1. Create a Google Sheet. Rename the first tab to "Leads".
 * 2. Extensions > Apps Script. Paste this whole file. Save.
 * 3. Set NOTIFY_EMAIL below (optional, gets an email per lead).
 * 4. Deploy > New deployment > type "Web app".
 *    Execute as: Me.  Who has access: Anyone.
 * 5. Copy the Web app URL and paste it into CONFIG.LEAD_ENDPOINT in index.html.
 */
var NOTIFY_EMAIL = "";   // e.g. "you@yourdomain.com". Leave empty to skip emails.

var HEADERS = ["Timestamp (IST)", "Name", "Mobile", "Email", "Interest", "Trigger",
               "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
               "fbclid", "gclid", "Page"];

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Leads")
          || SpreadsheetApp.getActiveSpreadsheet().insertSheet("Leads");
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    }
    var when = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy HH:mm:ss");
    sh.appendRow([when, d.name, "'" + d.mobile, d.email, d.interest, d.trigger,
                  d.utm_source || "", d.utm_medium || "", d.utm_campaign || "",
                  d.utm_content || "", d.utm_term || "", d.fbclid || "", d.gclid || "",
                  d.page || ""]);
    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, "New lead: " + d.name + " (" + d.interest + ")",
        "Name: " + d.name + "\nMobile: " + d.mobile + "\nEmail: " + d.email +
        "\nInterest: " + d.interest + "\nTrigger: " + d.trigger +
        "\nSource: " + (d.utm_source || "direct") + " / " + (d.utm_campaign || "-"));
    }
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error: " + err);
  }
}
