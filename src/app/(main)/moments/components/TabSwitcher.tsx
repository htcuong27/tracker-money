'use client';

import React from 'react';
import { Image as ImageIcon, Calendar as CalendarIcon, BarChart2 } from 'lucide-react';

interface TabSwitcherProps {
    activeTab: 'photos' | 'calendar' | 'stats';
    setActiveTab: (tab: 'photos' | 'calendar' | 'stats') => void;
    lang: string;
}

export const TabSwitcher: React.FC<TabSwitcherProps> = ({ activeTab, setActiveTab, lang }) => {
    return (
        <div style={{
            display: 'flex', background: 'rgba(255,255,255,0.05)',
            borderRadius: '15px', padding: '4px', margin: '15px', gap: '5px'
        }}>
            <button
                onClick={() => setActiveTab('photos')}
                style={{
                    flex: 1, padding: '10px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    background: activeTab === 'photos' ? 'rgba(255,255,255,0.1)' : 'transparent',
                    color: activeTab === 'photos' ? 'white' : '#888', border: 'none'
                }}
            >
                <ImageIcon size={18} /> {lang === 'vi' ? 'Ảnh' : 'Photos'}
            </button>
            <button
                onClick={() => setActiveTab('calendar')}
                style={{
                    flex: 1, padding: '10px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    background: activeTab === 'calendar' ? 'rgba(255,255,255,0.1)' : 'transparent',
                    color: activeTab === 'calendar' ? 'white' : '#888', border: 'none'
                }}
            >
                <CalendarIcon size={18} /> {lang === 'vi' ? 'Lịch' : 'Calendar'}
            </button>
            <button
                onClick={() => setActiveTab('stats')}
                style={{
                    flex: 1, padding: '10px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    background: activeTab === 'stats' ? 'rgba(255,255,255,0.1)' : 'transparent',
                    color: activeTab === 'stats' ? 'white' : '#888', border: 'none'
                }}
            >
                <BarChart2 size={18} /> {lang === 'vi' ? 'Thống kê' : 'Stats'}
            </button>
        </div>
    );
};
