import { PrismaClient } from '@prisma/client';
import { generateIPDExcel } from '../services/excelExportService';
import path from 'path';
import fs from 'fs';
const prisma = new PrismaClient();

export async function exportIPD(req, res) {
  const { period } = req.params; // "2024-01" meaning a single Ethiopian month period placeholder
  // For MVP we'll accept period as YYYY-MM (ISO) and map to eth months in service
  const records = await prisma.iPDRecord.findMany({ where: { period }, include: { disease: true, unit: true } });
  const diseases = await prisma.disease.findMany({ orderBy: { code: 'asc' } });

  const workbook = await generateIPDExcel(diseases, records, period);
  const filePath = `/tmp/ipd_export_${Date.now()}.xlsx`;
  await workbook.xlsx.writeFile(filePath);
  res.download(filePath, (err) => {
    try { fs.unlinkSync(filePath); } catch(e){}
  });
}
