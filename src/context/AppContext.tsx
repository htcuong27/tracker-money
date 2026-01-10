'use client';

import React, { createContext, useContext, useState, useEffect, useMemo, useRef } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import {
    getCurrentUser, UserSession, Category, DEFAULT_CATEGORIES,
    getCustomCategories, logoutUser
} from '@/lib/db';
import { useRouter, usePathname } from 'next/navigation';
import en from '@/locales/en';
import vi from '@/locales/vi';

type Language = 'en' | 'vi';
type Currency = 'VND' | 'USD';

interface AppContextType {
    lang: Language;
    setLang: (l: Language) => void;
    currency: Currency;
    setCurrency: (c: Currency) => void;
    user: UserSession | null;
    setUser: (u: UserSession | null) => void;
    categories: Category[];
    refreshCategories: () => Promise<void>;
    loading: boolean;
    formatMoney: (amount: number) => string;
    refreshTrigger: number;
    triggerRefresh: () => void;
    t: typeof en;
    showToast: (message: string, type?: 'success' | 'error') => void;
    requestNotificationPermission: () => Promise<boolean>;
    sendNotification: (title: string, body: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLang] = useState<Language>('vi');
    const [currency, setCurrency] = useState<Currency>('VND');
    const [user, setUser] = useState<UserSession | null>(null);
    const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
    const [loading, setLoading] = useState(true);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
    const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const router = useRouter();
    const pathname = usePathname();

    const t = useMemo(() => (lang === 'vi' ? vi : en), [lang]);

    const refreshCategories = async () => {
        const custom = await getCustomCategories();
        setCategories([...DEFAULT_CATEGORIES, ...custom]);
    };

    const triggerRefresh = () => setRefreshTrigger(prev => prev + 1);

    useEffect(() => {
        async function init() {
            const curr = await getCurrentUser();
            const target = atob('aHQuY3VvbmcyNTAxQGdtYWlsLmNvbQ==');

            if (curr && curr.email.trim().toLowerCase() !== target) {
                await logoutUser();
                setUser(null);
                if (pathname !== '/login') router.push('/login');
                setLoading(false);
                return;
            }

            setUser(curr);
            await refreshCategories();
            setLoading(false);

            if (!curr && pathname !== '/login') {
                router.push('/login');
            } else if (curr && (pathname === '/login' || pathname === '/')) {
                router.push('/dashboard');
            }
        }
        init();
    }, [pathname, router]);

    const formatMoney = (amount: number) => {
        const formatter = new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US', {
            style: 'decimal',
            minimumFractionDigits: 0,
        });
        const symbol = currency === 'VND' ? ' vnđ' : ' $';
        return formatter.format(amount) + symbol;
    };

    const showToast = (message: string, type: 'success' | 'error' = 'success') => {
        if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
        setToast({ message, type });
        toastTimeoutRef.current = setTimeout(() => {
            setToast(null);
        }, 3000);
    };

    const requestNotificationPermission = async () => {
        if (!('Notification' in window)) return false;
        if (Notification.permission === 'granted') return true;
        const permission = await Notification.requestPermission();
        return permission === 'granted';
    };

    const sendNotification = (title: string, body: string) => {
        if (typeof window === 'undefined') return;
        if (!('serviceWorker' in navigator) || Notification.permission !== 'granted') return;

        navigator.serviceWorker.ready.then((registration) => {
            if (registration.active) {
                registration.active.postMessage({
                    type: 'SHOW_NOTIFICATION',
                    payload: { title, body }
                });
            }
        });
    };

    return (
        <AppContext.Provider value={{
            lang, setLang, currency, setCurrency, user, setUser,
            categories, refreshCategories, loading, formatMoney,
            refreshTrigger, triggerRefresh, t, showToast,
            requestNotificationPermission, sendNotification
        }}>
            {children}
            {toast && (
                <div className="toast-container">
                    <div className={`toast toast-${toast.type}`}>
                        {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                        <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{toast.message}</span>
                    </div>
                </div>
            )}
        </AppContext.Provider>
    );
}

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) throw new Error('useApp must be used within AppProvider');
    return context;
};

export const useTranslation = () => {
    const { t, lang } = useApp();
    return { t, lang };
};
