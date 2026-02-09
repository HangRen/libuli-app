import React, { useState, useMemo } from 'react';
import useRecordStore from '../store/useRecordStore';
import { AIService } from '@/lib/ai';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, User, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const Contacts = () => {
    const { records } = useRecordStore();
    const [selectedContact, setSelectedContact] = useState(null);

    // Aggregate unique contacts
    const contacts = useMemo(() => {
        const map = {};
        records.forEach(r => {
            if (!map[r.name]) {
                map[r.name] = { name: r.name, received: 0, given: 0, count: 0, lastDate: r.date };
            }
            if (r.type === 'receive') map[r.name].received += Number(r.amount);
            else map[r.name].given += Number(r.amount);
            map[r.name].count += 1;
            if (new Date(r.date) > new Date(map[r.name].lastDate)) map[r.name].lastDate = r.date;
        });
        return Object.values(map).sort((a, b) => new Date(b.lastDate) - new Date(a.lastDate));
    }, [records]);

    if (selectedContact) {
        return <ContactDetail contact={selectedContact} onBack={() => setSelectedContact(null)} />;
    }

    return (
        <div className="p-4 space-y-4">
            <h1 className="text-xl font-bold pt-2">人情往来</h1>
            <div className="space-y-3">
                {contacts.length === 0 ? (
                    <div className="text-center py-20 text-muted-foreground">暂无联系人</div>
                ) : (
                    contacts.map(c => (
                        <div
                            key={c.name}
                            onClick={() => setSelectedContact(c)}
                            className="bg-card p-4 rounded-lg border shadow-sm flex items-center justify-between active:bg-accent transition-colors cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                    {c.name[0]}
                                </div>
                                <div>
                                    <div className="font-semibold">{c.name}</div>
                                    <div className="text-xs text-muted-foreground">
                                        共 {c.count} 笔往来
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className={cn("text-sm font-medium", c.received - c.given >= 0 ? "text-blue-600" : "text-red-600")}>
                                    {c.received - c.given >= 0 ? '收多于付' : '付多于收'}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    净值 {Math.abs(c.received - c.given)}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

const ContactDetail = ({ contact, onBack }) => {
    const { records } = useRecordStore();
    const contactRecords = records.filter(r => r.name === contact.name).sort((a, b) => new Date(b.date) - new Date(a.date));

    // AI Analysis State
    const [analysis, setAnalysis] = useState(null);
    const [loadingAI, setLoadingAI] = useState(false);

    const handleAnalyze = async () => {
        setLoadingAI(true);
        const result = await AIService.analyzeReciprocity(contact.name, contact.received, contact.given);
        setAnalysis(result);
        setLoadingAI(false);
    };

    return (
        <div className="flex flex-col h-full bg-background p-4 space-y-4 pb-20">
            {/* Header */}
            <div className="flex items-center space-x-2 pt-2">
                <Button variant="ghost" size="icon" onClick={onBack}>
                    <ArrowLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-xl font-bold">{contact.name}</h1>
            </div>

            {/* Summary Card */}
            <Card>
                <CardContent className="p-6 grid grid-cols-2 gap-4 text-center">
                    <div>
                        <div className="text-sm text-muted-foreground">累计收礼</div>
                        <div className="text-2xl font-bold text-blue-600">+{contact.received}</div>
                    </div>
                    <div>
                        <div className="text-sm text-muted-foreground">累计付礼</div>
                        <div className="text-2xl font-bold text-red-600">-{contact.given}</div>
                    </div>
                </CardContent>
            </Card>

            {/* AI Analysis */}
            <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-blue-100">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center text-purple-700">
                        <Sparkles className="w-4 h-4 mr-2" /> AI 人情智能分析
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                    {analysis ? (
                        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                            {analysis}
                        </div>
                    ) : (
                        <Button
                            variant="secondary"
                            size="sm"
                            className="w-full bg-white/50 hover:bg-white/80"
                            onClick={handleAnalyze}
                            disabled={loadingAI}
                        >
                            {loadingAI ? "AI正在分析..." : "点击分析人情对等度"}
                        </Button>
                    )}
                </CardContent>
            </Card>

            {/* History List */}
            <div className="space-y-3">
                <h3 className="font-semibold text-sm text-muted-foreground">往来记录</h3>
                {contactRecords.map(r => (
                    <div key={r.id} className="bg-card p-3 rounded-lg border flex justify-between items-center text-sm">
                        <div>
                            <span className={cn(
                                "inline-block px-1.5 py-0.5 rounded text-[10px] mr-2",
                                r.type === 'receive' ? "bg-blue-100 text-blue-700" : "bg-red-100 text-red-700"
                            )}>
                                {r.type === 'receive' ? '收' : '付'}
                            </span>
                            <span>{r.category}</span>
                            {r.note && <span className="text-muted-foreground ml-2 text-xs">({r.note})</span>}
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="font-bold">{r.amount}</span>
                            <span className="text-[10px] text-muted-foreground">{r.date}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Contacts;
