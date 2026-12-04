import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate';
import { validate } from '../../middleware/validate';
import { asyncHandler } from '../../utils/asyncHandler';
import * as transactionsController from './transactions.controller';
import {
  createTransactionSchema,
  transactionParamsSchema,
  transactionQuerySchema,
  updateTransactionSchema,
} from './transactions.validation';

const router = Router();

router.use(authenticate);

router.get(
  '/',
  validate({ query: transactionQuerySchema }),
  asyncHandler(transactionsController.list),
);

router.post(
  '/',
  validate({ body: createTransactionSchema }),
  asyncHandler(transactionsController.create),
);

router.get(
  '/:id',
  validate({ params: transactionParamsSchema }),
  asyncHandler(transactionsController.getOne),
);

router.patch(
  '/:id',
  validate({ params: transactionParamsSchema, body: updateTransactionSchema }),
  asyncHandler(transactionsController.update),
);

router.delete(
  '/:id',
  validate({ params: transactionParamsSchema }),
  asyncHandler(transactionsController.remove),
);

export default router;
