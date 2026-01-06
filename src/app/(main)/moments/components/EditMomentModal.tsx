'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moment, DEFAULT_CATEGORIES } from '@/lib/db';

interface EditMomentModalProps {
    editingMoment: Moment | null;
    setEditingMoment: (moment: Moment | null) => void;
    onUpdate: (e: React.FormEvent) => void;
    t: any;
}

export const EditMomentModal: React.FC<EditMomentModalProps> = ({
    editingMoment, setEditingMoment, onUpdate, t
}) => {
    return (
        <AnimatePresence>
            {editingMoment && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)',
                    zIndex: 2100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
                }}>
                    <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '25px' }}>
                        <h2 style={{ marginBottom: '20px' }}>{t.common.edit}</h2>
                        <form onSubmit={onUpdate}>
                            <div style={{ marginBottom: '20px' }}>
                                <label className="summary-label">{t.common.note}</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder={t.common.note}
                                    value={editingMoment.note}
                                    onChange={(e) => setEditingMoment({ ...editingMoment, note: e.target.value })}
                                />
                            </div>
                            <div style={{ marginBottom: '25px' }}>
                                <label className="summary-label">{t.transaction.category}</label>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                                    {DEFAULT_CATEGORIES.map(cat => (
                                        <button
                                            key={cat.name}
                                            type="button"
                                            onClick={() => setEditingMoment({ ...editingMoment, category: cat.name })}
                                            style={{
                                                padding: '10px', borderRadius: '12px', border: 'none',
                                                background: editingMoment.category === cat.name ? 'var(--accent-emerald)' : 'rgba(255,255,255,0.05)',
                                                color: editingMoment.category === cat.name ? 'black' : 'white',
                                                fontSize: '0.8rem', cursor: 'pointer', transition: '0.2s'
                                            }}
                                        >
                                            {cat.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button type="button" className="primary-btn" style={{ background: 'rgba(255,255,255,0.1)' }} onClick={() => setEditingMoment(null)}>{t.common.cancel}</button>
                                <button type="submit" className="primary-btn">{t.common.save}</button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
