'use client';

import React, { useState, useEffect } from 'react';
import { X, Plus, Calendar as CalendarIcon, Tag, Save, PlusCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { addTransaction, updateTransaction, Transaction, Category, addCategory } from '@/lib/db';
import { useApp } from '@/context/AppContext';
import { format } from 'date-fns';

interface TransactionFormProps {
    onClose: () => void;
    onSuccess: () => void;
    initialData?: Transaction; // For editing
}

export function TransactionForm({ onClose, onSuccess, initialData }: TransactionFormProps) {
    const { lang, categories, refreshCategories, triggerRefresh, t } = useApp();

    const [amount, setAmount] = useState(initialData ? initialData.amount.toString() : '');
    const [displayAmount, setDisplayAmount] = useState(initialData ? formatNumber(initialData.amount) : '');
    const [type, setType] = useState<'income' | 'expense'>(initialData ? initialData.type : 'expense');
    const [category, setCategory] = useState(initialData ? initialData.category : 'Food');
    const [note, setNote] = useState(initialData ? initialData.note : '');
    const [date, setDate] = useState(initialData ? initialData.date.split('T')[0] : format(new Date(), 'yyyy-MM-dd'));

    const [showAddCategory, setShowAddCategory] = useState(false);
    const [newCatName, setNewCatName] = useState('');

    function formatNumber(val: string | number) {
        const num = typeof val === 'string' ? val.replace(/\D/g, '') : val.toString();
        if (!num) return '';
        return new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US').format(parseInt(num));
    }

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/\D/g, '');
        setAmount(raw);
        setDisplayAmount(formatNumber(raw));
    };

    const handleAddCustomCategory = async () => {
        if (!newCatName) return;
        await addCategory({
            name: newCatName,
            icon: 'Tag',
            color: type === 'income' ? '#10b981' : '#ef4444',
            type: type
        });
        setNewCatName('');
        setShowAddCategory(false);
        await refreshCategories();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount) return;

        const data: Transaction = {
            amount: parseFloat(amount),
            type,
            category,
            note,
            date: new Date(date).toISOString(),
        };

        if (initialData?.id) {
            await updateTransaction({ ...data, id: initialData.id });
        } else {
            await addTransaction(data);
        }

        triggerRefresh();
        onSuccess();
        onClose();
    };

    return (
        <div
            className="modal-overlay"
            style={{
                position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)',
                zIndex: 1500, display: 'flex', alignItems: 'flex-end',
                backdropFilter: 'blur(8px)'
            }}
            onClick={onClose}
        >
            <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="glass-card"
                style={{
                    width: '100%', borderRadius: '30px 30px 0 0', padding: '30px',
                    background: '#0a0a0a', maxHeight: '90vh', overflowY: 'auto'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '25px', alignItems: 'center' }}>
                    <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>{initialData ? t.transaction.editTrans : t.transaction.addTrans}</h2>
                    <button
                        onClick={onClose}
                        style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Amount Input */}
                    <div style={{ marginBottom: '20px' }}>
                        <label className="summary-label">{t.common.amount}</label>
                        <input
                            type="text"
                            autoFocus
                            className="input-field"
                            style={{ fontSize: '2.5rem', fontWeight: 800, padding: '10px 0', background: 'transparent', border: 'none', borderBottom: '1px solid var(--glass-border)', borderRadius: 0 }}
                            value={displayAmount}
                            onChange={handleAmountChange}
                            placeholder="0"
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                        <button
                            type="button" className="primary-btn"
                            style={{ flex: 1, height: '50px', borderRadius: '15px', background: type === 'expense' ? 'var(--accent-crimson)' : 'rgba(255,255,255,0.05)', transition: '0.2s' }}
                            onClick={() => setType('expense')}
                        >{t.transaction.expense}</button>
                        <button
                            type="button" className="primary-btn"
                            style={{ flex: 1, height: '50px', borderRadius: '15px', background: type === 'income' ? 'var(--accent-emerald)' : 'rgba(255,255,255,0.05)', transition: '0.2s' }}
                            onClick={() => setType('income')}
                        >{t.transaction.income}</button>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <label className="summary-label">{t.common.date}</label>
                        <input
                            type="date"
                            className="input-field"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            style={{ height: '55px' }}
                        />
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <label className="summary-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                            {t.transaction.category}
                            <PlusCircle size={16} style={{ cursor: 'pointer' }} onClick={() => setShowAddCategory(!showAddCategory)} />
                        </label>

                        {showAddCategory && (
                            <div style={{ display: 'flex', gap: '8px', marginBottom: '15px', animation: 'fadeIn 0.3s' }}>
                                <input
                                    className="input-field"
                                    style={{ marginBottom: 0, flex: 1 }}
                                    placeholder={t.transaction.customCat}
                                    value={newCatName}
                                    onChange={(e) => setNewCatName(e.target.value)}
                                />
                                <button type="button" className="primary-btn" style={{ width: 'auto', padding: '0 20px' }} onClick={handleAddCustomCategory}>
                                    {t.transaction.addCat}
                                </button>
                            </div>
                        )}

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', maxHeight: '200px', overflowY: 'auto', padding: '5px' }}>
                            {categories.filter(c => c.type === type).map((cat) => (
                                <button
                                    key={cat.id || cat.name} type="button" onClick={() => setCategory(cat.name)}
                                    style={{
                                        padding: '12px 5px', borderRadius: '18px', border: category === cat.name ? `2px solid ${cat.color}` : '1px solid var(--glass-border)',
                                        background: category === cat.name ? `${cat.color}20` : 'rgba(255,255,255,0.02)',
                                        color: category === cat.name ? cat.color : 'white', fontSize: '0.75rem',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                                        transition: '0.2s'
                                    }}
                                >
                                    <Tag size={18} />
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{ marginBottom: '30px' }}>
                        <label className="summary-label">{t.common.note}</label>
                        <textarea
                            className="input-field"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="..."
                            style={{ minHeight: '80px', paddingTop: '15px' }}
                        />
                    </div>

                    <button type="submit" className="primary-btn" style={{ height: '60px', fontSize: '1.1rem', boxShadow: type === 'income' ? '0 10px 20px var(--accent-emerald-glow)' : '0 10px 20px var(--accent-crimson-glow)' }}>
                        <Save size={20} style={{ marginRight: '8px' }} />
                        {t.common.save}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
