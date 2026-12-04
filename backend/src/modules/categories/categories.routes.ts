import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate';
import { validate } from '../../middleware/validate';
import { asyncHandler } from '../../utils/asyncHandler';
import * as categoriesController from './categories.controller';
import {
  categoryParamsSchema,
  categoryQuerySchema,
  createCategorySchema,
  updateCategorySchema,
} from './categories.validation';

const router = Router();

router.use(authenticate);

router.get('/', validate({ query: categoryQuerySchema }), asyncHandler(categoriesController.list));

router.post('/', validate({ body: createCategorySchema }), asyncHandler(categoriesController.create));

router.get('/:id', validate({ params: categoryParamsSchema }), asyncHandler(categoriesController.getOne));

router.patch(
  '/:id',
  validate({ params: categoryParamsSchema, body: updateCategorySchema }),
  asyncHandler(categoriesController.update),
);

router.delete('/:id', validate({ params: categoryParamsSchema }), asyncHandler(categoriesController.remove));

export default router;
