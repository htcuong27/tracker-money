'use client';

import React from 'react';
import {
    format, startOfMonth, endOfMonth, eachDayOfInterval,
    isSameDay, getDay, addMonths, subMonths, startOfDay
} from 'date-fns';
import { vi } from 'date-fns/locale';
import { ArrowUpRight, ArrowDownRight, Plus, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { Moment, Transaction } from '@/lib/db';
import { motion } from 'framer-motion';

interface CalendarViewProps {
    selectedMonth: Date;
    setSelectedMonth: (date: Date) => void;
    transactions: Transaction[];
    moments: Moment[];
    lang: string;
    formatMoney: (amount: number) => string;
    onSelectMoment: (index: number) => void;
    onCaptureClick: (date: Date) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
    selectedMonth, setSelectedMonth, transactions, moments, lang, formatMoney, onSelectMoment, onCaptureClick
}) => {
    const monthStart = startOfMonth(selectedMonth);
    const monthEnd = endOfMonth(selectedMonth);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Pad start days
    const startDayIdx = getDay(monthStart);
    const padding = Array.from({ length: (startDayIdx + 6) % 7 });

    // Calculate Monthly Summary
    const monthTransactions = transactions.filter(tr => {
        const d = new Date(tr.date);
        return d >= monthStart && d <= monthEnd;
    });
    const income = monthTransactions.filter(tr => tr.type === 'income').reduce((s, tr) => s + tr.amount, 0);
    const expense = monthTransactions.filter(tr => tr.type === 'expense').reduce((s, tr) => s + tr.amount, 0);

    return (
        <div style={{ padding: '0 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', margin: '20px 0' }}>
                <button
                    onClick={() => setSelectedMonth(subMonths(selectedMonth, 1))}
                    style={{ background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
                >
                    <ChevronLeft size={20} />
                </button>
                <h3 style={{ fontSize: '1.2rem', minWidth: '150px', textAlign: 'center' }}>
                    {format(selectedMonth, 'MMMM yyyy', { locale: lang === 'vi' ? vi : undefined })}
                </h3>
                <button
                    onClick={() => setSelectedMonth(addMonths(selectedMonth, 1))}
                    style={{ background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
                >
                    <ChevronRight size={20} />
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px' }}>
                <div className="glass-card" style={{ padding: '15px', borderRadius: '25px', background: '#0f0f0f' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#ff4d4d', background: 'rgba(255,77,77,0.1)', padding: '4px 10px', borderRadius: '15px', fontSize: '0.7rem', marginBottom: '8px' }}>
                        <ArrowUpRight size={12} /> {lang === 'vi' ? 'Chi' : 'Exp'}
                    </div>
                    <p style={{ fontSize: '1rem', fontWeight: 700 }}>-{formatMoney(expense)}</p>
                </div>
                <div className="glass-card" style={{ padding: '15px', borderRadius: '25px', background: '#0f0f0f' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#10b981', background: 'rgba(16,185,129,0.1)', padding: '4px 10px', borderRadius: '15px', fontSize: '0.7rem', marginBottom: '8px' }}>
                        <ArrowDownRight size={12} /> {lang === 'vi' ? 'Thu' : 'Inc'}
                    </div>
                    <p style={{ fontSize: '1rem', fontWeight: 700 }}>+{formatMoney(income)}</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px', textAlign: 'center' }}>
                {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(d => (
                    <span key={d} style={{ color: '#888', fontSize: '0.7rem', marginBottom: '10px' }}>{d}</span>
                ))}

                {padding.map((_, i) => <div key={`pad-${i}`} />)}

                {days.map(day => {
                    const dayMoments = moments.filter(m => isSameDay(new Date(m.date), day));
                    const isToday = isSameDay(day, new Date());
                    const isPast = day < startOfDay(new Date());
                    const isFuture = day > startOfDay(new Date());

                    return (
                        <div key={day.toString()} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', marginBottom: '10px' }}>
                            {dayMoments.length > 0 ? (
                                <div
                                    style={{ position: 'relative', width: '45px', height: '45px', zIndex: 10 }}
                                >
                                    <div
                                        onClick={() => onSelectMoment(moments.findIndex(item => item.id === dayMoments[0].id))}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        {dayMoments.length > 1 && (
                                            <>
                                                <div style={{
                                                    position: 'absolute', top: -2, right: -4, width: '45px', height: '45px',
                                                    background: '#333', borderRadius: '15px', zIndex: -1,
                                                    transform: 'rotate(6deg)', border: '1px solid rgba(255,255,255,0.1)',
                                                    boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                                                }} />
                                                {dayMoments.length > 2 && (
                                                    <div style={{
                                                        position: 'absolute', top: -4, right: -8, width: '45px', height: '45px',
                                                        background: '#222', borderRadius: '15px', zIndex: -2,
                                                        transform: 'rotate(12deg)', border: '1px solid rgba(255,255,255,0.05)',
                                                        boxShadow: '0 4px 10px rgba(0,0,0,0.4)'
                                                    }} />
                                                )}
                                            </>
                                        )}
                                        <img
                                            src={dayMoments[0].imageData}
                                            style={{
                                                width: '45px', height: '45px', borderRadius: '15px', objectFit: 'cover',
                                                border: '2px solid #fff', position: 'relative', zIndex: 1,
                                                boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
                                            }}
                                            alt="Day moment"
                                        />
                                    </div>

                                    {(isPast || isToday) && (
                                        <div
                                            onClick={() => onCaptureClick(day)}
                                            style={{
                                                position: 'absolute', bottom: -5, right: -5,
                                                width: '20px', height: '20px', borderRadius: '50%',
                                                background: 'var(--accent-emerald)', color: 'black',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                zIndex: 20, cursor: 'pointer', border: '2px solid #000',
                                                boxShadow: '0 2px 5px rgba(0,0,0,0.5)'
                                            }}
                                        >
                                            <Plus size={14} strokeWidth={4} />
                                        </div>
                                    )}
                                </div>
                            ) : (
                                !isFuture ? (
                                    <div
                                        onClick={() => onCaptureClick(day)}
                                        style={{
                                            width: '45px', height: '45px', borderRadius: '15px',
                                            background: 'rgba(255,255,255,0.05)', display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center', justifyContent: 'center', color: '#555',
                                            border: '1px dashed rgba(255,255,255,0.1)',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <Camera size={18} style={{ opacity: 0.5 }} />
                                        <Plus size={10} style={{ marginTop: -4 }} />
                                    </div>
                                ) : (
                                    <div style={{ width: '45px', height: '45px', borderRadius: '15px', background: 'rgba(255,255,255,0.02)', opacity: 0.3 }} />
                                )
                            )}
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: isToday ? '#10b981' : 'white' }}>{format(day, 'd')}</span>
                                {dayMoments.length > 0 && dayMoments[0].note && (
                                    <span style={{ fontSize: '0.55rem', color: '#888', maxWidth: '45px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {dayMoments[0].note}
                                    </span>
                                )}
                                {isToday && !dayMoments.length && (
                                    <div style={{ width: '4px', height: '4px', background: '#10b981', borderRadius: '50%', marginTop: '2px' }} />
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
