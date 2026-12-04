import { Request, Response } from 'express';
import { ApiResponse } from '../../utils/ApiResponse';
import * as authService from './auth.service';

export const register = async (req: Request, res: Response): Promise<void> => {
  const result = await authService.register(req.body);
  ApiResponse.created(res, result, 'Account created successfully');
};

export const login = async (req: Request, res: Response): Promise<void> => {
  const result = await authService.login(req.body);
  ApiResponse.ok(res, result, 'Logged in successfully');
};

export const me = async (req: Request, res: Response): Promise<void> => {
  const user = await authService.getCurrentUser(req.user!.id);
  ApiResponse.ok(res, user);
};
