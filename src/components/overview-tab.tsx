'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '@/lib/utils';
import type { Budget } from '@/types';

interface OverviewTabProps {
  budgets: Budget[];
  spending: Record<string, number>;
}

export function OverviewTab({ budgets, spending }: OverviewTabProps) {
  const totalBudget = useMemo(() => budgets.reduce((sum, b) => sum + b.amount, 0), [budgets]);
  const totalSpending = useMemo(() => Object.values(spending).reduce((sum, s) => sum + s, 0), [spending]);

  const chartData = useMemo(() => {
    return budgets.map(budget => ({
      category: budget.category,
      budget: budget.amount,
      spent: spending[budget.category] || 0,
    }));
  }, [budgets, spending]);
  
  return (
    <div className="grid gap-6 mt-4">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Total Spending</CardTitle>
            <CardDescription>This month</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{formatCurrency(totalSpending)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Budget</CardTitle>
            <CardDescription>This month</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{formatCurrency(totalBudget)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Remaining Budget</CardTitle>
            <CardDescription>This month</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{formatCurrency(totalBudget - totalSpending)}</p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Spending by Category</CardTitle>
          <CardDescription>A visual breakdown of your spending vs. budget.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={60} />
                <YAxis tickFormatter={(value) => `$${value}`} />
                <ChartTooltip
                  content={<ChartTooltipContent labelFormatter={(label) => `${label}`} />}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="spent" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} name="Spent" />
                <Bar dataKey="budget" fill="var(--color-chart-2)" radius={[4, 4, 0, 0]} name="Budget" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
