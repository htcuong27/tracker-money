'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { Moment } from '@/lib/db';

interface PhotosViewProps {
    moments: Moment[];
    lang: string;
    onSelectMoment: (index: number) => void;
}

export const PhotosView: React.FC<PhotosViewProps> = ({ moments, lang, onSelectMoment }) => {
    const albums = moments.reduce((acc: any, m) => {
        const month = format(new Date(m.date), 'MMMM yyyy', { locale: lang === 'vi' ? vi : undefined });
        if (!acc[month]) acc[month] = [];
        acc[month].push(m);
        return acc;
    }, {});

    return (
        <div style={{ padding: '0 15px' }}>
            {Object.entries(albums).map(([month, photos]: [string, any]) => (
                <div key={month} style={{ marginBottom: '30px' }}>
                    <h3 style={{ marginBottom: '15px', fontSize: '1rem', fontWeight: 700 }}>{month}</h3>
                    <div className="moments-grid">
                        {photos.map((m: Moment) => (
                            <motion.div
                                key={m.id} className="moment-card glass-card"
                                onClick={() => onSelectMoment(moments.findIndex(item => item.id === m.id))}
                            >
                                <img src={m.imageData} alt="Moment" />
                                {m.category && (
                                    <div style={{
                                        position: 'absolute', bottom: '5px', left: '5px', right: '5px',
                                        background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
                                        color: 'var(--accent-emerald)', fontSize: '0.6rem', padding: '2px 6px',
                                        borderRadius: '8px', textAlign: 'center', fontWeight: 700
                                    }}>
                                        #{m.category}
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};
