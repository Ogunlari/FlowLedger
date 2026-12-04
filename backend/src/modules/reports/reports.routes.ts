import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate';
import { asyncHandler } from '../../utils/asyncHandler';
import * as reportsController from './reports.controller';

const router = Router();

router.use(authenticate);

router.get('/', asyncHandler(reportsController.getReport));

export default router;
