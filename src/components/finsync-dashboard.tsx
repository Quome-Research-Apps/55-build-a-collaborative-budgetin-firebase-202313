'use client';

import { useState, useMemo } from 'react';
import type { Transaction, Budget } from '@/types';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import { Header } from '@/components/header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { OverviewTab } from './overview-tab';
import { TransactionsTab } from './transactions-tab';
import { BudgetsTab } from './budgets-tab';
import { mockTransactions, mockBudgets } from '@/lib/data';

export function FinsyncDashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [budgets] = useState<Budget[]>(mockBudgets);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    setTransactions(prev => [
      { ...transaction, id: (prev.length + 1).toString(), date: new Date().toISOString().split('T')[0] },
      ...prev,
    ]);
  };

  const spendingByCategory = useMemo(() => {
    return transactions
      .filter(t => t.amount > 0)
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<string, number>);
  }, [transactions]);
  
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/40">
        <AppSidebar />
        <SidebarInset className="flex flex-col bg-background">
          <Header title="Dashboard" />
          <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
            <Tabs defaultValue="overview">
              <TabsList className="grid w-full grid-cols-3 md:w-auto">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="transactions">Transactions</TabsTrigger>
                <TabsTrigger value="budgets">Budgets</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <OverviewTab budgets={budgets} spending={spendingByCategory} />
              </TabsContent>
              <TabsContent value="transactions">
                <TransactionsTab transactions={transactions} addTransaction={addTransaction} />
              </TabsContent>
              <TabsContent value="budgets">
                <BudgetsTab budgets={budgets} spending={spendingByCategory} />
              </TabsContent>
            </Tabs>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
