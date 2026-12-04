import { Request, Response } from 'express';
import { ApiResponse } from '../../utils/ApiResponse';

import * as reportsService from './reports.service';

const parseDate = (value: unknown): Date | undefined => {
  if (typeof value !== 'string' || value.trim() === '') return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
};

export const getReport = async (req: Request, res: Response): Promise<void> => {
  const startDate = parseDate(req.query.startDate);
  const endDate = parseDate(req.query.endDate);

  const report = await reportsService.getReport(req.user!.id, { startDate, endDate });
  ApiResponse.ok(res, report, 'Report generated');
};
