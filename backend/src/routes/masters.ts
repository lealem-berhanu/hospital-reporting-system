import { Router } from 'express';
import { getMasters, seedMasters } from '../controllers/mastersController';

const router = Router();
router.get('/', getMasters);
router.post('/seed', seedMasters);

export default router;
