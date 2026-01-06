'use client';

import React, { useEffect, useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Header } from '@/components/layout/Header';
import { useApp } from '@/context/AppContext';
import { getTransactions, Transaction, DEFAULT_CATEGORIES } from '@/lib/db';
import { PieChart as PieIcon, BarChart3, LineChart as LineIcon } from 'lucide-react';
import { format, subMonths, startOfMonth, endOfMonth, eachMonthOfInterval } from 'date-fns';
import { ChartTypeBtn } from './components/ChartTypeBtn';
import { ChartsContainer } from './components/ChartsContainer';
import { InsightsList } from './components/InsightsList';

export default function StatsPage() {
    const { lang, formatMoney, refreshTrigger, t } = useApp();
    const [chartType, setChartType] = useState<'pie' | 'bar' | 'line'>('pie');
    const [expenseData, setExpenseData] = useState<any[]>([]);
    const [monthlyData, setMonthlyData] = useState<any[]>([]);
    const [insights, setInsights] = useState<string[]>([]);

    useEffect(() => {
        async function load() {
            const trans = await getTransactions();

            // 1. Expense Distribution Data
            const totalExpense = trans.filter(tr => tr.type === 'expense').reduce((sum, tr) => sum + tr.amount, 0);
            const data = DEFAULT_CATEGORIES.map(cat => {
                const total = trans
                    .filter(tr => tr.category === cat.name && tr.type === 'expense')
                    .reduce((sum, tr) => sum + tr.amount, 0);
                const percent = totalExpense > 0 ? (total / totalExpense) * 100 : 0;
                return {
                    name: cat.name,
                    value: total,
                    percent: percent.toFixed(1),
                    color: cat.color
                };
            }).filter(d => d.value > 0);
            setExpenseData(data);

            // 2. Monthly Trend Data (Last 6 months)
            const now = new Date();
            const months = eachMonthOfInterval({ start: subMonths(now, 5), end: now });
            const trend = months.map(m => {
                const mStart = startOfMonth(m);
                const mEnd = endOfMonth(m);
                const mTrans = trans.filter(tr => {
                    const d = new Date(tr.date);
                    return d >= mStart && d <= mEnd;
                });
                const income = mTrans.filter(tr => tr.type === 'income').reduce((sum, tr) => sum + tr.amount, 0);
                const expense = mTrans.filter(tr => tr.type === 'expense').reduce((sum, tr) => sum + tr.amount, 0);
                return {
                    month: format(m, 'MMM'),
                    income,
                    expense
                };
            });
            setMonthlyData(trend);

            // 3. Generate Insights
            const newInsights: string[] = [];
            data.forEach(d => {
                if (parseFloat(d.percent) > 40) {
                    const msg = t.stats.overspending
                        .replace('{category}', d.name)
                        .replace('{percent}', d.percent);
                    newInsights.push(msg);
                }
            });
            if (totalExpense > 0 && totalExpense > (trend.length > 0 ? trend[trend.length - 1].income : 0)) {
                newInsights.push(t.stats.exceedIncome);
            }
            setInsights(newInsights);
        }
        load();
    }, [lang, refreshTrigger, t]);

    return (
        <MainLayout>
            <Header title={t.stats.title} />
            <div className="tab-content" style={{ paddingBottom: '100px' }}>

                {/* Chart Type Toggles */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', padding: '20px 0' }}>
                    <ChartTypeBtn active={chartType === 'pie'} onClick={() => setChartType('pie')} icon={PieIcon} />
                    <ChartTypeBtn active={chartType === 'bar'} onClick={() => setChartType('bar')} icon={BarChart3} />
                    <ChartTypeBtn active={chartType === 'line'} onClick={() => setChartType('line')} icon={LineIcon} />
                </div>

                <ChartsContainer
                    chartType={chartType}
                    expenseData={expenseData}
                    monthlyData={monthlyData}
                    formatMoney={formatMoney}
                    t={t}
                />

                <InsightsList insights={insights} t={t} />
            </div>
        </MainLayout>
    );
}
