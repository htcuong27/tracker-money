'use client';

import React, { useEffect, useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Header } from '@/components/layout/Header';
import { useApp } from '@/context/AppContext';
import { getTransactions, Transaction, DEFAULT_CATEGORIES } from '@/lib/db';
import { MonthlyHeatmap } from './components/MonthlyHeatmap';
import { format, isSameDay } from 'date-fns';
import { vi } from 'date-fns/locale';
import { motion } from 'framer-motion';

export default function CalendarPage() {
    const { lang, formatMoney, t } = useApp();
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [selectedMonth, setSelectedMonth] = useState(new Date());
    const [selectedDay, setSelectedDay] = useState(new Date());

    useEffect(() => {
        async function load() {
            const tData = await getTransactions();
            setTransactions(tData);
        }
        load();
    }, []);

    const dayTransactions = transactions.filter(tr => isSameDay(new Date(tr.date), selectedDay));

    return (
        <MainLayout>
            <Header title={t.nav.calendar} />

            <div className="tab-content" style={{ paddingBottom: '110px' }}>
                <MonthlyHeatmap
                    selectedMonth={selectedMonth}
                    setSelectedMonth={setSelectedMonth}
                    transactions={transactions}
                    formatMoney={formatMoney}
                    lang={lang}
                    selectedDay={selectedDay}
                    onSelectDay={setSelectedDay}
                />

                <div style={{ padding: '0 15px', marginTop: '20px' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>{format(selectedDay, 'PPPP', { locale: lang === 'vi' ? vi : undefined })}</span>
                    </h4>

                    {dayTransactions.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {dayTransactions.map(tr => {
                                return (
                                    <motion.div
                                        key={tr.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="glass-card"
                                        style={{ padding: '15px', borderRadius: '18px', display: 'flex', alignItems: 'center', gap: '15px' }}
                                    >
                                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: tr.type === 'income' ? 'var(--accent-emerald)' : 'var(--accent-crimson)' }} />
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{tr.category}</p>
                                            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{tr.note}</p>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <p style={{ fontWeight: 700, color: tr.type === 'income' ? 'var(--accent-emerald)' : 'var(--accent-crimson)', fontSize: '0.95rem' }}>
                                                {tr.type === 'income' ? '+' : '-'}{formatMoney(tr.amount)}
                                            </p>
                                            <p style={{ fontSize: '0.65rem', color: '#555' }}>{format(new Date(tr.date), 'HH:mm')}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    ) : (
                        <p style={{ textAlign: 'center', color: '#555', fontSize: '0.9rem', padding: '40px 0' }}>
                            {lang === 'vi' ? 'Không có giao dịch nào' : 'No transactions'}
                        </p>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
