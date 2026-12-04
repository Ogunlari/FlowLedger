import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate';
import { validate } from '../../middleware/validate';
import { asyncHandler } from '../../utils/asyncHandler';
import * as settingsController from './settings.controller';
import {
  changePasswordSchema,
  updateBusinessSchema,
  updatePreferencesSchema,
  updateProfileSchema,
} from './settings.validation';

const router = Router();

router.use(authenticate);

router.get('/', asyncHandler(settingsController.getSettings));

router.patch(
  '/profile',
  validate({ body: updateProfileSchema }),
  asyncHandler(settingsController.updateProfile),
);

router.patch(
  '/business',
  validate({ body: updateBusinessSchema }),
  asyncHandler(settingsController.updateBusiness),
);

router.patch(
  '/preferences',
  validate({ body: updatePreferencesSchema }),
  asyncHandler(settingsController.updatePreferences),
);

router.patch(
  '/password',
  validate({ body: changePasswordSchema }),
  asyncHandler(settingsController.changePassword),
);

export default router;
