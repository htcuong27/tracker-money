'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
    X, Plus, Calendar as CalendarIcon, Tag, Save, PlusCircle,
    Utensils, ShoppingBag, Car, Home, CreditCard, Coffee,
    Smartphone, Zap, Heart, Gift, Briefcase, TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { addTransaction, updateTransaction, Transaction, Category, addCategory, DEFAULT_CATEGORIES } from '@/lib/db';
import { useApp } from '@/context/AppContext';
import { format } from 'date-fns';

interface TransactionFormProps {
    onClose: () => void;
    onSuccess: () => void;
    initialData?: Transaction;
}

const ICON_MAP: Record<string, any> = {
    Utensils, ShoppingBag, Car, Home, CreditCard, Tag, Coffee,
    Smartphone, Zap, Heart, Gift, Briefcase, TrendingUp
};

export function TransactionForm({ onClose, onSuccess, initialData }: TransactionFormProps) {
    const { lang, categories, refreshCategories, triggerRefresh, t } = useApp();
    const [amount, setAmount] = useState(initialData ? initialData.amount.toString() : '');
    const [displayAmount, setDisplayAmount] = useState(initialData ? formatNumber(initialData.amount) : '');
    const [type, setType] = useState<'income' | 'expense'>(initialData ? initialData.type : 'expense');
    const [category, setCategory] = useState(initialData ? initialData.category : DEFAULT_CATEGORIES[0].name);
    const [note, setNote] = useState(initialData ? initialData.note : '');
    const [date, setDate] = useState(initialData ? initialData.date.split('T')[0] : format(new Date(), 'yyyy-MM-dd'));
    const [showMore, setShowMore] = useState(false);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    function formatNumber(val: string | number) {
        const num = typeof val === 'string' ? val.replace(/\D/g, '') : val.toString();
        if (!num) return '';
        return new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US').format(parseInt(num));
    }

    const MAX_AMOUNT = 10000000000;

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/\D/g, '');
        if (raw && parseInt(raw) > MAX_AMOUNT) {
            return;
        }
        setAmount(raw);
        setDisplayAmount(formatNumber(raw));
    };

    const handleSubmit = async () => {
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
                position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
                zIndex: 1500, display: 'flex', alignItems: 'center', justifyContent: 'center',
                backdropFilter: 'blur(20px)', padding: '20px'
            }}
            onClick={onClose}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="glass-card"
                style={{
                    width: '100%', maxWidth: '450px', borderRadius: '35px', padding: '30px',
                    background: 'rgba(15, 15, 15, 0.8)', border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    position: 'relative', overflow: 'hidden'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute', top: '25px', right: '25px',
                        background: 'rgba(255,255,255,0.05)', border: 'none',
                        borderRadius: '50%', width: '36px', height: '36px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                    }}
                >
                    <X size={18} />
                </button>

                {/* Type Toggle */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '30px' }}>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)', padding: '5px',
                        borderRadius: '100px', display: 'flex', gap: '5px', border: '1px solid rgba(255,255,255,0.05)'
                    }}>
                        <button
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setType('expense'); }}
                            style={{
                                padding: '8px 25px', borderRadius: '100px', border: 'none',
                                background: type === 'expense' ? 'var(--accent-crimson)' : 'transparent',
                                color: type === 'expense' ? 'white' : '#888',
                                fontSize: '0.85rem', fontWeight: 600, transition: '0.3s'
                            }}
                        >
                            {t.transaction.expense}
                        </button>
                        <button
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setType('income'); }}
                            style={{
                                padding: '8px 25px', borderRadius: '100px', border: 'none',
                                background: type === 'income' ? 'var(--accent-emerald)' : 'transparent',
                                color: type === 'income' ? 'black' : '#888',
                                fontSize: '0.85rem', fontWeight: 600, transition: '0.3s'
                            }}
                        >
                            {t.transaction.income}
                        </button>
                    </div>
                </div>

                {/* Amount Section */}
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        {t.common.amount}
                    </div>
                    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                        <div style={{ position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '-25px', top: '50%', transform: 'translateY(-50%)', fontSize: '1.5rem', color: '#555' }}>
                                {lang === 'vi' ? '₫' : '$'}
                            </span>
                            <input
                                autoFocus
                                type="text"
                                inputMode="numeric"
                                value={displayAmount}
                                onChange={handleAmountChange}
                                placeholder="0"
                                style={{
                                    background: 'transparent', border: 'none', textAlign: 'center',
                                    fontSize: amount.length > 8 ? '2.5rem' : '3.5rem', fontWeight: 800, color: 'white',
                                    width: '100%', maxWidth: '300px', outline: 'none', transition: '0.2s'
                                }}
                            />
                        </div>

                        {/* Quick Multipliers */}
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const base = parseFloat(amount) || 1;
                                    const newValNum = Math.min(base * 1000, MAX_AMOUNT);
                                    const newVal = newValNum.toString();
                                    setAmount(newVal);
                                    setDisplayAmount(formatNumber(newVal));
                                }}
                                style={{
                                    background: 'rgba(255,255,255,0.08)', color: 'white', border: 'none',
                                    padding: '8px 20px', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 600,
                                    cursor: 'pointer', transition: 'background 0.2s'
                                }}
                            >
                                +000 (k)
                            </motion.button>
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const base = parseFloat(amount) || 1;
                                    const newValNum = Math.min(base * 1000000, MAX_AMOUNT);
                                    const newVal = newValNum.toString();
                                    setAmount(newVal);
                                    setDisplayAmount(formatNumber(newVal));
                                }}
                                style={{
                                    background: 'rgba(255,255,255,0.08)', color: 'white', border: 'none',
                                    padding: '8px 20px', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 600,
                                    cursor: 'pointer', transition: 'background 0.2s'
                                }}
                            >
                                +000.000 (M)
                            </motion.button>
                        </div>
                    </div>
                </div>

                {/* Categories Scroll */}
                <div style={{ marginBottom: '30px' }}>
                    <div style={{ display: 'flex', overflowX: 'auto', gap: '15px', padding: '10px 0', scrollbarWidth: 'none' }} className="no-scrollbar">
                        {categories.filter(c => c.type === type).map((cat) => {
                            const Icon = ICON_MAP[cat.icon] || Tag;
                            const isSelected = category === cat.name;
                            return (
                                <button
                                    key={cat.id || cat.name}
                                    onClick={(e) => { e.stopPropagation(); setCategory(cat.name); }}
                                    style={{
                                        minWidth: '70px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
                                        background: 'transparent', border: 'none', cursor: 'pointer', outline: 'none'
                                    }}
                                >
                                    <div style={{
                                        width: '50px', height: '50px', borderRadius: '18px',
                                        background: isSelected ? cat.color : 'rgba(255,255,255,0.05)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: isSelected ? (type === 'income' ? 'black' : 'white') : '#888',
                                        transition: '0.3s',
                                        boxShadow: isSelected ? `0 8px 20px ${cat.color}40` : 'none',
                                        border: isSelected ? `2px solid ${cat.color}` : '1px solid rgba(255,255,255,0.05)'
                                    }}>
                                        <Icon size={24} />
                                    </div>
                                    <span style={{ fontSize: '0.75rem', color: isSelected ? 'white' : '#666', fontWeight: isSelected ? 600 : 400 }}>
                                        {cat.name}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Optional Expandable Section */}
                <div style={{ marginBottom: '30px' }}>
                    <button
                        onClick={() => setShowMore(!showMore)}
                        style={{ background: 'transparent', border: 'none', color: '#555', fontSize: '0.85rem', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}
                    >
                        {showMore ? t.common.cancel : 'More details...'}
                        <Plus size={14} style={{ transform: showMore ? 'rotate(45deg)' : 'none', transition: '0.3s' }} />
                    </button>

                    <AnimatePresence>
                        {showMore && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                style={{ overflow: 'hidden', marginTop: '15px' }}
                            >
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                    <div style={{ position: 'relative' }}>
                                        <CalendarIcon size={16} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#555' }} />
                                        <input
                                            type="date"
                                            value={date}
                                            onChange={(e) => setDate(e.target.value)}
                                            style={{
                                                width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)',
                                                borderRadius: '15px', padding: '12px 12px 12px 45px', color: 'white', outline: 'none'
                                            }}
                                        />
                                    </div>
                                    <div style={{ position: 'relative' }}>
                                        <Tag size={16} style={{ position: 'absolute', left: '15px', top: '15px', color: '#555' }} />
                                        <textarea
                                            value={note}
                                            onChange={(e) => setNote(e.target.value)}
                                            placeholder={t.common.note}
                                            style={{
                                                width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)',
                                                borderRadius: '15px', padding: '12px 12px 12px 45px', color: 'white', outline: 'none',
                                                minHeight: '80px', resize: 'none'
                                            }}
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Save Button */}
                <button
                    onClick={handleSubmit}
                    disabled={!amount}
                    style={{
                        width: '100%', height: '65px', borderRadius: '22px', border: 'none',
                        background: type === 'income' ? 'var(--accent-emerald)' : 'var(--accent-crimson)',
                        color: type === 'income' ? 'black' : 'white',
                        fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer',
                        boxShadow: `0 15px 30px ${type === 'income' ? 'var(--accent-emerald-glow)' : 'var(--accent-crimson-glow)'}`,
                        opacity: amount ? 1 : 0.5, transition: '0.3s',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
                    }}
                >
                    <Save size={20} />
                    {t.common.save}
                </button>
            </motion.div>
        </div>
    );
}
