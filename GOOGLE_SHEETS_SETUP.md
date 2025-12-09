# Google Sheets Integration Setup Guide

This guide will help you set up Google Sheets to receive form submissions from your website.

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "AME Entrance Exam Submissions" (or any name you prefer)
4. **Note**: You don't need to add headers manually - the script will create them automatically on the first submission!

## Step 2: Create Google Apps Script

1. In your Google Sheet, click on **Extensions** → **Apps Script**
2. Delete any existing code and paste the following:

**Note**: If you create the script inside your Google Sheet (recommended), you don't need to add a Sheet ID - it will automatically use that sheet. If you want to use a different sheet or create the script separately, you can specify the Sheet ID in the code.

**To find your Sheet ID**: Look at your Google Sheet URL - it will look like:
`https://docs.google.com/spreadsheets/d/1ABC123xyz789/edit`
The part between `/d/` and `/edit` is your Sheet ID: `1ABC123xyz789`

```javascript
// OPTION 1: If script is created inside the Google Sheet (Recommended - No Sheet ID needed)
// Just use this code as-is - it will automatically use the current sheet

// OPTION 2: If you want to specify a Sheet ID explicitly, replace 'YOUR_SHEET_ID_HERE' below
// You can find your Sheet ID in the URL: https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit
const SHEET_ID = 'YOUR_SHEET_ID_HERE'; // Replace with your actual Sheet ID, or leave empty to use active sheet

function doPost(e) {
  try {
    let sheet;
    
    // Use specified Sheet ID if provided, otherwise use active spreadsheet
    if (SHEET_ID && SHEET_ID !== 'YOUR_SHEET_ID_HERE') {
      const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
      sheet = spreadsheet.getActiveSheet();
    } else {
      sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    }
    
    // Check if sheet is empty and create headers if needed
    if (sheet.getLastRow() === 0) {
      const headers = [
        'Timestamp',
        'Form Type',
        'Full Name',
        'Email',
        'Mobile Number',
        'Course',
        'Qualification',
        'State',
        'City',
        'Terms Accepted'
      ];
      sheet.appendRow(headers);
      // Format header row
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#4285f4');
      headerRange.setFontColor('#ffffff');
    }
    
    const data = JSON.parse(e.postData.contents);
    
    // Prepare row data
    const row = [
      data.timestamp || new Date(),
      data.formType || 'unknown',
      data.fullName || '',
      data.email || '',
      data.mobile || '',
      data.course || '',
      data.qualification || '',
      data.state || '',
      data.city || '',
      data.terms ? 'Yes' : 'No'
    ];
    
    // Append row to sheet
    sheet.appendRow(row);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'Data saved successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput('Google Sheets API is working!');
}
```

3. Click **Save** (💾 icon) and give your project a name (e.g., "AME Form Handler")

## Step 3: Deploy as Web App

1. Click on **Deploy** → **New deployment**
2. Click the gear icon (⚙️) next to "Select type" and choose **Web app**
3. Set the following:
   - **Description**: "AME Form Handler" (or any description)
   - **Execute as**: "Me"
   - **Who has access**: "Anyone" (important!)
4. Click **Deploy**
5. **Copy the Web App URL** that appears (it will look like: `https://script.google.com/macros/s/...`)
6. Click **Done**

## Step 4: Update Your Website

1. Open `script.js` in your project
2. Find this line:
   ```javascript
   const GOOGLE_SHEETS_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';
   ```
3. Replace `YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with the Web App URL you copied in Step 3
4. Save the file

## Step 5: Test

1. Open your website
2. Fill out and submit a form
3. Check your Google Sheet - you should see the data appear in a new row

## Troubleshooting

- **Data not appearing**: Make sure "Who has access" is set to "Anyone" in the deployment settings
- **CORS errors**: The code uses `no-cors` mode, so errors won't be visible in console, but data should still be sent
- **Permission errors**: You may need to authorize the script the first time - click "Review Permissions" and allow access

## Security Note

Since the Web App URL is public, anyone can see it. However, they can only write to your sheet (not read or modify existing data). For better security, consider:
- Using Google Sheets API with authentication
- Adding validation in the Apps Script
- Using a backend server as a proxy

## Alternative: Using Google Forms

If you prefer a simpler solution, you can also:
1. Create a Google Form
2. Get the form submission URL
3. Use that URL instead of the Apps Script URL
4. Note: This method has limitations on custom data formatting

