import { Router } from 'express';
import { exportIPD } from '../controllers/exportController';
const router = Router();

router.get('/ipd/:period', exportIPD);

export default router;
