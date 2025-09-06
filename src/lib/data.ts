import type { Transaction, Budget, Category } from '@/types';

export const mockTransactions: Transaction[] = [
  { id: '1', description: 'Grocery shopping at Market', amount: 150.75, date: '2024-07-20', category: 'Groceries' },
  { id: '2', description: 'Monthly rent payment', amount: 1200.00, date: '2024-07-01', category: 'Rent' },
  { id: '3', description: 'Electricity bill', amount: 75.50, date: '2024-07-15', category: 'Utilities' },
  { id: '4', description: 'Dinner with friends', amount: 65.00, date: '2024-07-18', category: 'Restaurants' },
  { id: '5', description: 'New shoes', amount: 120.00, date: '2024-07-10', category: 'Shopping' },
  { id: '6', description: 'Gas for car', amount: 50.00, date: '2024-07-12', category: 'Transportation' },
  { id: '7', description: 'Movie tickets', amount: 25.00, date: '2024-07-05', category: 'Entertainment' },
  { id: '8', description: 'Salary deposit', amount: -3000.00, date: '2024-07-01', category: 'Salary' },
  { id: '9', description: 'Pharmacy visit', amount: 30.25, date: '2024-07-22', category: 'Healthcare' },
  { id: '10', description: 'Birthday gift for mom', amount: 50.00, date: '2024-07-25', category: 'Gifts' },
];

export const mockBudgets: Budget[] = [
  { category: 'Groceries', amount: 400 },
  { category: 'Entertainment', amount: 150 },
  { category: 'Utilities', amount: 200 },
  { category: 'Transportation', amount: 150 },
  { category: 'Rent', amount: 1200 },
  { category: 'Shopping', amount: 250 },
  { category: 'Restaurants', amount: 200 },
  { category: 'Healthcare', amount: 100 },
  { category: 'Gifts', amount: 100 },
  { category: 'Other', amount: 50 },
];
