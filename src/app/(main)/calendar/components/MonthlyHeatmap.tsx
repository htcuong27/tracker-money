'use client';

import React from 'react';
import {
    format, startOfMonth, endOfMonth, eachDayOfInterval,
    isSameDay, getDay, addMonths, subMonths
} from 'date-fns';
import { vi } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Transaction } from '@/lib/db';

interface MonthlyHeatmapProps {
    selectedMonth: Date;
    setSelectedMonth: (date: Date) => void;
    transactions: Transaction[];
    formatMoney: (amount: number) => string;
    lang: string;
    selectedDay: Date;
    onSelectDay: (date: Date) => void;
}

export const MonthlyHeatmap: React.FC<MonthlyHeatmapProps> = ({
    selectedMonth, setSelectedMonth, transactions, formatMoney, lang, selectedDay, onSelectDay
}) => {
    const monthStart = startOfMonth(selectedMonth);
    const monthEnd = endOfMonth(selectedMonth);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    const startDayIdx = getDay(monthStart);
    const padding = Array.from({ length: (startDayIdx + 6) % 7 });

    return (
        <div className="glass-card" style={{ margin: '15px', padding: '20px', borderRadius: '25px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '25px' }}>
                <button
                    onClick={() => setSelectedMonth(subMonths(selectedMonth, 1))}
                    style={{ background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '12px', width: '36px', height: '36px', color: 'white' }}
                >
                    <ChevronLeft size={20} />
                </button>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                    {format(selectedMonth, 'MMMM yyyy', { locale: lang === 'vi' ? vi : undefined })}
                </h3>
                <button
                    onClick={() => setSelectedMonth(addMonths(selectedMonth, 1))}
                    style={{ background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '12px', width: '36px', height: '36px', color: 'white' }}
                >
                    <ChevronRight size={20} />
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', textAlign: 'center' }}>
                {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(d => (
                    <span key={d} style={{ color: '#555', fontSize: '0.7rem', fontWeight: 600, marginBottom: '10px' }}>{d}</span>
                ))}

                {padding.map((_, i) => <div key={`pad-${i}`} />)}

                {days.map(day => {
                    const dayTrans = transactions.filter(tr => isSameDay(new Date(tr.date), day));
                    const income = dayTrans.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
                    const expense = dayTrans.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
                    const isToday = isSameDay(day, new Date());
                    const isSelected = isSameDay(day, selectedDay);

                    const incLevel = income > 0 ? Math.min(Math.ceil(income / 500000), 4) : 0;
                    const expLevel = expense > 0 ? Math.min(Math.ceil(expense / 500000), 4) : 0;

                    return (
                        <div
                            key={day.toString()}
                            onClick={() => onSelectDay(day)}
                            style={{ position: 'relative', height: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                        >
                            <div style={{
                                position: 'absolute', inset: 0, borderRadius: '12px',
                                background: isSelected ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.03)',
                                border: isSelected ? '1px solid var(--accent-emerald)' : (isToday ? '1px solid rgba(16, 185, 129, 0.3)' : 'none'),
                                zIndex: 0,
                                transition: '0.2s'
                            }} />

                            <div style={{ display: 'flex', gap: '2px', alignItems: 'flex-end', height: '12px', marginBottom: '4px', zIndex: 1 }}>
                                {income > 0 && (
                                    <div style={{
                                        width: '6px', height: `${incLevel * 25}%`, minHeight: '3px',
                                        background: 'var(--accent-emerald)', borderRadius: '2px',
                                    }} />
                                )}
                                {expense > 0 && (
                                    <div style={{
                                        width: '6px', height: `${expLevel * 25}%`, minHeight: '3px',
                                        background: 'var(--accent-crimson)', borderRadius: '2px',
                                    }} />
                                )}
                            </div>

                            <span style={{ fontSize: '0.8rem', fontWeight: isSelected || isToday ? 800 : 500, color: isSelected || isToday ? 'var(--accent-emerald)' : '#fff', zIndex: 1 }}>
                                {format(day, 'd')}
                            </span>
                        </div>
                    );
                })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '25px', fontSize: '0.75rem', color: '#888' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '8px', height: '8px', background: 'var(--accent-emerald)', borderRadius: '2px' }} />
                    <span>Thu</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '8px', height: '8px', background: 'var(--accent-crimson)', borderRadius: '2px' }} />
                    <span>Chi</span>
                </div>
            </div>
        </div>
    );
};
