import React from 'react';
import { useNavigate } from 'react-router-dom';
import useRecordStore from '../store/useRecordStore';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, ArrowDownLeft, Plus, ChevronRight, Settings } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const Home = () => {
    const navigate = useNavigate();
    const { records, getStats } = useRecordStore();
    const stats = getStats();
    const recentRecords = records.slice(0, 5); // Latest 5

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-4 space-y-6"
        >
            {/* Header */}
            <div className="flex justify-between items-center pt-2 px-1">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground/90">礼不理</h1>
                    <p className="text-xs text-muted-foreground font-medium mt-0.5">极简人情记账</p>
                </div>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-black/5" onClick={() => navigate('/settings')}>
                    <span className="sr-only">设置</span>
                    <Settings className="w-6 h-6 text-muted-foreground" />
                </Button>
            </div>

            {/* Stats Card */}
            <Card className="bg-gradient-to-br from-primary to-blue-600 text-primary-foreground border-none shadow-xl shadow-blue-900/10 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                <CardContent className="p-6 relative">
                    <div className="flex flex-col space-y-5">
                        <div className="flex justify-between items-center">
                            <span className="text-primary-foreground/90 text-sm font-medium">本月净收支</span>
                            <span className="bg-white/20 px-2 py-0.5 rounded-full text-[10px] font-medium backdrop-blur-sm">
                                {format(new Date(), 'yyyy年M月')}
                            </span>
                        </div>
                        <div className="text-4xl font-bold tracking-tight">
                            {stats.net > 0 ? '+' : ''}{stats.net} <span className="text-lg font-normal opacity-80">元</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 pt-1">
                            <div className="flex flex-col p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                                <span className="text-[10px] text-primary-foreground/80 flex items-center mb-1">
                                    <ArrowDownLeft className="w-3 h-3 mr-1" /> 收礼总额
                                </span>
                                <span className="text-lg font-semibold">{stats.totalReceived}</span>
                            </div>
                            <div className="flex flex-col p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                                <span className="text-[10px] text-primary-foreground/80 flex items-center mb-1">
                                    <ArrowUpRight className="w-3 h-3 mr-1" /> 付礼总额
                                </span>
                                <span className="text-lg font-semibold">{stats.totalGiven}</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
                <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="h-24 rounded-xl flex flex-col items-center justify-center space-y-2 bg-white hover:bg-blue-50/50 text-blue-600 border border-blue-100 shadow-sm transition-colors"
                    onClick={() => navigate('/add?type=receive')}
                >
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-1">
                        <Plus className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-sm">记一笔收礼</span>
                </motion.button>

                <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="h-24 rounded-xl flex flex-col items-center justify-center space-y-2 bg-white hover:bg-red-50/50 text-red-600 border border-red-100 shadow-sm transition-colors"
                    onClick={() => navigate('/add?type=give')}
                >
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mb-1">
                        <ArrowUpRight className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-sm">记一笔付礼</span>
                </motion.button>
            </div>

            {/* Recent Records */}
            <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center px-1">
                    <h2 className="text-lg font-bold text-foreground/80">最近记录</h2>
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground text-xs" onClick={() => navigate('/records')}>
                        全部 <ChevronRight className="w-3 h-3 ml-0.5" />
                    </Button>
                </div>

                {recentRecords.length === 0 ? (
                    <div className="text-center py-10 text-muted-foreground text-sm bg-muted/30 rounded-xl border border-dashed">
                        暂无记录，快去记一笔吧~
                    </div>
                ) : (
                    <div className="space-y-3">
                        {recentRecords.map((record, i) => (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 * i }}
                                key={record.id}
                                className="bg-card p-4 rounded-xl border-border/50 shadow-sm flex justify-between items-center hover:shadow-md transition-shadow"
                            >
                                <div className="flex items-center space-x-4">
                                    <div className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-sm ring-2 ring-white",
                                        record.type === 'receive' ? "bg-gradient-to-br from-blue-100 to-blue-200 text-blue-700" : "bg-gradient-to-br from-red-100 to-red-200 text-red-700"
                                    )}>
                                        {record.name[0]}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm">{record.name}</div>
                                        <div className="text-xs text-muted-foreground mt-0.5">
                                            {record.category} · {format(new Date(record.date || record.createdAt), 'MM-dd', { locale: zhCN })}
                                        </div>
                                    </div>
                                </div>
                                <div className={cn(
                                    "font-bold text-base font-mono",
                                    record.type === 'receive' ? "text-blue-600" : "text-red-600"
                                )}>
                                    {record.type === 'receive' ? '+' : '-'}{record.amount}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default Home;
