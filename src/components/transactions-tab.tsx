'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { format, parseISO } from 'date-fns';
import { formatCurrency } from '@/lib/utils';
import { CategoryIcon } from './category-icon';
import { AddExpenseDialog } from './add-expense-dialog';
import type { Transaction } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { exportTransactionsToCsv } from '@/app/actions';
import { Download, PlusCircle } from 'lucide-react';

interface TransactionsTabProps {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

export function TransactionsTab({ transactions, addTransaction }: TransactionsTabProps) {
  const { toast } = useToast();

  const handleExport = async () => {
    try {
      const csvString = await exportTransactionsToCsv(transactions);
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'transactions.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast({
        title: 'Export Successful',
        description: 'Your transactions have been exported.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Export Failed',
        description: 'Could not export transactions. Please try again.',
      });
    }
  };
  
  return (
    <Card className="mt-4">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Transactions</CardTitle>
            <CardDescription>View and manage all your expenses and income.</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <AddExpenseDialog onAddExpense={addTransaction} />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell className="font-medium">{transaction.description}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="flex items-center gap-2 w-fit">
                    <CategoryIcon category={transaction.category} className="h-4 w-4" />
                    {transaction.category}
                  </Badge>
                </TableCell>
                <TableCell className={`text-right font-semibold ${transaction.amount < 0 ? 'text-green-600' : 'text-foreground'}`}>
                  {formatCurrency(transaction.amount)}
                </TableCell>
                <TableCell>{format(parseISO(transaction.date), 'MMM d, yyyy')}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
