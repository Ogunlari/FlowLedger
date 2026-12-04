import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate';
import { validate } from '../../middleware/validate';
import { asyncHandler } from '../../utils/asyncHandler';
import * as invoicesController from './invoices.controller';
import {
  createInvoiceSchema,
  invoiceParamsSchema,
  invoiceQuerySchema,
  updateInvoiceSchema,
} from './invoices.validation';

const router = Router();

router.use(authenticate);

router.get('/', validate({ query: invoiceQuerySchema }), asyncHandler(invoicesController.list));

router.post('/', validate({ body: createInvoiceSchema }), asyncHandler(invoicesController.create));

router.get('/:id', validate({ params: invoiceParamsSchema }), asyncHandler(invoicesController.getOne));

router.patch(
  '/:id',
  validate({ params: invoiceParamsSchema, body: updateInvoiceSchema }),
  asyncHandler(invoicesController.update),
);

router.delete('/:id', validate({ params: invoiceParamsSchema }), asyncHandler(invoicesController.remove));

export default router;
