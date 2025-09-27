import { GoogleSheetsClient } from './googleSheetsClient';

async function main() {
  const client = new GoogleSheetsClient({
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  });

  console.log('To authorize this app, visit this URL:');
  console.log(client.getAuthUrl());
  console.log('\nAfter authorization, you will get a code. Use setCredentials(code) to authenticate.');

  const spreadsheetId = '1lHQc8Sou2P9xzllR5CT9MPFAHaRSlERLE_KyosIWFS4';

  try {
    const data = await client.getSheetData(spreadsheetId);
    console.log('Sheet data:', data);

    const metadata = await client.getSheetMetadata(spreadsheetId);
    console.log('Sheet metadata:', metadata.properties.title);

    const allSheets = await client.getAllSheets(spreadsheetId);
    console.log('Available sheets:', allSheets.map((sheet: any) => sheet.properties.title));
  } catch (error) {
    console.error('Make sure to authenticate first and provide a valid spreadsheet ID');
  }
}

if (require.main === module) {
  main().catch(console.error);
}