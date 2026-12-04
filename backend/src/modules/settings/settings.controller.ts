import { Request, Response } from 'express';
import { ApiResponse } from '../../utils/ApiResponse';
import * as settingsService from './settings.service';

export const getSettings = async (req: Request, res: Response): Promise<void> => {
  const settings = await settingsService.getSettings(req.user!.id);
  ApiResponse.ok(res, settings, 'Settings fetched');
};

export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  const profile = await settingsService.updateProfile(req.user!.id, req.body);
  ApiResponse.ok(res, profile, 'Profile updated');
};

export const updateBusiness = async (req: Request, res: Response): Promise<void> => {
  const business = await settingsService.updateBusiness(req.user!.id, req.body);
  ApiResponse.ok(res, business, 'Business information updated');
};

export const updatePreferences = async (req: Request, res: Response): Promise<void> => {
  const preferences = await settingsService.updatePreferences(req.user!.id, req.body);
  ApiResponse.ok(res, preferences, 'Preferences updated');
};

export const changePassword = async (req: Request, res: Response): Promise<void> => {
  await settingsService.changePassword(req.user!.id, req.body);
  ApiResponse.ok(res, null, 'Password updated');
};
