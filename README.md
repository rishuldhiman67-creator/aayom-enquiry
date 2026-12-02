# Aayom Kitchens Enquiry Portal

## Files
- `index.html` — customer-facing responsive enquiry form.
- `Code.gs` — optional Google Apps Script receiver that stores enquiries in Google Sheets.

## Publish the front end with GitHub Pages
1. Create a GitHub repository, e.g. `aayom-enquiry`.
2. Upload `index.html` to the repository root.
3. Open repository Settings → Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select `main` and `/ (root)`, then Save.
6. GitHub will provide your public Pages URL.

## Connect Google Sheets (recommended)
1. Create a new Google Sheet.
2. Open Extensions → Apps Script.
3. Paste the contents of `Code.gs`.
4. Run `setupSheet()` once and approve access.
5. Deploy → New deployment → Web app.
6. Set Execute as: Me; Who has access: Anyone.
7. Deploy and copy the Web app URL.
8. In `index.html`, find `const GOOGLE_SCRIPT_URL = "";` and paste the URL between the quotes.
9. Commit the updated `index.html` to GitHub.

## Important limitations
- Without the Apps Script URL, the form is in demo mode: it validates and shows a confirmation, but does not save submissions.
- The current photo upload field only records the selected filenames in the enquiry sheet. It does not upload image files. To receive the actual images, connect a storage service (for example Google Drive via a separate upload endpoint).
- The form currently sends contact and preference data to the configured Google Sheet. Restrict access to that sheet to authorised Aayom staff.
- The image cards currently use remote Unsplash image URLs as visual placeholders. Replace them with Aayom-approved product/accessory photographs before launch.
- This is a customer enquiry form, not a secure customer account portal. Do not collect payment details or sensitive identity documents.
