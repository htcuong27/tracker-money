'use client';

import React, { useEffect, useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Header } from '@/components/layout/Header';
import { useApp } from '@/context/AppContext';
import { deleteTransaction, getSummary, getTransactions, DEFAULT_CATEGORIES, Transaction } from '@/lib/db';
import { History as HistoryIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TransactionForm } from '@/components/ui/TransactionForm';
import { BalanceCard } from './components/BalanceCard';
import { TransactionItem } from './components/TransactionItem';

export default function DashboardPage() {
    const { lang, formatMoney, refreshTrigger, triggerRefresh, t } = useApp();
    const [summary, setSummary] = useState({ balance: 0, income: 0, expense: 0 });
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

    const loadData = async () => {
        const [s, tData] = await Promise.all([getSummary(), getTransactions()]);
        setSummary(s);
        setTransactions(tData.reverse());
    };

    useEffect(() => {
        loadData();
    }, [refreshTrigger]);

    const handleDelete = async (id: number) => {
        await deleteTransaction(id);
        loadData();
        triggerRefresh();
    };

    return (
        <MainLayout>
            <Header title={t.nav.home} />
            <div className="tab-content" style={{ paddingBottom: '100px' }}>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <BalanceCard
                        summary={summary}
                        formatMoney={formatMoney}
                        t={t}
                    />

                    <div className="section-title">
                        <span>{t.dashboard.recent}</span>
                        <HistoryIcon size={18} color="var(--text-secondary)" />
                    </div>

                    <div className="transaction-list" style={{ overflow: 'hidden' }}>
                        {transactions.slice(0, 20).map((tr) => (
                            <TransactionItem
                                key={tr.id}
                                tr={tr}
                                lang={lang}
                                formatMoney={formatMoney}
                                onEdit={() => setEditingTransaction(tr)}
                                onDelete={() => tr.id && handleDelete(tr.id)}
                                t={t}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>

            <AnimatePresence>
                {editingTransaction && (
                    <TransactionForm
                        initialData={editingTransaction}
                        onClose={() => setEditingTransaction(null)}
                        onSuccess={() => {
                            loadData();
                            setEditingTransaction(null);
                        }}
                    />
                )}
            </AnimatePresence>
        </MainLayout>
    );
}
