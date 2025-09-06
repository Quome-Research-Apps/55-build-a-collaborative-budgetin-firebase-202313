'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { formatCurrency } from '@/lib/utils';
import { CategoryIcon } from './category-icon';
import type { Budget } from '@/types';

interface BudgetsTabProps {
  budgets: Budget[];
  spending: Record<string, number>;
}

export function BudgetsTab({ budgets, spending }: BudgetsTabProps) {
  return (
    <div className="grid gap-6 mt-4 md:grid-cols-2 lg:grid-cols-3">
      {budgets.map((budget) => {
        const spent = spending[budget.category] || 0;
        const remaining = budget.amount - spent;
        const progress = (spent / budget.amount) * 100;
        return (
          <Card key={budget.category}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <CategoryIcon category={budget.category} className="h-4 w-4 text-muted-foreground" />
                {budget.category}
              </CardTitle>
              <span className="text-sm font-medium">{formatCurrency(budget.amount)}</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(spent)}</div>
              <p className="text-xs text-muted-foreground">
                {formatCurrency(remaining)} remaining
              </p>
              <Progress value={progress} className="mt-4 h-2" />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
