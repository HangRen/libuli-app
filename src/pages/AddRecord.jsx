import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import useRecordStore, { CATEGORIES } from '../store/useRecordStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Check, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const QUICK_AMOUNTS = [100, 200, 300, 500, 600, 800, 1000];

const AddRecord = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const initialType = searchParams.get('type') || 'receive';

    const { addRecord } = useRecordStore();

    const [formData, setFormData] = useState({
        type: initialType, // 'receive' | 'give'
        name: '',
        amount: '',
        date: format(new Date(), 'yyyy-MM-dd'),
        category: '婚宴',
        note: '',
        paymentMethod: '现金'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.amount) {
            alert('请填写姓名和金额');
            return;
        }
        addRecord(formData);
        navigate('/');
    };

    const toggleType = (type) => {
        setFormData(prev => ({ ...prev, type }));
    };

    return (
        <div className="flex flex-col h-full bg-background">
            {/* Header */}
            <div className="flex items-center p-4 border-b bg-card">
                <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                    <ArrowLeft className="w-6 h-6" />
                </Button>
                <div className="flex-1 flex justify-center mx-4">
                    <div className="flex bg-muted rounded-full p-1">
                        <button
                            onClick={() => toggleType('receive')}
                            className={cn(
                                "px-6 py-1.5 rounded-full text-sm font-medium transition-all",
                                formData.type === 'receive' ? "bg-white shadow-sm text-blue-600" : "text-muted-foreground"
                            )}
                        >
                            收礼
                        </button>
                        <button
                            onClick={() => toggleType('give')}
                            className={cn(
                                "px-6 py-1.5 rounded-full text-sm font-medium transition-all",
                                formData.type === 'give' ? "bg-white shadow-sm text-red-600" : "text-muted-foreground"
                            )}
                        >
                            付礼
                        </button>
                    </div>
                </div>
                <div className="w-10"></div> {/* Spacer for alignment */}
            </div>

            <div className="flex-1 overflow-y-auto p-4 pb-24">
                <Card className="border-none shadow-none bg-transparent">
                    <CardContent className="p-0 space-y-6">
                        {/* Amount Input */}
                        <div className="space-y-3">
                            <label className="text-sm font-medium text-muted-foreground">金额</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-2xl font-bold text-muted-foreground">¥</span>
                                <Input
                                    type="number"
                                    className="pl-8 text-3xl font-bold h-16 bg-card"
                                    placeholder="0"
                                    value={formData.amount}
                                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                />
                            </div>
                            {/* Quick Amounts */}
                            <div className="flex flex-wrap gap-2">
                                {QUICK_AMOUNTS.map(amt => (
                                    <button
                                        key={amt}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, amount: String(amt) })}
                                        className="px-3 py-1.5 bg-card border rounded-full text-sm hover:border-primary hover:text-primary transition-colors"
                                    >
                                        {amt}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Name Input */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">姓名</label>
                            <div className="flex gap-2">
                                <div className="relative flex-1">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                        className="pl-9"
                                        placeholder="请输入姓名"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <Button variant="outline" size="icon">
                                    <span className="sr-only">通讯录</span>
                                    <User className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Other Fields */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">日期</label>
                                <Input
                                    type="date"
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">事由</label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                >
                                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">备注</label>
                            <Input
                                placeholder="选填，如：微信支付，带了女朋友"
                                value={formData.note}
                                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                            />
                        </div>

                    </CardContent>
                </Card>
            </div>

            {/* Footer Action */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t safe-area-bottom">
                <Button className="w-full text-lg h-12 rounded-full" onClick={handleSubmit}>
                    <Check className="w-5 h-5 mr-2" /> 保存记录
                </Button>
            </div>
        </div>
    );
};

export default AddRecord;
