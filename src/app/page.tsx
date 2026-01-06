'use client';

import { useApp } from '@/context/AppContext';

export default function RootPage() {
  const { loading } = useApp();

  if (loading) return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'black' }}>
      <p style={{ color: 'var(--text-secondary)' }}>Loading...</p>
    </div>
  );

  return null;
}
