import React, { useState } from 'react';
import useRecordStore from '../store/useRecordStore';
import { Input } from '@/components/ui/input';
import { Search, Filter, Trash2, Edit2 } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const Records = () => {
    const { records, deleteRecord } = useRecordStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all'); // 'all', 'receive', 'give'

    const filteredRecords = records.filter(record => {
        const matchesSearch = record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            record.note?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterType === 'all' || record.type === filterType;
        return matchesSearch && matchesFilter;
    });

    const handleDelete = (id) => {
        if (window.confirm('确定要删除这条记录吗？')) {
            deleteRecord(id);
        }
    }

    return (
        <div className="flex flex-col h-full space-y-4 p-4">
            {/* Header / Search */}
            <div className="flex flex-col space-y-4 pt-2">
                <h1 className="text-xl font-bold">全部记录</h1>
                <div className="flex gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            placeholder="搜索姓名、备注..."
                            className="pl-9 h-9"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    {/* Mock Filter Button for now, or simple toggle */}
                </div>
                {/* Filter Tabs */}
                <div className="flex p-1 bg-muted rounded-lg">
                    {['all', 'receive', 'give'].map(type => (
                        <button
                            key={type}
                            onClick={() => setFilterType(type)}
                            className={cn(
                                "flex-1 py-1.5 text-xs font-medium rounded-md transition-all",
                                filterType === type ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground/80"
                            )}
                        >
                            {type === 'all' ? '全部' : type === 'receive' ? '收礼' : '付礼'}
                        </button>
                    ))}
                </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto space-y-3 pb-2 w-full">
                {filteredRecords.length === 0 ? (
                    <div className="text-center py-20 text-muted-foreground">
                        没有找到记录
                    </div>
                ) : (
                    filteredRecords.map(record => (
                        <div key={record.id} className="bg-card p-4 rounded-lg border shadow-sm flex flex-col gap-2 group relative">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <div className={cn(
                                        "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
                                        record.type === 'receive' ? "bg-blue-100 text-blue-600" : "bg-red-100 text-red-600"
                                    )}>
                                        {record.name[0]}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm">{record.name}</div>
                                        <div className="text-xs text-muted-foreground">
                                            {format(new Date(record.date), 'yyyy年MM月dd日', { locale: zhCN })} · {record.category}
                                        </div>
                                    </div>
                                </div>
                                <div className={cn(
                                    "font-bold text-lg",
                                    record.type === 'receive' ? "text-blue-600" : "text-red-600"
                                )}>
                                    {record.type === 'receive' ? '+' : '-'}{record.amount}
                                </div>
                            </div>
                            {record.note && (
                                <div className="text-xs text-muted-foreground bg-muted/30 p-1.5 rounded">
                                    备注: {record.note}
                                </div>
                            )}

                            {/* Actions (visible on hover or generic place) - For mobile maybe swipe or long press, keeping simple trash icon for now */}
                            <button
                                onClick={() => handleDelete(record.id)}
                                className="absolute bottom-2 right-2 p-1.5 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Records;
