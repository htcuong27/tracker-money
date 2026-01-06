'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Edit2, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { Moment } from '@/lib/db';

interface GalleryModalProps {
    isOpen: boolean;
    momentIndex: number | null;
    moments: Moment[];
    onClose: () => void;
    onEdit: (moment: Moment) => void;
    onDelete: (id: number) => void;
    onNavigate: (index: number) => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({
    isOpen, momentIndex, moments, onClose, onEdit, onDelete, onNavigate
}) => {
    if (momentIndex === null) return null;
    const moment = moments[momentIndex];

    const handlePrev = () => {
        const newIdx = momentIndex > 0 ? momentIndex - 1 : moments.length - 1;
        onNavigate(newIdx);
    };

    const handleNext = () => {
        const newIdx = momentIndex < moments.length - 1 ? momentIndex + 1 : 0;
        onNavigate(newIdx);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ position: 'fixed', inset: 0, background: 'black', zIndex: 2000, display: 'flex', flexDirection: 'column' }}
                >
                    <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
                        <X size={28} onClick={onClose} style={{ cursor: 'pointer', color: 'white' }} />
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <Edit2 size={24} onClick={() => onEdit(moment)} style={{ cursor: 'pointer', color: 'white' }} />
                            <Trash2
                                size={24} color="#ff4d4d"
                                onClick={() => moment.id && onDelete(moment.id)}
                                style={{ cursor: 'pointer' }}
                            />
                        </div>
                    </div>

                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 10px', pointerEvents: 'none' }}>
                        <button
                            onClick={handlePrev}
                            style={{
                                pointerEvents: 'auto', background: 'rgba(255,255,255,0.1)', border: 'none',
                                borderRadius: '50%', width: '50px', height: '50px', display: 'flex',
                                alignItems: 'center', justifyContent: 'center', color: 'white'
                            }}
                        >
                            <ChevronLeft size={30} />
                        </button>
                        <button
                            onClick={handleNext}
                            style={{
                                pointerEvents: 'auto', background: 'rgba(255,255,255,0.1)', border: 'none',
                                borderRadius: '50%', width: '50px', height: '50px', display: 'flex',
                                alignItems: 'center', justifyContent: 'center', color: 'white'
                            }}
                        >
                            <ChevronRight size={30} />
                        </button>
                    </div>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px', gap: '20px' }}>
                        <img
                            src={moment.imageData}
                            style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                            alt="Full moments"
                        />
                        <div style={{ textAlign: 'center' }}>
                            <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '5px' }}>
                                {format(new Date(moment.date), 'dd/MM/yyyy HH:mm')}
                            </p>
                            {moment.category && (
                                <span style={{
                                    background: 'rgba(255,255,255,0.1)', padding: '5px 15px', borderRadius: '20px',
                                    fontSize: '0.8rem', color: 'var(--accent-emerald)', border: '1px solid rgba(16,185,129,0.3)'
                                }}>
                                    #{moment.category}
                                </span>
                            )}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
