'use server';
import { suggestTransactionCategory } from '@/ai/flows/suggest-transaction-category';
import type { Transaction, Category } from '@/types';

export async function getCategorySuggestion(description: string): Promise<Category | null> {
  if (!description) {
    return null;
  }
  try {
    const result = await suggestTransactionCategory({ description });
    return result.category as Category;
  } catch (error) {
    console.error('Error getting category suggestion:', error);
    return null;
  }
}

export async function exportTransactionsToCsv(transactions: Transaction[]): Promise<string> {
  if (transactions.length === 0) {
    return '';
  }

  const headers = ['ID', 'Description', 'Category', 'Amount', 'Date'];
  const rows = transactions.map(t =>
    [t.id, `"${t.description.replace(/"/g, '""')}"`, t.category, t.amount, t.date].join(',')
  );

  return [headers.join(','), ...rows].join('\n');
}
