'use client';

import React from 'react';
import {
    format, startOfMonth, endOfMonth,
    isSameDay, subMonths, addMonths
} from 'date-fns';
import { vi } from 'date-fns/locale';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Transaction, DEFAULT_CATEGORIES } from '@/lib/db';

interface StatsViewProps {
    selectedMonth: Date;
    transactions: Transaction[];
    lang: string;
    formatMoney: (amount: number) => string;
    setSelectedMonth: (date: Date) => void;
}

export const StatsView: React.FC<StatsViewProps> = ({
    selectedMonth, transactions, lang, formatMoney, setSelectedMonth
}) => {
    const monthStart = startOfMonth(selectedMonth);
    const monthEnd = endOfMonth(selectedMonth);

    const monthTransactions = transactions.filter(tr => {
        const d = new Date(tr.date);
        return d >= monthStart && d <= monthEnd;
    });

    const incomeTotal = monthTransactions.filter(tr => tr.type === 'income').reduce((s, tr) => s + tr.amount, 0);
    const expenseTotal = monthTransactions.filter(tr => tr.type === 'expense').reduce((s, tr) => s + tr.amount, 0);

    const expenseByCat = DEFAULT_CATEGORIES.filter(c => c.type === 'expense').map(cat => ({
        ...cat,
        total: monthTransactions.filter(tr => tr.category === cat.name).reduce((s, tr) => s + tr.amount, 0)
    })).filter(c => c.total > 0).sort((a, b) => b.total - a.total);

    const incomeByCat = DEFAULT_CATEGORIES.filter(c => c.type === 'income').map(cat => ({
        ...cat,
        total: monthTransactions.filter(tr => tr.category === cat.name).reduce((s, tr) => s + tr.amount, 0)
    })).filter(c => c.total > 0).sort((a, b) => b.total - a.total);

    return (
        <div style={{ padding: '0 20px' }}>
            <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', padding: '10px 0', marginBottom: '20px' }}>
                {[subMonths(new Date(), 2), subMonths(new Date(), 1), new Date(), addMonths(new Date(), 1)].map((m, i) => (
                    <div
                        key={i}
                        onClick={() => setSelectedMonth(m)}
                        style={{
                            padding: '10px 20px', borderRadius: '15px', whiteSpace: 'nowrap',
                            background: isSameDay(startOfMonth(m), monthStart) ? '#10b981' : 'rgba(255,255,255,0.05)',
                            color: isSameDay(startOfMonth(m), monthStart) ? 'black' : 'white',
                            fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer'
                        }}
                    >
                        {format(m, 'MMMM', { locale: lang === 'vi' ? vi : undefined })}
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                {/* Expense Group */}
                <div className="glass-card" style={{ padding: '20px', borderRadius: '30px', background: '#0f0f0f' }}>
                    <div style={{ border: '2px solid #ff4d4d', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ff4d4d', marginBottom: '15px' }}>
                        <ArrowUpRight size={18} />
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                        <p style={{ color: '#888', fontSize: '0.8rem' }}>{lang === 'vi' ? 'Tổng chi' : 'Total Exp'}</p>
                        <p style={{ fontSize: '1rem', fontWeight: 700 }}>-{formatMoney(expenseTotal)}</p>
                    </div>
                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', marginBottom: '15px' }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {expenseByCat.map(cat => (
                            <div key={cat.name} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem' }}>🍱</div>
                                <div>
                                    <p style={{ fontSize: '0.7rem', color: '#888' }}>{cat.name}</p>
                                    <p style={{ fontSize: '0.8rem', fontWeight: 600 }}>-{formatMoney(cat.total)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Income Group */}
                <div className="glass-card" style={{ padding: '20px', borderRadius: '30px', background: '#0f0f0f' }}>
                    <div style={{ border: '2px solid #10b981', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981', marginBottom: '15px' }}>
                        <ArrowDownRight size={18} />
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                        <p style={{ color: '#888', fontSize: '0.8rem' }}>{lang === 'vi' ? 'Tổng thu' : 'Total Inc'}</p>
                        <p style={{ fontSize: '1rem', fontWeight: 700 }}>+{formatMoney(incomeTotal)}</p>
                    </div>
                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', marginBottom: '15px' }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {incomeByCat.map(cat => (
                            <div key={cat.name} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem' }}>💵</div>
                                <div>
                                    <p style={{ fontSize: '0.7rem', color: '#888' }}>{cat.name}</p>
                                    <p style={{ fontSize: '0.8rem', fontWeight: 600 }}>+{formatMoney(cat.total)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
