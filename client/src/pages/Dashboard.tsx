import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '../components/ui/card';
import { generateInsights, type Insight } from '../lib/groq';
import { cn } from '../lib/utils';
import { ComplianceLog } from '../components/ComplianceLog';
import { useAuth } from '../context/AuthContext';
import { Loader2, ThumbsUp, ThumbsDown, Share2, AlertTriangle, TrendingUp, DollarSign, Search, Filter, Plus, Shield, BarChart3 } from 'lucide-react';

export function Dashboard() {
    const { token } = useAuth();
    const [context, setContext] = useState(
        "Client: John Doe (Risk: Moderate). Portfolio: 45% Tech Stocks, 10% Bonds, 45% Cash. Market recently dipped in Tech. Client goals: Retirement in 15 years."
    );
    const [loading, setLoading] = useState(false);
    const [insights, setInsights] = useState<Insight[]>([]);
    const [logs, setLogs] = useState<import('../components/ComplianceLog').AuditLogItem[]>([]);

    const fetchLogs = async () => {
        if (!token) return;
        try {
            const res = await fetch('http://localhost:8000/api/logs', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setLogs(data);
            }
        } catch (e) {
            console.error("Failed to fetch logs", e);
        }
    };

    useEffect(() => { fetchLogs(); }, []);

    const handleGenerate = async () => {
        if (!token) return;
        setLoading(true);
        setInsights([]);
        try {
            const results = await generateInsights(context, token);
            setInsights(results);
            await fetchLogs();
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const logAction = async (action: 'approve' | 'reject', detail: string) => {
        if (!token) return;
        try {
            const res = await fetch('http://localhost:8000/api/logs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ action, user: 'Lead RM', detail })
            });
            if (res.ok) await fetchLogs();
        } catch (e) {
            console.error("Failed to log action", e);
        }
    }

    const handleApprove = async (index: number, insight: Insight) => {
        await logAction('approve', `Validated: ${insight.headline.substring(0, 40)}`);
        setInsights(prev => prev.filter((_, i) => i !== index));
    };

    const handleReject = async (index: number, insight: Insight) => {
        await logAction('reject', `Instruction Dismissed: ${insight.headline.substring(0, 40)}`);
        setInsights(prev => prev.filter((_, i) => i !== index));
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'risk': return <div className="p-2 bg-amber-100 rounded-lg"><AlertTriangle className="w-5 h-5 text-amber-600" /></div>;
            case 'performance': return <div className="p-2 bg-green-100 rounded-lg"><TrendingUp className="w-5 h-5 text-green-600" /></div>;
            case 'tax': return <div className="p-2 bg-emerald-100 rounded-lg"><DollarSign className="w-5 h-5 text-emerald-600" /></div>;
            default: return <div className="p-2 bg-blue-100 rounded-lg"><BarChart3 className="w-5 h-5 text-blue-600" /></div>;
        }
    };

    return (
        <div className="min-h-screen pt-28 pb-12 px-4 md:px-8 bg-transparent">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Main Content */}
                    <div className="flex-1 space-y-8">
                        <div>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-4"
                            >
                                <div className="space-y-1">
                                    <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Client Intelligence</h1>
                                    <p className="text-muted-foreground font-medium text-lg">Lead Relationship Manager Workbench</p>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" className="h-11 px-5 border-2"><Filter className="w-4 h-4 mr-2" /> Filters</Button>
                                    <Button className="h-11 px-5 button-glow"><Plus className="w-4 h-4 mr-2" /> New Entry</Button>
                                </div>
                            </motion.div>
                        </div>

                        {/* Input Area */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                            <Card className="premium-card overflow-hidden">
                                <CardHeader className="bg-secondary/30 pb-4 border-b">
                                    <CardTitle className="text-xl">Portfolio Deep-Dive</CardTitle>
                                    <CardDescription className="text-muted-foreground">Synthesize latest portfolio data & market shifts into compliant client narratives</CardDescription>
                                </CardHeader>
                                <CardContent className="pt-6">
                                    <div className="relative group">
                                        <textarea
                                            className="w-full h-40 bg-zinc-50 border-2 border-transparent focus:border-primary/20 rounded-xl p-5 resize-none transition-all outline-none text-base font-medium text-foreground placeholder-muted-foreground/50 shadow-inner"
                                            value={context}
                                            onChange={(e) => setContext(e.target.value)}
                                            placeholder="Engine requires portfolio breakdown, client risk profile, and market context..."
                                        />
                                        <div className="absolute right-4 bottom-4 text-xs text-muted-foreground bg-white px-2 py-1 rounded-md border shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                            {context.length} characters
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter className="bg-zinc-50/50 justify-between py-4 border-t px-6">
                                    <div className="flex items-center text-sm text-muted-foreground gap-2">
                                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                        Groq-Engine: llama-3.3-70b-versatile
                                    </div>
                                    <Button onClick={handleGenerate} disabled={loading} size="lg" className="px-10 h-12 text-base font-bold button-glow">
                                        {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Synthesizing...</> : "Generate Intelligence Insights"}
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>

                        {/* Insights Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <AnimatePresence mode="popLayout">
                                {insights.map((insight, index) => (
                                    <motion.div
                                        key={index}
                                        layout
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.4 }}
                                    >
                                        <Card className="h-full flex flex-col premium-card overflow-hidden border-t-8 border-t-primary/80">
                                            <CardHeader className="pb-3 border-b bg-primary/[0.02]">
                                                <div className="flex items-center justify-between mb-4">
                                                    <div className="flex items-center space-x-3">
                                                        {getTypeIcon(insight.type)}
                                                        <span className="text-sm font-bold uppercase tracking-widest text-primary/80">{insight.type}</span>
                                                    </div>
                                                    <span className={cn(
                                                        "text-xs px-3 py-1 rounded-full font-bold border-2",
                                                        insight.confidence === 'high' ? "bg-green-50 border-green-200 text-green-700" : "bg-amber-50 border-amber-200 text-amber-700"
                                                    )}>
                                                        {insight.confidence.toUpperCase()} CONFIDENCE
                                                    </span>
                                                </div>
                                                <CardTitle className="text-2xl font-bold leading-tight tracking-tight">{insight.headline}</CardTitle>
                                            </CardHeader>
                                            <CardContent className="flex-1 space-y-6 pt-6 px-6">
                                                <div>
                                                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Rationale</h4>
                                                    <p className="text-foreground/90 font-medium leading-relaxed">{insight.whyThisMatters}</p>
                                                </div>

                                                <div className="p-4 bg-secondary/50 rounded-xl border border-primary/5">
                                                    <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Market Delta</h4>
                                                    <p className="text-foreground/80 font-semibold">{insight.whatChanged}</p>
                                                </div>

                                                {insight.actions && (
                                                    <div className="space-y-3">
                                                        <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Suggested RM Actions</h4>
                                                        <div className="flex flex-wrap gap-2">
                                                            {insight.actions.map((action, i) => (
                                                                <span key={i} className="bg-white border text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm text-foreground/80">
                                                                    {action}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </CardContent>
                                            <CardFooter className="border-t pt-4 flex justify-between bg-zinc-50/50 p-6 pb-4">
                                                <div className="flex space-x-3">
                                                    <Button onClick={() => handleApprove(index, insight)} size="icon" variant="outline" className="w-12 h-12 rounded-xl text-green-600 border-2 hover:bg-green-50">
                                                        <ThumbsUp className="w-6 h-6" />
                                                    </Button>
                                                    <Button onClick={() => handleReject(index, insight)} size="icon" variant="outline" className="w-12 h-12 rounded-xl text-red-600 border-2 hover:bg-red-50">
                                                        <ThumbsDown className="w-6 h-6" />
                                                    </Button>
                                                </div>
                                                <Button size="lg" variant="secondary" className="px-8 font-bold border-2">
                                                    <Share2 className="w-5 h-5 mr-3" /> Share
                                                </Button>
                                            </CardFooter>
                                            <div className="px-6 py-2 pb-4 text-[10px] text-muted-foreground/60 italic text-center">
                                                {insight.disclaimer}
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            {insights.length === 0 && !loading && (
                                <div className="col-span-full py-20 text-center border-4 border-dashed rounded-3xl border-primary/5">
                                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Search className="w-8 h-8 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">No active insights</h3>
                                    <p className="text-muted-foreground max-w-sm mx-auto">Input portfolio context above and generate intelligence reports to see them here.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar / Logs */}
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="lg:w-96">
                        <Card className="premium-card h-full flex flex-col sticky top-28">
                            <CardHeader className="border-b bg-zinc-50 flex flex-row items-center justify-between pb-4">
                                <div>
                                    <CardTitle className="text-lg">Audit Trail</CardTitle>
                                    <CardDescription className="text-xs">Compliance-ready action logs</CardDescription>
                                </div>
                                <div className="p-2 bg-primary/10 rounded-lg">
                                    <Shield className="w-5 h-5 text-primary" />
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1 p-0 overflow-y-auto max-h-[calc(100vh-20rem)]">
                                <ComplianceLog logs={logs} />
                            </CardContent>
                            <CardFooter className="p-4 border-t bg-zinc-50">
                                <Button variant="link" className="w-full text-xs font-bold text-primary">Download Compliance PDF</Button>
                            </CardFooter>
                        </Card>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
