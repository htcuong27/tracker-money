'use client';

import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface BalanceCardProps {
    summary: {
        balance: number;
        income: number;
        expense: number;
    };
    formatMoney: (amount: number) => string;
    t: any;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({ summary, formatMoney, t }) => {
    return (
        <section className="glass-card balance-card" style={{ margin: '15px' }}>
            <p className="summary-label">{t.dashboard.balance}</p>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, margin: '10px 0' }}>
                {formatMoney(summary.balance)}
            </h2>
            <div className="summary-grid">
                <div className="summary-item">
                    <TrendingUp size={18} color="var(--accent-emerald)" />
                    <span className="summary-label">{t.transaction.income}</span>
                    <span className="summary-value" style={{ color: 'var(--accent-emerald)' }}>+{formatMoney(summary.income)}</span>
                </div>
                <div className="summary-item">
                    <TrendingDown size={18} color="var(--accent-crimson)" />
                    <span className="summary-label">{t.transaction.expense}</span>
                    <span className="summary-value" style={{ color: 'var(--accent-crimson)' }}>-{formatMoney(summary.expense)}</span>
                </div>
            </div>
        </section>
    );
};
