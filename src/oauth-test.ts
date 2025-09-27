import { GoogleSheetsClient } from './googleSheetsClient';

async function testOAuthWithCode() {
  const client = new GoogleSheetsClient({
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  });

  // This is the authorization code you should have received from the OAuth flow
  // You need to extract it from the redirect URL that looked like:
  // http://localhost:3000/oauth2callback?code=XXXXXX&scope=...

  const authCode = process.argv[2];

  if (!authCode) {
    console.log('🔗 Authorization URL:');
    console.log(client.getAuthUrl());
    console.log('\n❌ Please provide the authorization code as an argument:');
    console.log('npx ts-node src/oauth-test.ts "YOUR_AUTH_CODE_HERE"');
    console.log('\nTo get the code:');
    console.log('1. Visit the URL above');
    console.log('2. Complete OAuth flow');
    console.log('3. When redirected to localhost:3000/oauth2callback?code=XXXX');
    console.log('4. Copy the code parameter value');
    return;
  }

  try {
    console.log('🔐 Setting credentials...');
    await client.setCredentials(authCode);
    console.log('✅ Authentication successful!');

    const spreadsheetId = '1lHQc8Sou2P9xzllR5CT9MPFAHaRSlERLE_KyosIWFS4';

    console.log('\n📊 Fetching sheet data...');
    const data = await client.getSheetData(spreadsheetId);
    console.log('Sheet data (first 5 rows):', data.slice(0, 5));

    console.log('\n📋 Fetching sheet metadata...');
    const metadata = await client.getSheetMetadata(spreadsheetId);
    console.log('Sheet title:', metadata.properties.title);

    console.log('\n📑 Available sheets:');
    const allSheets = await client.getAllSheets(spreadsheetId);
    allSheets.forEach((sheet: any, index: number) => {
      console.log(`  ${index + 1}. ${sheet.properties.title} (${sheet.properties.gridProperties?.rowCount || 0} rows)`);
    });

    console.log('\n🎉 Test completed successfully!');

  } catch (error) {
    console.error('❌ Error:', error);
  }
}

testOAuthWithCode().catch(console.error);