export const categories = [
  'Groceries',
  'Entertainment',
  'Utilities',
  'Transportation',
  'Rent',
  'Salary',
  'Shopping',
  'Restaurants',
  'Travel',
  'Bills',
  'Healthcare',
  'Education',
  'Investments',
  'Personal Care',
  'Gifts',
  'Other',
] as const;

export type Category = (typeof categories)[number];

export type Transaction = {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: Category;
};

export type Budget = {
  category: Category;
  amount: number;
};
