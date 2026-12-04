import { Request, Response } from 'express';
import { ApiResponse } from '../../utils/ApiResponse';
import { CategoryQuery } from './categories.validation';
import * as categoriesService from './categories.service';

export const list = async (req: Request, res: Response): Promise<void> => {
  const query = req.query as unknown as CategoryQuery;
  const categories = await categoriesService.listCategories(req.user!.id, query.type);
  ApiResponse.ok(res, categories, 'Categories fetched');
};

export const getOne = async (req: Request, res: Response): Promise<void> => {
  const category = await categoriesService.getCategoryById(req.user!.id, req.params.id);
  ApiResponse.ok(res, category);
};

export const create = async (req: Request, res: Response): Promise<void> => {
  const category = await categoriesService.createCategory(req.user!.id, req.body);
  ApiResponse.created(res, category, 'Category created');
};

export const update = async (req: Request, res: Response): Promise<void> => {
  const category = await categoriesService.updateCategory(req.user!.id, req.params.id, req.body);
  ApiResponse.ok(res, category, 'Category updated');
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  await categoriesService.deleteCategory(req.user!.id, req.params.id);
  ApiResponse.noContent(res);
};
