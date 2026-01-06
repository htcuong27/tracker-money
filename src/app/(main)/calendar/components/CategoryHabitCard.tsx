'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, ShoppingBag, Car, Home, Tag, Check } from 'lucide-react';
import {
    isSameDay, subDays, startOfWeek,
    eachDayOfInterval, addDays
} from 'date-fns';
import { Transaction } from '@/lib/db';

interface CategoryHabitCardProps {
    cat: any;
    view: 'today' | 'weekly' | 'overall';
    transactions: Transaction[];
    formatMoney: (amount: number) => string;
    theme: {
        main: string;
        light: string;
        semi: string;
    };
}

export const CategoryHabitCard: React.FC<CategoryHabitCardProps> = ({
    cat, view, transactions, formatMoney, theme
}) => {
    const now = new Date();
    const weekStart = startOfWeek(now);
    const dayIcons: any = {
        'Food': Utensils,
        'Shopping': ShoppingBag,
        'Transport': Car,
        'Housing': Home,
        'Other': Tag
    };
    const Icon = dayIcons[cat.name] || Tag;

    // Filter today's transactions for this category
    const todayTrans = transactions.filter((tr: any) => isSameDay(new Date(tr.date), now));
    const todayTotal = todayTrans.reduce((s: number, tr: any) => s + tr.amount, 0);

    return (
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="glass-card"
            style={{
                marginBottom: '20px', padding: '20px', borderRadius: '25px',
                background: `linear-gradient(135deg, ${theme.light} 0%, rgba(10,10,10,0.8) 100%)`,
                border: `1px solid ${theme.semi}`
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                    <div style={{
                        width: '50px', height: '50px', borderRadius: '18px',
                        background: theme.semi, display: 'flex', alignItems: 'center', justifyContent: 'center', color: theme.main
                    }}>
                        <Icon size={24} />
                    </div>
                    <div>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{cat.name}</h4>
                        <p style={{ fontSize: '0.8rem', color: theme.main, fontWeight: 600 }}>
                            {formatMoney(todayTotal)} Today
                        </p>
                    </div>
                </div>
                <div style={{ padding: '8px', borderRadius: '50%', display: 'flex', background: todayTrans.length > 0 ? theme.main : 'rgba(255,255,255,0.05)', color: todayTrans.length > 0 ? 'black' : 'white' }}>
                    <Check size={16} strokeWidth={3} />
                </div>
            </div>

            {view === 'overall' && (
                <div style={{ display: 'grid', gridTemplateRows: 'repeat(5, 12px)', gridAutoFlow: 'column', gap: '4px', overflowX: 'auto', padding: '5px 0' }}>
                    {Array.from({ length: 90 }).map((_, idx) => {
                        const date = subDays(now, 89 - idx);
                        const dayTrans = transactions.filter((tr: any) => isSameDay(new Date(tr.date), date));
                        return (
                            <div
                                key={idx}
                                style={{
                                    width: '12px', height: '12px', borderRadius: '3px',
                                    background: dayTrans.length > 0 ? theme.main : 'rgba(255,255,255,0.05)',
                                    opacity: dayTrans.length > 0 ? 0.4 + (dayTrans.length * 0.2) : 1
                                }}
                            />
                        );
                    })}
                </div>
            )}

            {view === 'weekly' && (
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
                    {Array.from({ length: 7 }).map((_, idx) => {
                        const day = eachDayOfInterval({ start: weekStart, end: addDays(weekStart, 6) })[idx];
                        const hasTrans = transactions.some((tr: any) => isSameDay(new Date(tr.date), day));
                        const isToday = isSameDay(day, now);
                        const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

                        return (
                            <div key={idx} style={{ textAlign: 'center' }}>
                                <p style={{ fontSize: '0.7rem', marginBottom: '8px', color: isToday ? theme.main : 'var(--text-secondary)' }}>
                                    {dayLabels[idx]}
                                </p>
                                <div style={{
                                    width: '32px', height: '32px', borderRadius: '50%',
                                    background: hasTrans ? theme.main : 'rgba(255,255,255,0.05)',
                                    border: isToday ? `2px solid ${theme.main}` : 'none',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: hasTrans ? 'black' : 'transparent'
                                }}>
                                    <Check size={14} strokeWidth={4} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {view === 'today' && (
                <div style={{ marginTop: '10px' }}>
                    {todayTrans.length > 0 ? (
                        todayTrans.map((tr: any) => (
                            <div key={tr.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>{tr.note || 'No note'}</span>
                                <span style={{ fontWeight: 600 }}>{formatMoney(tr.amount)}</span>
                            </div>
                        ))
                    ) : (
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>No transactions recorded for today.</p>
                    )}
                </div>
            )}
        </motion.div>
    );
};
