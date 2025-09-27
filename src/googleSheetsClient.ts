import { google } from 'googleapis';
import * as dotenv from 'dotenv';

dotenv.config();

export interface GoogleSheetsConfig {
  clientId: string;
  clientSecret: string;
  redirectUri?: string;
}

export class GoogleSheetsClient {
  private sheets: any;
  private auth: any;

  constructor(config: GoogleSheetsConfig) {
    const redirectUri = config.redirectUri || 'http://localhost:3000/oauth2callback';

    this.auth = new google.auth.OAuth2(
      config.clientId,
      config.clientSecret,
      redirectUri
    );

    this.sheets = google.sheets({ version: 'v4', auth: this.auth });
  }

  getAuthUrl(): string {
    const scopes = [
      'https://www.googleapis.com/auth/spreadsheets.readonly',
      'https://www.googleapis.com/auth/drive.readonly'
    ];

    return this.auth.generateAuthUrl({
      access_type: 'offline',
      scope: scopes,
    });
  }

  async setCredentials(code: string): Promise<void> {
    const { tokens } = await this.auth.getToken(code);
    this.auth.setCredentials(tokens);
  }

  async getSheetData(spreadsheetId: string, range?: string): Promise<any[][]> {
    try {
      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId,
        range: range || 'A:Z',
      });

      return response.data.values || [];
    } catch (error) {
      console.error('Error fetching sheet data:', error);
      throw error;
    }
  }

  async getSheetMetadata(spreadsheetId: string): Promise<any> {
    try {
      const response = await this.sheets.spreadsheets.get({
        spreadsheetId,
      });

      return response.data;
    } catch (error) {
      console.error('Error fetching sheet metadata:', error);
      throw error;
    }
  }

  async getAllSheets(spreadsheetId: string): Promise<any[]> {
    try {
      const metadata = await this.getSheetMetadata(spreadsheetId);
      return metadata.sheets || [];
    } catch (error) {
      console.error('Error fetching all sheets:', error);
      throw error;
    }
  }
}