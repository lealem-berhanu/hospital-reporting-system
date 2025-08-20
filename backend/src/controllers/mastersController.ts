import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function getMasters(req, res) {
  const departments = await prisma.department.findMany({ include: { units: true } });
  const diseases = await prisma.disease.findMany();
  res.json({ departments, diseases });
}

// seed with placeholders + import disease list — for MVP we seed simple placeholders
export async function seedMasters(req, res) {
  // create 3 departments and sample units if empty
  const deptCount = await prisma.department.count();
  if (deptCount === 0) {
    const d1 = await prisma.department.create({ data: { code: 'D01', name: 'Internal Medicine' } });
    const d2 = await prisma.department.create({ data: { code: 'D02', name: 'Surgery' } });
    await prisma.serviceUnit.createMany({ data: [
      { code: 'U001', name: 'Medical Ward', deptId: d1.id, serviceType: 'IPD' },
      { code: 'U002', name: 'General Clinic', deptId: d1.id, serviceType: 'OPD' },
      { code: 'U010', name: 'Surgical Ward', deptId: d2.id, serviceType: 'IPD' }
    ]});
  }

  // seed diseases minimally if empty
  const disCount = await prisma.disease.count();
  if (disCount === 0) {
    await prisma.disease.createMany({ data: [
      { code: 'A01', name: 'Tuberculosis' },
      { code: 'A02', name: 'Pneumonia' },
      { code: 'A03', name: 'Malaria' }
    ]});
  }
  res.json({ ok: true });
}
