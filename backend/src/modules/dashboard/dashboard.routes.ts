import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate';
import { asyncHandler } from '../../utils/asyncHandler';
import * as dashboardController from './dashboard.controller';

const router = Router();

router.use(authenticate);

router.get('/', asyncHandler(dashboardController.getDashboard));

export default router;
