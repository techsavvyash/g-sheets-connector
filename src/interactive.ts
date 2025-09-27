import { GoogleSheetsClient } from './googleSheetsClient';
import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function main() {
  const client = new GoogleSheetsClient({
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  });

  console.log('🔗 To authorize this app, visit this URL:');
  console.log(client.getAuthUrl());
  console.log('');

  const code = await new Promise<string>((resolve) => {
    rl.question('📝 Enter the authorization code: ', (answer) => {
      resolve(answer);
    });
  });

  try {
    await client.setCredentials(code);
    console.log('✅ Authentication successful!');

    const spreadsheetId = '1lHQc8Sou2P9xzllR5CT9MPFAHaRSlERLE_KyosIWFS4';

    console.log('\n📊 Fetching sheet data...');
    const data = await client.getSheetData(spreadsheetId);
    console.log('Sheet data:', data.slice(0, 5)); // Show first 5 rows

    console.log('\n📋 Fetching sheet metadata...');
    const metadata = await client.getSheetMetadata(spreadsheetId);
    console.log('Sheet title:', metadata.properties.title);

    console.log('\n📑 Available sheets:');
    const allSheets = await client.getAllSheets(spreadsheetId);
    allSheets.forEach((sheet: any) => {
      console.log(`  - ${sheet.properties.title}`);
    });

  } catch (error) {
    console.error('❌ Error:', error);
  }

  rl.close();
}

main().catch(console.error);