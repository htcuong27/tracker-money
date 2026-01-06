'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { History as HistoryIcon } from 'lucide-react';
import { format } from 'date-fns';
import { DEFAULT_CATEGORIES, Transaction } from '@/lib/db';

interface TransactionItemProps {
    tr: Transaction;
    lang: string;
    formatMoney: (amount: number) => string;
    onEdit: () => void;
    onDelete: () => void;
    t: any;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({
    tr, lang, formatMoney, onEdit, onDelete, t
}) => {
    const cat = DEFAULT_CATEGORIES.find(c => c.name === tr.category) || { icon: 'Tag', color: '#666' };

    return (
        <div style={{ position: 'relative', marginBottom: '12px' }}>
            {/* Background Actions */}
            <div style={{ position: 'absolute', inset: 0, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', background: 'rgba(255,255,255,0.05)', borderRadius: '18px', zIndex: 0 }}>
                <div style={{ display: 'flex', height: '100%' }}>
                    <button
                        onClick={onEdit}
                        style={{ width: '70px', height: '100%', background: 'var(--accent-amber)', border: 'none', color: 'black', fontWeight: 600, cursor: 'pointer' }}
                    >
                        {t.common.edit}
                    </button>
                    <button
                        onClick={onDelete}
                        style={{ width: '70px', height: '100%', background: 'var(--accent-crimson)', border: 'none', color: 'white', fontWeight: 600, cursor: 'pointer', borderTopRightRadius: '18px', borderBottomRightRadius: '18px' }}
                    >
                        {t.common.delete}
                    </button>
                </div>
            </div>

            <motion.div
                drag="x"
                dragConstraints={{ left: -140, right: 0 }}
                dragElastic={0.1}
                style={{
                    background: 'var(--card-bg)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '18px',
                    padding: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    zIndex: 1,
                    position: 'relative',
                    touchAction: 'pan-y'
                }}
            >
                <div style={{
                    width: '44px', height: '44px', borderRadius: '14px',
                    background: `${cat.color}15`, color: cat.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <HistoryIcon size={22} />
                </div>
                <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600 }}>{tr.category}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{tr.note}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <p style={{ fontWeight: 700, color: tr.type === 'income' ? 'var(--accent-emerald)' : 'var(--accent-crimson)' }}>
                        {tr.type === 'income' ? '+' : '-'}{formatMoney(tr.amount)}
                    </p>
                    <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>
                        {format(new Date(tr.date), 'dd/MM HH:mm')}
                    </p>
                </div>
            </motion.div>
        </div>
    );
};
