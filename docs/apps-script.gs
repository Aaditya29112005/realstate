/**
 * Lead receiver for the Godrej Golf Reserve landing page.
 * Saves every form submission as a new row in the Google Sheet below.
 * Deploy as Web app: Execute as "Me", access "Anyone".
 */
var SHEET_ID = "1gsbyHks6w3EnOKqt_gfCEF0PR1R6dbq6FvabY7Xk62I";
var NOTIFY_EMAIL = "";   // optional: an email address to get an alert for each lead

var HEADERS = ["Timestamp (IST)", "Name", "Mobile", "Email", "Interest", "Trigger",
               "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
               "fbclid", "gclid", "Page"];

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var sh = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
    var when = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy HH:mm:ss");
    sh.appendRow([when, d.name, "'" + d.mobile, d.email, d.interest, d.trigger,
                  d.utm_source || "", d.utm_medium || "", d.utm_campaign || "",
                  d.utm_content || "", d.utm_term || "", d.fbclid || "", d.gclid || "",
                  d.page || ""]);
    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, "New lead: " + d.name + " (" + d.interest + ")",
        "Name: " + d.name + "\nMobile: " + d.mobile + "\nEmail: " + d.email +
        "\nInterest: " + d.interest + "\nTrigger: " + d.trigger);
    }
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error: " + err);
  }
}

function doGet() { return ContentService.createTextOutput("Lead endpoint is live."); }
