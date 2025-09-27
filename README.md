# Google Sheets TypeScript Client

A TypeScript project to connect to Google Sheets using the Google SDK and fetch content by document ID.

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Add your Google credentials to `.env`:
   ```
   GOOGLE_CLIENT_ID=your_google_client_id_here
   GOOGLE_CLIENT_SECRET=your_google_client_secret_here
   ```

### 3. Google Cloud Console Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Sheets API and Google Drive API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Sheets API" and enable it
   - Search for "Google Drive API" and enable it

4. Create OAuth 2.0 credentials:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth client ID"
   - Choose "Web application"
   - Add authorized redirect URIs: `http://localhost:3000/oauth2callback`
   - Copy the Client ID and Client Secret to your `.env` file

### 4. Required Scopes

The application requests these OAuth scopes:
- `https://www.googleapis.com/auth/spreadsheets.readonly` - Read Google Sheets
- `https://www.googleapis.com/auth/drive.readonly` - Read Google Drive files

## Usage

### Basic Usage

```typescript
import { GoogleSheetsClient } from './src/googleSheetsClient';

const client = new GoogleSheetsClient({
  clientId: process.env.GOOGLE_CLIENT_ID!,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
});

// Step 1: Get authorization URL
console.log('Visit this URL to authorize:', client.getAuthUrl());

// Step 2: After user authorization, set the code
await client.setCredentials('authorization_code_from_callback');

// Step 3: Fetch sheet data
const spreadsheetId = 'your_spreadsheet_id_here';
const data = await client.getSheetData(spreadsheetId);
console.log('Sheet data:', data);
```

### Available Methods

- `getAuthUrl()` - Get OAuth authorization URL
- `setCredentials(code)` - Set credentials from authorization code
- `getSheetData(spreadsheetId, range?)` - Fetch sheet data
- `getSheetMetadata(spreadsheetId)` - Get spreadsheet metadata
- `getAllSheets(spreadsheetId)` - Get all sheets in a spreadsheet

### Running the Example

```bash
# Build the project
npx tsc

# Run the example
node dist/index.js
```

Or run directly with ts-node:
```bash
npx ts-node src/index.ts
```

## Authentication Flow

1. Run the application to get the authorization URL
2. Visit the URL in your browser and authorize the application
3. Copy the authorization code from the callback URL
4. Use `setCredentials(code)` to complete authentication
5. Now you can fetch Google Sheets data

## Finding Spreadsheet ID

The spreadsheet ID is found in the Google Sheets URL:
```
https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit#gid=0
```

Copy the `SPREADSHEET_ID` part and use it in your code.