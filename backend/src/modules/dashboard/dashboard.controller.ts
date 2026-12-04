import { Request, Response } from 'express';
import { ApiResponse } from '../../utils/ApiResponse';
import * as dashboardService from './dashboard.service';

export const getDashboard = async (req: Request, res: Response): Promise<void> => {
  const data = await dashboardService.getDashboard(req.user!.id);
  ApiResponse.ok(res, data, 'Dashboard fetched');
};
