import { Category, Prisma, TransactionType } from '@prisma/client';
import { prisma } from '../../config/database';
import { AppError } from '../../utils/AppError';

export interface CategoryWithCount extends Category {
  transactionCount: number;
}

const serialize = (
  category: Category & { _count?: { transactions: number } },
): CategoryWithCount => ({
  id: category.id,
  name: category.name,
  type: category.type,
  color: category.color,
  userId: category.userId,
  createdAt: category.createdAt,
  updatedAt: category.updatedAt,
  transactionCount: category._count?.transactions ?? 0,
});

export const listCategories = async (
  userId: string,
  type?: TransactionType,
): Promise<CategoryWithCount[]> => {
  const categories = await prisma.category.findMany({
    where: { userId, ...(type ? { type } : {}) },
    orderBy: { name: 'asc' },
    include: { _count: { select: { transactions: true } } },
  });

  return categories.map(serialize);
};

export const getCategoryById = async (userId: string, id: string): Promise<Category> => {
  const category = await prisma.category.findFirst({ where: { id, userId } });

  if (!category) {
    throw AppError.notFound('Category not found');
  }

  return category;
};

export const createCategory = async (
  userId: string,
  input: { name: string; type: TransactionType; color?: string },
): Promise<Category> => {
  const existing = await prisma.category.findFirst({
    where: { userId, name: input.name },
    select: { id: true },
  });

  if (existing) {
    throw AppError.conflict('A category with this name already exists');
  }

  return prisma.category.create({
    data: {
      userId,
      name: input.name,
      type: input.type,
      ...(input.color ? { color: input.color } : {}),
    },
  });
};

export const updateCategory = async (
  userId: string,
  id: string,
  input: { name?: string; type?: TransactionType; color?: string },
): Promise<Category> => {
  await getCategoryById(userId, id);

  if (input.name) {
    const duplicate = await prisma.category.findFirst({
      where: { userId, name: input.name, NOT: { id } },
      select: { id: true },
    });

    if (duplicate) {
      throw AppError.conflict('A category with this name already exists');
    }
  }

  return prisma.category.update({
    where: { id },
    data: {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.type !== undefined ? { type: input.type } : {}),
      ...(input.color !== undefined ? { color: input.color } : {}),
    },
  });
};

export const deleteCategory = async (userId: string, id: string): Promise<void> => {
  await getCategoryById(userId, id);
  await prisma.category.delete({ where: { id } });
};

export const buildCategoryWhere = (userId: string): Prisma.CategoryWhereInput => ({ userId });
