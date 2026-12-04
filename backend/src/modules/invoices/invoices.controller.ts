import { Request, Response } from 'express';
import { ApiResponse, buildPaginationMeta } from '../../utils/ApiResponse';
import { InvoiceQuery } from './invoices.validation';
import * as invoicesService from './invoices.service';

export const list = async (req: Request, res: Response): Promise<void> => {
  const query = req.query as unknown as InvoiceQuery;

  const { items, total } = await invoicesService.listInvoices(req.user!.id, {
    status: query.status,
    search: query.search,
    page: query.page,
    limit: query.limit,
  });

  ApiResponse.ok(res, items, 'Invoices fetched', 200, buildPaginationMeta(query.page, query.limit, total));
};

export const getOne = async (req: Request, res: Response): Promise<void> => {
  const invoice = await invoicesService.getInvoiceById(req.user!.id, req.params.id);
  ApiResponse.ok(res, invoice);
};

export const create = async (req: Request, res: Response): Promise<void> => {
  const invoice = await invoicesService.createInvoice(req.user!.id, req.body);
  ApiResponse.created(res, invoice, 'Invoice created');
};

export const update = async (req: Request, res: Response): Promise<void> => {
  const invoice = await invoicesService.updateInvoice(req.user!.id, req.params.id, req.body);
  ApiResponse.ok(res, invoice, 'Invoice updated');
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  await invoicesService.deleteInvoice(req.user!.id, req.params.id);
  ApiResponse.noContent(res);
};
