import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function createIPDRecord(req, res) {
  try {
    const { unitId, diseaseId, period, ethMonth, cases, deaths } = req.body;
    const rec = await prisma.iPDRecord.create({ data: { unitId, diseaseId, period, ethMonth, cases: Number(cases||0), deaths: Number(deaths||0) } });
    res.json(rec);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'failed' });
  }
}

export async function listIPDRecords(req, res) {
  const records = await prisma.iPDRecord.findMany({ include: { disease: true, unit: true } });
  res.json(records);
}
