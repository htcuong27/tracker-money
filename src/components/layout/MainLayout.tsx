'use client';

import React, { useState } from 'react';
import { NavBar } from './NavBar';
import { TransactionForm } from '../ui/TransactionForm';
import { useApp } from '@/context/AppContext';
import { AnimatePresence } from 'framer-motion';

export function MainLayout({ children }: { children: React.ReactNode }) {
    const [showAddForm, setShowAddForm] = useState(false);
    const { loading } = useApp();

    if (loading) return null;

    return (
        <div className="app-container">
            {children}
            <NavBar onAddClick={() => setShowAddForm(true)} />

            <AnimatePresence>
                {showAddForm && (
                    <TransactionForm
                        onClose={() => setShowAddForm(false)}
                        onSuccess={() => {
                            // We'll use a globally shared state or refresh logic if needed
                            window.location.reload();
                        }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
