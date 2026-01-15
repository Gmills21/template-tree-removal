import Papa from 'papaparse';

// Fallback static data (replace with your previous BUSINESS_DATA)
const BUSINESS_DATA = [
  {
    slug: 'demo',
    name: 'Demo Business',
    description: 'This is a demo business.',
    // ...other fields
  },
];

export async function getBusinessData(slug: string) {
  const csvUrl = process.env.NEXT_PUBLIC_SHEET_CSV_URL;
  if (!csvUrl) {
    return BUSINESS_DATA.find((b) => b.slug === slug) || null;
  }
  try {
    const res = await fetch(csvUrl);
    if (!res.ok) throw new Error('Failed to fetch CSV');
    const text = await res.text();
    const parsed = Papa.parse(text, { header: true });
    if (!parsed.data || !Array.isArray(parsed.data)) throw new Error('Parse error');
    const row = parsed.data.find((row: any) => row.slug === slug);
    return row || BUSINESS_DATA.find((b) => b.slug === slug) || null;
  } catch (e) {
    return BUSINESS_DATA.find((b) => b.slug === slug) || null;
  }
}
