import ExcelJS from 'exceljs';
import { ETHIOPIAN_MONTHS } from '../utils/ethiopianMonths';

// Create workbook that matches your 2018 IPD format: disease rows + 24 cols per month (cases+deaths)
export async function generateIPDExcel(diseases, records, period) {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('IPD Report');

  // Header row 1: blank cells to model the template; keep it simple for MVP
  const header = ['Code', 'Disease'];
  // We'll use eth months order as Meskerem..Nehasie (adjust here to Hamlie start if needed)
  for (const m of ETHIOPIAN_MONTHS) {
    header.push(`${m}_Cases`, `${m}_Deaths`);
  }
  ws.addRow(header);

  // Build a map for quick lookup: records by disease.code and month
  const map = {} as any;
  for (const r of records) {
    const key = `${r.disease.code}::${r.ethMonth}`;
    map[key] = { cases: r.cases, deaths: r.deaths };
  }

  for (const d of diseases) {
    const row = [d.code, d.name];
    for (const m of ETHIOPIAN_MONTHS) {
      const item = map[`${d.code}::${m}`] || { cases: 0, deaths: 0 };
      row.push(item.cases, item.deaths);
    }
    ws.addRow(row);
  }

  // auto width
  ws.columns.forEach((c) => { if (c && c['width'] === undefined) c['width'] = 12; });
  return wb;
}
