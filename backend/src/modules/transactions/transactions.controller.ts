import { Request, Response } from 'express';
import { ApiResponse, buildPaginationMeta } from '../../utils/ApiResponse';
import { TransactionQuery } from './transactions.validation';
import * as transactionsService from './transactions.service';

export const list = async (req: Request, res: Response): Promise<void> => {
  const query = req.query as unknown as TransactionQuery;

  const { items, total } = await transactionsService.listTransactions(req.user!.id, {
    type: query.type,
    categoryId: query.categoryId,
    search: query.search,
    startDate: query.startDate,
    endDate: query.endDate,
    page: query.page,
    limit: query.limit,
  });

  ApiResponse.ok(res, items, 'Transactions fetched', 200, buildPaginationMeta(query.page, query.limit, total));
};

export const getOne = async (req: Request, res: Response): Promise<void> => {
  const transaction = await transactionsService.getTransactionById(req.user!.id, req.params.id);
  ApiResponse.ok(res, transaction);
};

export const create = async (req: Request, res: Response): Promise<void> => {
  const transaction = await transactionsService.createTransaction(req.user!.id, req.body);
  ApiResponse.created(res, transaction, 'Transaction created');
};

export const update = async (req: Request, res: Response): Promise<void> => {
  const transaction = await transactionsService.updateTransaction(req.user!.id, req.params.id, req.body);
  ApiResponse.ok(res, transaction, 'Transaction updated');
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  await transactionsService.deleteTransaction(req.user!.id, req.params.id);
  ApiResponse.noContent(res);
};
