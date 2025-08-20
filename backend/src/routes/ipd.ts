import { Router } from 'express';
import { createIPDRecord, listIPDRecords } from '../controllers/ipdController';
const router = Router();

router.post('/', createIPDRecord);
router.get('/', listIPDRecords);

export default router;
