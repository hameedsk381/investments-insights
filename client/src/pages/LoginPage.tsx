import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/card';
import { Loader2, ArrowLeft, ShieldCheck, Lock, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('admin');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const formData = new FormData();
            formData.append('username', username);
            formData.append('password', password);

            const res = await fetch('http://localhost:8000/token', {
                method: 'POST',
                body: formData,
            });

            if (res.ok) {
                const data = await res.json();
                login(data.access_token);
                navigate('/dashboard');
            } else {
                const errData = await res.json();
                setError(errData.detail || 'Access denied. Please verify your investigator credentials.');
            }
        } catch (e) {
            setError('Biometric authentication system offline or server unreachable.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-transparent relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full z-0 opacity-40">
                <div className="absolute top-[10%] left-[10%] w-96 h-96 bg-blue-300 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-purple-300 rounded-full blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-lg relative z-10"
            >
                <div className="text-center mb-10">
                    <Link to="/" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all mb-8 bg-white/50 px-4 py-2 rounded-full border shadow-sm">
                        <ArrowLeft className="w-4 h-4" /> Return to Terminal
                    </Link>
                    <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-primary/30 rotate-3">
                        <ShieldCheck className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-4xl font-black tracking-tight text-foreground">Secure Analyst Portal</h1>
                    <p className="text-muted-foreground mt-2 font-medium">InvestPulse Enterprise Intelligence System</p>
                </div>

                <Card className="premium-card p-4">
                    <CardHeader className="text-center pb-8 border-b mx-6 px-0">
                        <CardTitle className="text-2xl">Identity Verification</CardTitle>
                        <CardDescription className="text-sm font-medium">Please sign in to access sensitive client portfolio insights</CardDescription>
                    </CardHeader>
                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-6 pt-10 px-8">
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-red-50 border-2 border-red-100 text-red-700 text-sm font-bold p-4 rounded-xl flex items-center gap-3"
                                >
                                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                    {error}
                                </motion.div>
                            )}

                            <div className="space-y-3">
                                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Username</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50" />
                                    <input
                                        type="text"
                                        className="w-full h-14 bg-zinc-50 rounded-xl pl-12 pr-4 border-2 border-transparent focus:border-primary/20 transition-all outline-none font-bold text-foreground"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                        placeholder="Analyst ID"
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Access Token</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50" />
                                    <input
                                        type="password"
                                        className="w-full h-14 bg-zinc-50 rounded-xl pl-12 pr-4 border-2 border-transparent focus:border-primary/20 transition-all outline-none font-bold text-foreground"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="px-8 pb-8 pt-4">
                            <Button type="submit" disabled={loading} size="lg" className="w-full h-16 text-lg font-black button-glow rounded-2xl">
                                {loading ? <Loader2 className="w-5 h-5 animate-spin mr-3" /> : <ShieldCheck className="w-5 h-5 mr-3" />}
                                Authenticate Analyst
                            </Button>
                        </CardFooter>
                    </form>
                </Card>

                <p className="text-center mt-10 text-xs font-bold text-muted-foreground/60 uppercase tracking-widest">
                    Authorized Personnel Only — Admin Access: admin / admin
                </p>
            </motion.div>
        </div>
    );
}
