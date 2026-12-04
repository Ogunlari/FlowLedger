import { NextFunction, Request, Response } from 'express';
import { ZodError, ZodTypeAny } from 'zod';
import { AppError } from '../utils/AppError';

type ValidationTarget = 'body' | 'query' | 'params';

export type ValidationSchema = Partial<Record<ValidationTarget, ZodTypeAny>>;

const targets: ValidationTarget[] = ['body', 'query', 'params'];

export const validate =
  (schema: ValidationSchema) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    try {
      for (const target of targets) {
        const targetSchema = schema[target];
        if (!targetSchema) continue;

        const parsed = targetSchema.parse(req[target]);
        (req as unknown as Record<ValidationTarget, unknown>)[target] = parsed;
      }

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return next(AppError.unprocessable('Validation failed', error.flatten()));
      }
      return next(error);
    }
  };
