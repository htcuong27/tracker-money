'use client';

import React from 'react';
import { LogOut } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { logoutUser } from '@/lib/db';
import { useRouter } from 'next/navigation';

export function Header({ title }: { title: string }) {
    const { lang, setLang, user, setUser, t } = useApp();
    const router = useRouter();

    const handleLogout = async () => {
        await logoutUser();
        setUser(null);
        router.push('/login');
    };

    return (
        <header className="header">
            <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {t.header.welcome}, {user?.email.split('@')[0]}
                </p>
                <h1 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{title}</h1>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <button className="lang-switch" onClick={() => setLang(lang === 'en' ? 'vi' : 'en')}>
                    {lang.toUpperCase()}
                </button>
                <LogOut size={20} style={{ cursor: 'pointer', color: 'var(--accent-crimson)' }} onClick={handleLogout} />
            </div>
        </header>
    );
}
