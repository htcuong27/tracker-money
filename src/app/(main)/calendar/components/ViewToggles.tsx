'use client';

import React from 'react';

interface ViewTogglesProps {
    view: 'today' | 'weekly' | 'overall';
    setView: (view: 'today' | 'weekly' | 'overall') => void;
}

export const ViewToggles: React.FC<ViewTogglesProps> = ({ view, setView }) => {
    return (
        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '25px', padding: '5px', margin: '20px 15px', gap: '5px' }}>
            {['today', 'weekly', 'overall'].map((v) => (
                <button
                    key={v}
                    onClick={() => setView(v as any)}
                    style={{
                        flex: 1, padding: '10px', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 600,
                        background: view === v ? 'var(--accent-emerald)' : 'transparent',
                        color: view === v ? 'black' : 'var(--text-secondary)',
                        transition: '0.3s',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                >
                    {v.charAt(0).toUpperCase() + v.slice(1)}
                </button>
            ))}
        </div>
    );
};
