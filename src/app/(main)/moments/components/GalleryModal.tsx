'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Edit2, Trash2 } from 'lucide-react';
import { Moment } from '@/lib/db';

interface GalleryModalProps {
    isOpen: boolean;
    momentIndex: number | null;
    moments: Moment[];
    onClose: () => void;
    onEdit: (moment: Moment) => void;
    onDelete: (id: number) => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({
    isOpen, momentIndex, moments, onClose, onEdit, onDelete
}) => {
    if (momentIndex === null) return null;
    const moment = moments[momentIndex];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ position: 'fixed', inset: 0, background: 'black', zIndex: 2000, display: 'flex', flexDirection: 'column' }}
                >
                    <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <X size={28} onClick={onClose} style={{ cursor: 'pointer', color: 'white' }} />
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <Edit2 size={24} onClick={() => onEdit(moment)} style={{ cursor: 'pointer', color: 'white' }} />
                            <Trash2
                                size={24}
                                color="#ff4d4d"
                                onClick={() => moment.id && onDelete(moment.id)}
                                style={{ cursor: 'pointer' }}
                            />
                        </div>
                    </div>
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                        <img
                            src={moment.imageData}
                            style={{ maxWidth: '100%', maxHeight: '80vh', objectFit: 'contain', borderRadius: '20px' }}
                            alt="Full moments"
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
