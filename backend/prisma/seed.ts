import { PrismaClient, TransactionType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const seedDate = (monthsBack: number, preferredDay: number): Date => {
  const now = new Date();

  if (monthsBack === 0) {
    const daysAgo = Math.max(0, now.getDate() - preferredDay);
    return new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
  }

  const target = new Date(now);
  target.setMonth(target.getMonth() - monthsBack);
  target.setDate(preferredDay);
  target.setHours(12, 0, 0, 0);
  return target;
};

async function main(): Promise<void> {
  const password = await bcrypt.hash('Password123!', 10);

  const user = await prisma.user.upsert({
    where: { email: 'demo@flowledger.dev' },
    update: { name: 'Demo User', businessName: 'FlowLedger Studio' },
    create: {
      name: 'Demo User',
      email: 'demo@flowledger.dev',
      password,
      businessName: 'FlowLedger Studio',
      currency: 'USD',
    },
  });

  const categorySeed = [
    { name: 'Freelance', type: TransactionType.INCOME, color: '#22c55e' },
    { name: 'Consulting', type: TransactionType.INCOME, color: '#0ea5e9' },
    { name: 'Rent', type: TransactionType.EXPENSE, color: '#ef4444' },
    { name: 'Software', type: TransactionType.EXPENSE, color: '#8b5cf6' },
    { name: 'Marketing', type: TransactionType.EXPENSE, color: '#f97316' },
    { name: 'Travel', type: TransactionType.EXPENSE, color: '#14b8a6' },
  ];

  const categories: { id: string; name: string }[] = [];
  for (const seed of categorySeed) {
    const category = await prisma.category.upsert({
      where: { userId_name: { userId: user.id, name: seed.name } },
      update: { color: seed.color, type: seed.type },
      create: { ...seed, userId: user.id },
    });
    categories.push(category);
  }

  const byName = (name: string) => {
    const category = categories.find((entry) => entry.name === name);
    if (!category) throw new Error(`Missing category ${name}`);
    return category;
  };

  const transactionSeed = [
    { type: TransactionType.INCOME, amount: 4800, description: 'Website redesign', monthsBack: 0, day: 3, category: 'Freelance' },
    { type: TransactionType.INCOME, amount: 1200, description: 'Brand strategy session', monthsBack: 0, day: 7, category: 'Consulting' },
    { type: TransactionType.EXPENSE, amount: 1850, description: 'Office rent', monthsBack: 0, day: 1, category: 'Rent' },
    { type: TransactionType.EXPENSE, amount: 240, description: 'Design tools subscription', monthsBack: 0, day: 5, category: 'Software' },
    { type: TransactionType.EXPENSE, amount: 620, description: 'Ad campaign', monthsBack: 0, day: 9, category: 'Marketing' },
    { type: TransactionType.INCOME, amount: 5200, description: 'Mobile app build', monthsBack: 1, day: 12, category: 'Freelance' },
    { type: TransactionType.EXPENSE, amount: 1850, description: 'Office rent', monthsBack: 1, day: 1, category: 'Rent' },
    { type: TransactionType.EXPENSE, amount: 310, description: 'Cloud hosting', monthsBack: 1, day: 14, category: 'Software' },
    { type: TransactionType.EXPENSE, amount: 980, description: 'Client trip to Berlin', monthsBack: 1, day: 18, category: 'Travel' },
    { type: TransactionType.INCOME, amount: 3600, description: 'Retainer - Acme', monthsBack: 2, day: 6, category: 'Consulting' },
    { type: TransactionType.EXPENSE, amount: 1850, description: 'Office rent', monthsBack: 2, day: 1, category: 'Rent' },
    { type: TransactionType.EXPENSE, amount: 450, description: 'Content production', monthsBack: 2, day: 20, category: 'Marketing' },
    { type: TransactionType.INCOME, amount: 7100, description: 'E-commerce platform', monthsBack: 3, day: 8, category: 'Freelance' },
    { type: TransactionType.EXPENSE, amount: 1850, description: 'Office rent', monthsBack: 3, day: 1, category: 'Rent' },
    { type: TransactionType.EXPENSE, amount: 540, description: 'Team offsite travel', monthsBack: 3, day: 22, category: 'Travel' },
  ];

  await prisma.transaction.deleteMany({ where: { userId: user.id } });

  await prisma.transaction.createMany({
    data: transactionSeed.map((item) => ({
      userId: user.id,
      type: item.type,
      amount: item.amount,
      description: item.description,
      date: seedDate(item.monthsBack, item.day),
      categoryId: byName(item.category).id,
    })),
  });

  const existingInvoice = await prisma.invoice.findUnique({
    where: { userId_number: { userId: user.id, number: 'INV-0001' } },
  });

  if (!existingInvoice) {
    const items = [
      { description: 'Discovery workshop', quantity: 1, unitPrice: 900 },
      { description: 'UI/UX design', quantity: 1, unitPrice: 2400 },
      { description: 'Frontend implementation', quantity: 40, unitPrice: 75 },
    ];

    const total = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
    const now = new Date();
    const issueDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const dueDate = new Date(now);
    dueDate.setDate(dueDate.getDate() + 30);
    dueDate.setHours(12, 0, 0, 0);

    await prisma.invoice.create({
      data: {
        userId: user.id,
        number: 'INV-0001',
        clientName: 'Acme Corporation',
        clientEmail: 'billing@acme.test',
        status: 'SENT',
        issueDate,
        dueDate,
        notes: 'Thank you for your business.',
        total,
        items: { create: items },
      },
    });
  }

  // eslint-disable-next-line no-console
  console.log('✅ Seed complete. Demo login: demo@flowledger.dev / Password123!');
}

main()
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error('❌ Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

