'use client';

import React from 'react';
import {
    PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line
} from 'recharts';

interface ChartsContainerProps {
    chartType: 'pie' | 'bar' | 'line';
    expenseData: any[];
    monthlyData: any[];
    formatMoney: (amount: number) => string;
    t: any;
}

export const ChartsContainer: React.FC<ChartsContainerProps> = ({
    chartType, expenseData, monthlyData, formatMoney, t
}) => {
    return (
        <div className="glass-card" style={{ margin: '0 15px', padding: '20px' }}>
            <h3 style={{ marginBottom: '20px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '1rem' }}>
                {chartType === 'line' ? t.stats.trend : t.stats.distribution}
            </h3>

            <div style={{ height: '350px', width: '100%', minWidth: 0, position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                    {chartType === 'pie' ? (
                        <PieChart>
                            <Pie
                                data={expenseData}
                                innerRadius={80}
                                outerRadius={110}
                                paddingAngle={8}
                                dataKey="value"
                            >
                                {expenseData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ background: '#111', border: '1px solid #333', borderRadius: '12px' }}
                                formatter={(value: any, name: any, props: any) => [`${formatMoney(value || 0)} (${props.payload.percent}%)`, name]}
                            />
                            <Legend layout="horizontal" verticalAlign="bottom" align="center" />
                        </PieChart>
                    ) : chartType === 'bar' ? (
                        <BarChart data={expenseData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="name" stroke="#666" fontSize={12} />
                            <YAxis hide />
                            <Tooltip contentStyle={{ background: '#111', border: 'none', borderRadius: '10px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} formatter={(val: number | undefined) => formatMoney(val || 0)} />
                            <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                                {expenseData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Bar>
                        </BarChart>
                    ) : (
                        <LineChart data={monthlyData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="month" stroke="#666" fontSize={12} />
                            <YAxis hide />
                            <Tooltip contentStyle={{ background: '#111', border: 'none', borderRadius: '10px' }} formatter={(val: number | undefined) => formatMoney(val || 0)} />
                            <Legend />
                            <Line type="monotone" dataKey="income" stroke="var(--accent-emerald)" strokeWidth={3} dot={{ r: 6 }} />
                            <Line type="monotone" dataKey="expense" stroke="var(--accent-crimson)" strokeWidth={3} dot={{ r: 6 }} />
                        </LineChart>
                    )}
                </ResponsiveContainer>
            </div>
        </div>
    );
};
