'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginUser } from '@/lib/db';
import { useApp } from '@/context/AppContext';
import { Wallet } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const { setUser, t, lang, setLang } = useApp();
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        // ht.cuong2501@gmail.com encoded in base64
        const target = atob('aHQuY3VvbmcyNTAxQGdtYWlsLmNvbQ==');

        if (email.trim().toLowerCase() !== target) {
            alert(lang === 'vi' ? 'Email không hợp lệ' : 'Invalid email');
            return;
        }

        const user = await loginUser(email);
        setUser(user);
        router.push('/dashboard');
    };

    return (
        <div className="auth-overlay">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <div style={{
                        width: '80px', height: '80px', background: 'var(--accent-emerald)',
                        borderRadius: '24px', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', margin: '0 auto 20px',
                        boxShadow: '0 10px 25px var(--accent-emerald-glow)'
                    }}>
                        <Wallet size={40} color="white" />
                    </div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Tracker</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>{t.auth.login}</p>
                </div>

                <form onSubmit={handleLogin} style={{ width: '100%', maxWidth: '320px', margin: '0 auto' }}>
                    <input
                        type="email"
                        placeholder={t.auth.email}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="input-field"
                        style={{ textAlign: 'center', fontSize: '1.1rem', height: '60px', marginBottom: '20px' }}
                        required
                    />
                    <button type="submit" className="primary-btn" style={{ height: '60px', borderRadius: '18px', fontSize: '1.1rem' }}>
                        {t.auth.enter}
                    </button>
                </form>

                <div style={{ marginTop: '40px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    <button
                        className={`glass-card ${lang === 'en' ? 'active' : ''}`}
                        onClick={() => setLang('en')}
                        style={{ padding: '8px 15px', fontSize: '0.8rem', opacity: lang === 'en' ? 1 : 0.5 }}
                    >
                        English
                    </button>
                    <button
                        className={`glass-card ${lang === 'vi' ? 'active' : ''}`}
                        onClick={() => setLang('vi')}
                        style={{ padding: '8px 15px', fontSize: '0.8rem', opacity: lang === 'vi' ? 1 : 0.5 }}
                    >
                        Tiếng Việt
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
