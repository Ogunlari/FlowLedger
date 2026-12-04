import { Prisma } from '@prisma/client';
import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { isProduction } from '../config/env';
import { AppError } from '../utils/AppError';
import { logger } from '../utils/logger';

interface ErrorBody {
  success: false;
  message: string;
  details?: unknown;
  stack?: string;
}

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (res.headersSent) {
    return next(error);
  }

  let statusCode = 500;
  let message = 'Internal server error';
  let details: unknown;

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
    details = error.details;
  } else if (error instanceof ZodError) {
    statusCode = 422;
    message = 'Validation failed';
    details = error.flatten();
  } else if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      statusCode = 409;
      message = 'A record with this value already exists';
      details = error.meta;
    } else if (error.code === 'P2025') {
      statusCode = 404;
      message = 'Resource not found';
    } else {
      statusCode = 400;
      message = 'Database request failed';
      details = error.meta;
    }
  } else if (error instanceof Prisma.PrismaClientValidationError) {
    statusCode = 400;
    message = 'Invalid database query';
  } else if (error instanceof Error) {
    message = isProduction ? message : error.message;
  }

  const body: ErrorBody = { success: false, message };
  if (details !== undefined) body.details = details;
  if (!isProduction && error instanceof Error) body.stack = error.stack;

  if (statusCode >= 500) {
    logger.error(message, error);
  } else {
    logger.warn(`${statusCode} - ${message}`);
  }

  res.status(statusCode).json(body);
};
