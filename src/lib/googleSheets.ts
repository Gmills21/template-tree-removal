import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';

export const BUSINESS_DATA = {
    name: "ProShield Plumbing",
    city: "Austin",
    phone: "(512) 555-0199",
    service: "Emergency Plumbing",
    offer: "$50 OFF First Service Call",
    rating: 4.9,
    reviewCount: 420
};

export interface BusinessData {
    name: string;
    city: string;
    phone: string;
    service: string;
    offer: string;
    rating: number;
    reviewCount: number;
}

// Config variables
const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;
const GOOGLE_CLIENT_EMAIL = process.env.GOOGLE_CLIENT_EMAIL;
// Handle private key newlines correctly if passed via env
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

export const getBusinessData = async (slug: string): Promise<BusinessData> => {
    try {
        if (!SPREADSHEET_ID || !GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY) {
            console.warn("Google Sheets credentials missing or incomplete, using fallback.");
            return BUSINESS_DATA;
        }

        const jwt = new JWT({
            email: GOOGLE_CLIENT_EMAIL,
            key: GOOGLE_PRIVATE_KEY,
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const doc = new GoogleSpreadsheet(SPREADSHEET_ID, jwt);
        await doc.loadInfo();

        const sheet = doc.sheetsByTitle['Clients'];
        if (!sheet) {
            console.warn("Clients sheet not found, using fallback.");
            return BUSINESS_DATA;
        }

        const rows = await sheet.getRows();
        const row = rows.find(r => r.get('slug') === slug);

        if (row) {
            // Mapping columns: slug, name, phone, city, service, offer_text, review_count
            return {
                name: row.get('name') || BUSINESS_DATA.name,
                city: row.get('city') || BUSINESS_DATA.city,
                phone: row.get('phone') || BUSINESS_DATA.phone,
                service: row.get('service') || BUSINESS_DATA.service,
                offer: row.get('offer_text') || BUSINESS_DATA.offer,
                rating: 4.9, // Default to 4.9 as it's not in the sheet
                reviewCount: parseInt(row.get('review_count'), 10) || BUSINESS_DATA.reviewCount
            };
        }

        console.warn(`Slug "${slug}" not found in sheet, using fallback.`);
        return BUSINESS_DATA;

    } catch (error) {
        console.error("Error fetching from Google Sheet:", error);
        return BUSINESS_DATA;
    }
};
