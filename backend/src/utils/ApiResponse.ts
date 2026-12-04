import { Response } from 'express';

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export class ApiResponse<T = unknown> {
  constructor(
    public readonly success: boolean,
    public readonly message: string,
    public readonly data?: T,
    public readonly meta?: PaginationMeta,
  ) {}

  send(res: Response, statusCode = 200): Response {
    return res.status(statusCode).json(this);
  }

  static ok<T>(
    res: Response,
    data: T,
    message = 'OK',
    statusCode = 200,
    meta?: PaginationMeta,
  ): Response {
    return new ApiResponse<T>(true, message, data, meta).send(res, statusCode);
  }

  static created<T>(res: Response, data: T, message = 'Created successfully'): Response {
    return ApiResponse.ok(res, data, message, 201);
  }

  static noContent(res: Response): Response {
    return res.status(204).send();
  }
}

export const buildPaginationMeta = (
  page: number,
  limit: number,
  total: number,
): PaginationMeta => ({
  page,
  limit,
  total,
  totalPages: Math.max(1, Math.ceil(total / limit)),
});
