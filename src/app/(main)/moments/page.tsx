'use client';

import React, { useEffect, useState, useRef } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useApp } from '@/context/AppContext';
import {
    getMoments, addMoment, updateMoment, deleteMoment,
    Moment, getTransactions, Transaction
} from '@/lib/db';
import { MomentHeader } from './components/MomentHeader';
import { TabSwitcher } from './components/TabSwitcher';
import { PhotosView } from './components/PhotosView';
import { CalendarView } from './components/CalendarView';
import { StatsView } from './components/StatsView';
import { GalleryModal } from './components/GalleryModal';
import { EditMomentModal } from './components/EditMomentModal';
import { useRouter } from 'next/navigation';
import { Camera } from 'lucide-react';
import { isSameDay, isAfter, startOfDay } from 'date-fns';

export default function MomentsPage() {
    const { lang, t, formatMoney, user, showToast, requestNotificationPermission, sendNotification } = useApp();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'photos' | 'calendar' | 'stats'>('calendar');
    const [selectedMonth, setSelectedMonth] = useState(new Date());

    const [moments, setMoments] = useState<Moment[]>([]);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [selectedMomentIdx, setSelectedMomentIdx] = useState<number | null>(null);
    const [editingMoment, setEditingMoment] = useState<Moment | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const loadData = async () => {
        const [m, tr] = await Promise.all([getMoments(), getTransactions()]);
        setMoments(m.reverse());
        setTransactions(tr);
    };

    useEffect(() => {
        loadData();
        requestNotificationPermission();
    }, []);

    const handleCapture = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const targetDate = selectedDate || new Date();
        const today = new Date();
        const isTargetToday = isSameDay(targetDate, today);
        const isTargetFuture = isAfter(startOfDay(targetDate), startOfDay(today));

        if (isTargetFuture) {
            showToast(lang === 'vi' ? 'Không thể thêm khoảnh khắc cho tương lai!' : 'Cannot add moments for the future!', 'error');
            setSelectedDate(null);
            return;
        }

        const reader = new FileReader();
        reader.onloadend = async () => {
            await addMoment({
                imageData: reader.result as string,
                note: '',
                date: targetDate.toISOString(),
            });
            setSelectedDate(null);
            loadData();
            showToast(t.moments.captureSuccess, 'success');
            sendNotification(t.moments.notificationTitle, t.moments.notificationBody);
        };
        reader.readAsDataURL(file);
    };

    const handleCaptureClick = (date?: Date) => {
        setSelectedDate(date || new Date());
        fileInputRef.current?.click();
    };

    const handleDelete = async (id: number) => {
        if (!confirm(t.moments.confirmDelete)) return;
        await deleteMoment(id);
        loadData();
        setSelectedMomentIdx(null);
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingMoment) return;
        await updateMoment(editingMoment);
        setEditingMoment(null);
        loadData();
    };

    return (
        <MainLayout>
            <MomentHeader
                title={t.moments.title}
                userEmail={user?.email}
                lang={lang}
            />

            <TabSwitcher
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                lang={lang}
            />

            <div className="tab-content" style={{ paddingBottom: '120px' }}>
                {activeTab === 'photos' && (
                    <PhotosView
                        moments={moments}
                        lang={lang}
                        onSelectMoment={setSelectedMomentIdx}
                    />
                )}
                {activeTab === 'calendar' && (
                    <CalendarView
                        selectedMonth={selectedMonth}
                        setSelectedMonth={setSelectedMonth}
                        transactions={transactions}
                        moments={moments}
                        lang={lang}
                        formatMoney={formatMoney}
                        onSelectMoment={setSelectedMomentIdx}
                        onCaptureClick={handleCaptureClick}
                    />
                )}
                {activeTab === 'stats' && (
                    <StatsView
                        selectedMonth={selectedMonth}
                        transactions={transactions}
                        lang={lang}
                        formatMoney={formatMoney}
                        setSelectedMonth={setSelectedMonth}
                    />
                )}
            </div>

            {/* Quick Capture Button */}
            <button
                onClick={() => handleCaptureClick()}
                style={{
                    position: 'fixed', bottom: '100px', right: '20px',
                    width: '60px', height: '60px', borderRadius: '50%',
                    background: 'var(--accent-emerald)', color: 'black',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 8px 25px var(--accent-emerald-glow)',
                    border: 'none', zIndex: 100, cursor: 'pointer'
                }}
            >
                <Camera size={28} />
            </button>

            <input
                type="file" accept="image/*" capture="environment"
                hidden ref={fileInputRef} onChange={handleCapture}
            />

            <GalleryModal
                isOpen={selectedMomentIdx !== null}
                momentIndex={selectedMomentIdx}
                moments={moments}
                onClose={() => setSelectedMomentIdx(null)}
                onEdit={(m) => {
                    setSelectedMomentIdx(null);
                    setEditingMoment(m);
                }}
                onDelete={handleDelete}
                onNavigate={setSelectedMomentIdx}
            />

            <EditMomentModal
                editingMoment={editingMoment}
                setEditingMoment={setEditingMoment}
                onUpdate={handleUpdate}
                t={t}
            />
        </MainLayout>
    );
}
