'use client';

import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
    Plus,
    Wallet,
    Calendar as CalendarIcon,
    Camera,
    PieChart as PieChartIcon,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface NavBarProps {
    onAddClick: () => void;
}

export function NavBar({ onAddClick }: NavBarProps) {
    const router = useRouter();
    const pathname = usePathname();
    const { t } = useApp();

    const NavItem = ({ icon: Icon, label, path, activePath }: { icon: any, label: string, path: string, activePath: string }) => (
        <div
            className={`nav-item ${activePath === path ? 'active' : ''}`}
            onClick={() => router.push(path)}
        >
            <Icon size={24} />
            <span>{label}</span>
        </div>
    );

    return (
        <nav className="nav-bar">
            <NavItem icon={Wallet} label={t.nav.home} path="/dashboard" activePath={pathname} />
            <NavItem icon={CalendarIcon} label={t.nav.calendar} path="/calendar" activePath={pathname} />

            <div style={{ position: 'relative', top: '-24px', padding: '12px 10px 0', borderTop: '1px solid var(--glass-border)', backgroundColor: 'rgba(10, 10, 10, 0.95)', borderRadius: '18px' }}>
                <button className="add-btn" onClick={onAddClick}>
                    <Plus size={30} strokeWidth={3} />
                </button>
            </div>

            <NavItem icon={Camera} label={t.nav.moments} path="/moments" activePath={pathname} />
            <NavItem icon={PieChartIcon} label={t.nav.stats} path="/stats" activePath={pathname} />
        </nav>
    );
}
