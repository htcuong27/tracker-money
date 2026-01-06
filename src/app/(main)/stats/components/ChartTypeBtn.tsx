'use client';

import React from 'react';

interface ChartTypeBtnProps {
    active: boolean;
    onClick: () => void;
    icon: any;
}

export const ChartTypeBtn: React.FC<ChartTypeBtnProps> = ({ active, onClick, icon: Icon }) => {
    return (
        <button
            onClick={onClick}
            style={{
                width: '50px', height: '50px', borderRadius: '15px',
                background: active ? 'white' : 'rgba(255,255,255,0.05)',
                color: active ? 'black' : 'white',
                border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: '0.2s'
            }}
        >
            <Icon size={22} />
        </button>
    );
};
