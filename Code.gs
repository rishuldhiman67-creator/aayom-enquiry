/*
AAYOM KITCHENS — Google Sheets receiver
1. Create a Google Sheet.
2. Extensions > Apps Script.
3. Replace the starter code with this file's contents.
4. Run setupSheet() once and approve permissions.
5. Deploy > New deployment > Web app.
   Execute as: Me
   Who has access: Anyone
6. Copy the Web app URL into GOOGLE_SCRIPT_URL in index.html.
*/

const SHEET_NAME = "Aayom Enquiries";

function setupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  const headers = [
    "Submitted At", "Reference", "Customer Name", "Phone", "Email",
    "Project Type", "Address", "City", "Property Status", "Kitchen Layout",
    "Kitchen Size", "Finishes", "Hardware", "Accessories", "Budget",
    "Timeline", "Preferred Next Step", "Best Contact Time",
    "Additional Requirements", "Uploaded File Names", "Status"
  ];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#1d1d1b").setFontColor("#ffffff");
    sheet.autoResizeColumns(1, headers.length);
  }
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      setupSheet();
      sheet = ss.getSheetByName(SHEET_NAME);
    }
    sheet.appendRow([
      new Date(data.submittedAt || new Date()),
      data.reference || "",
      data.name || "",
      data.phone || "",
      data.email || "",
      data.projectType || "",
      data.address || "",
      data.city || "",
      data.property || "",
      data.layout || "",
      data.kitchenSize || "",
      data.finishes || "",
      data.hardware || "",
      data.accessories || "",
      data.budget || "",
      data.timeline || "",
      data.visit || "",
      data.contactTime || "",
      data.notes || "",
      data.uploadedFileNames || "",
      data.status || "New Enquiry"
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
