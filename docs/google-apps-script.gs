/**
 * RC Tech Solutions: lead capture (Google Apps Script)
 *
 * SETUP (5 minutes)
 * 1. Create a Google Sheet. Rename the first tab to "Leads".
 * 2. In the Sheet: Extensions > Apps Script. Delete the sample code and paste this whole file.
 * 3. Edit the settings below (NOTIFY_EMAIL, SECRET, BRAND).
 * 4. Deploy > New deployment > type "Web app".
 *      Execute as: Me      Who has access: Anyone
 *    Click Deploy, authorise, and copy the Web app URL (ends with /exec).
 * 5. Put it in your site's .env.local:
 *      GOOGLE_SCRIPT_URL=<the /exec URL>
 *      GOOGLE_SCRIPT_SECRET=<the same SECRET as below>
 * 6. After any change to this script: Deploy > Manage deployments > Edit > New version > Deploy.
 *
 * For every form on the website it: adds a row, emails you instantly with one-tap
 * call/WhatsApp links, and sends the lead an automatic confirmation email.
 */
var NOTIFY_EMAIL = "you@yourdomain.com";        // where new-lead alerts go (comma separate for several)
var SECRET = "change-this-long-random-string";   // must match GOOGLE_SCRIPT_SECRET in .env.local
var BRAND = "RC Tech Solutions";
var SEND_CONFIRMATION_TO_LEAD = true;            // auto-reply email to the person who enquired
var SHEET_NAME = "Leads";
var COLUMNS = ["date", "name", "company", "email", "phone", "service", "budget", "timeline", "details", "message", "page", "referrer", "source"];

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.secret !== SECRET) return json_({ ok: false, error: "unauthorized" });
    if (!d.name || (!d.email && !d.phone)) return json_({ ok: false, error: "missing" });

    var sheet = SpreadsheetApp.getActive().getSheetByName(SHEET_NAME) || SpreadsheetApp.getActive().insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) { sheet.appendRow(COLUMNS); sheet.setFrozenRows(1); sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold"); }
    sheet.appendRow(COLUMNS.map(function (c) { return d[c] || ""; }));

    try { notifyOwner_(d); } catch (err) { console.error("owner mail failed", err); }
    if (SEND_CONFIRMATION_TO_LEAD && d.email) { try { confirmLead_(d); } catch (err) { console.error("lead mail failed", err); } }
    return json_({ ok: true });
  } catch (err) { return json_({ ok: false, error: String(err) }); }
}
function doGet() { return json_({ ok: true, service: "lead-capture" }); }

function notifyOwner_(d) {
  var digits = String(d.phone || "").replace(/\D/g, "");
  var intl = digits.length === 10 ? "91" + digits : digits;
  var body =
    "New lead from " + BRAND + "\n\n" +
    "Name: " + d.name + (d.company ? " (" + d.company + ")" : "") + "\n" +
    "Email: " + (d.email || "-") + "\n" +
    "Phone: " + (d.phone || "-") + "\n" +
    "Service: " + (d.service || "-") + "\n" +
    "Budget: " + (d.budget || "-") + "   Timeline: " + (d.timeline || "-") + "\n" +
    "Details: " + (d.details || "-") + "\n\n" +
    "Message:\n" + d.message + "\n\n" +
    "Page: " + (d.page || "-") + "\n" +
    (digits ? "\nCall: tel:+" + intl + "\nWhatsApp: https://wa.me/" + intl : "") +
    "\n\nReply fast. The first hour decides most deals.";
  MailApp.sendEmail({ to: NOTIFY_EMAIL, subject: "New lead: " + d.name + " (" + (d.service || "enquiry") + ")", body: body, replyTo: d.email || NOTIFY_EMAIL.split(",")[0] });
}
function confirmLead_(d) {
  var first = String(d.name).split(" ")[0];
  var via = d.details && d.details.indexOf("Contact via:") > -1 ? " (" + d.details.split("Contact via:")[1].trim() + ")" : "";
  var body =
    "Hi " + first + ",\n\n" +
    "Thanks for reaching out to " + BRAND + ". We have your request" + (d.service ? " about " + d.service : "") + ".\n\n" +
    "WHAT HAPPENS NEXT\n" +
    "1. We review your details today.\n" +
    "2. We contact you within one working day" + via + " for a short call.\n" +
    "3. After the call you get a fixed quote and timeline in writing.\n\n" +
    "TO MAKE THE CALL FASTER, HAVE THESE HANDY\n" +
    "- Your current website address (if you have one)\n" +
    "- 2 or 3 examples you like\n" +
    "- A rough budget range and your ideal deadline\n\n" +
    "Missed our call? Just reply to this email and we will pick it up.\n\n" +
    "Straight talk, fixed quotes, founder-led.\n" + BRAND;
  MailApp.sendEmail({ to: d.email, subject: "We got your request, " + first, body: body, name: BRAND, replyTo: NOTIFY_EMAIL.split(",")[0] });
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
