'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

interface InsightsListProps {
    insights: string[];
    t: any;
}

export const InsightsList: React.FC<InsightsListProps> = ({ insights, t }) => {
    if (insights.length === 0) return null;

    return (
        <div style={{ margin: '30px 15px' }}>
            <h3 style={{ marginBottom: '15px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle size={20} color="var(--accent-amber)" /> {t.stats.insights}
            </h3>
            {insights.map((insight, idx) => (
                <motion.div
                    key={idx}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    style={{
                        background: 'rgba(245, 158, 11, 0.1)',
                        border: '1px solid rgba(245, 158, 11, 0.2)',
                        padding: '15px',
                        borderRadius: '15px',
                        marginBottom: '10px',
                        fontSize: '0.9rem',
                        lineHeight: '1.4'
                    }}
                >
                    {insight}
                </motion.div>
            ))}
        </div>
    );
};
