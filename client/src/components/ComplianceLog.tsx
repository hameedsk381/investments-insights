import { CheckCircle2, XCircle, Clock, ShieldCheck, User } from "lucide-react";
import { cn } from "../lib/utils";

export interface AuditLogItem {
    id: string;
    action: 'approve' | 'reject' | 'generate';
    user: string;
    timestamp: string;
    detail: string;
}

interface ComplianceLogProps {
    logs: AuditLogItem[];
}

export function ComplianceLog({ logs }: ComplianceLogProps) {
    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 space-y-1">
                {logs.length === 0 ? (
                    <div className="text-center text-muted-foreground py-12 px-6">
                        <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-3 opacity-50">
                            <Clock className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-medium">No system events logged</p>
                    </div>
                ) : (
                    logs.map((log) => (
                        <div key={log.id} className="group flex items-start space-x-4 p-4 hover:bg-zinc-50 transition-all border-b border-zinc-100 last:border-0">
                            <div className={cn(
                                "mt-1 p-1.5 rounded-lg flex-shrink-0",
                                log.action === 'approve' && "bg-green-100 text-green-700",
                                log.action === 'reject' && "bg-red-100 text-red-700",
                                log.action === 'generate' && "bg-blue-100 text-blue-700"
                            )}>
                                {log.action === 'approve' && <CheckCircle2 className="w-4 h-4" />}
                                {log.action === 'reject' && <XCircle className="w-4 h-4" />}
                                {log.action === 'generate' && <ShieldCheck className="w-4 h-4" />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-foreground leading-snug group-hover:text-primary transition-colors truncate">
                                    {log.detail}
                                </p>
                                <div className="flex items-center gap-3 mt-1.5">
                                    <div className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                                        <User className="w-3 h-3" /> {log.user}
                                    </div>
                                    <div className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground uppercase tracking-widest bg-zinc-100 px-2 py-0.5 rounded-full">
                                        <Clock className="w-3 h-3" /> {log.timestamp}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
