'use client';

import React from 'react';
import { ChevronDown, MoreHorizontal, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface MomentHeaderProps {
    title: string;
    userEmail?: string;
    lang: string;
}

export const MomentHeader: React.FC<MomentHeaderProps> = ({ title, userEmail, lang }) => {
    const router = useRouter();

    return (
        <div style={{
            padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            position: 'sticky', top: 0, zIndex: 100, background: '#000'
        }}>
            <button
                onClick={() => router.back()}
                style={{ background: 'rgba(255,255,255,0.1)', border: 'none', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
            >
                <ArrowLeft size={20} />
            </button>

            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.7rem', color: '#888' }}>{title}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#444', overflow: 'hidden' }}>
                        <img src={`https://ui-avatars.com/api/?name=${userEmail}&background=random`} alt="User avatar" />
                    </div>
                    <span style={{ fontWeight: 600, fontSize: '1rem' }}>{lang === 'vi' ? 'Của bạn' : 'Yours'}</span>
                    <ChevronDown size={14} />
                </div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.1)', border: 'none', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                <MoreHorizontal size={20} />
            </div>
        </div>
    );
};
