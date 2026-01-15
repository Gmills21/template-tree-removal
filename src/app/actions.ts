'use server';

import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';

const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;
const GOOGLE_CLIENT_EMAIL = process.env.GOOGLE_CLIENT_EMAIL;
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

    const phone = formData.get('phone') as string;
    const slug = formData.get('slug') as string;
    if (!phone) return { success: false, message: 'Phone number is required' };
    // Simulate delay and log lead data
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(`[MOCK LEAD SUBMISSION] Slug: ${slug}, Phone: ${phone}`);
    return { success: true, message: 'Lead saved (Mock mode)' };
}
