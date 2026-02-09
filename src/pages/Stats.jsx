import React from 'react';
import useRecordStore from '../store/useRecordStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Stats = () => {
    const { records, getStats } = useRecordStore();
    const stats = getStats();

    // Data for charts
    const categoryData = React.useMemo(() => {
        const map = {};
        records.forEach(r => {
            if (!map[r.category]) map[r.category] = 0;
            if (r.type === 'give') map[r.category] += Number(r.amount);
        });
        return Object.entries(map)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value)
            .slice(0, 5);
    }, [records]);

    return (
        <div className="p-4 space-y-6 pb-20">
            <h1 className="text-xl font-bold pt-2">统计分析</h1>

            {/* Overview Cards */}
            <div className="grid grid-cols-2 gap-4">
                <Card>
                    <CardContent className="p-4 flex flex-col items-center justify-center h-24">
                        <span className="text-xs text-muted-foreground mb-1">总收入 (收礼)</span>
                        <span className="text-xl font-bold text-blue-600">{stats.totalReceived}</span>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex flex-col items-center justify-center h-24">
                        <span className="text-xs text-muted-foreground mb-1">总支出 (付礼)</span>
                        <span className="text-xl font-bold text-red-600">{stats.totalGiven}</span>
                    </CardContent>
                </Card>
            </div>

            {/* Category Chart */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-base">礼金支出场景 (Top 5)</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-64 w-full">
                        {categoryData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={categoryData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                                    <XAxis type="number" hide />
                                    <YAxis type="category" dataKey="name" width={50} tick={{ fontSize: 12 }} />
                                    <Tooltip cursor={{ fill: 'transparent' }} />
                                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={`hsl(var(--chart-${(index % 5) + 1}))`} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
                                暂无支出数据
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* AI Summary Stub */}
            <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle className="text-base text-primary">AI 年度账单</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                    根据您的当前记录，您今年在“{categoryData[0]?.name || '无'}”方面花费最多。
                    建议关注下半年的支出计划。
                </CardContent>
            </Card>
        </div>
    );
};

export default Stats;
