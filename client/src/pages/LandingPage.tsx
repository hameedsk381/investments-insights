import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ChevronRight, Shield, Zap, BarChart3, Globe, CheckCircle2 } from 'lucide-react';

export const LandingPage = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="container px-4 mx-auto relative z-10">
                    <div className="flex flex-wrap items-center -mx-4">
                        <div className="w-full lg:w-1/2 px-4 mb-12 lg:mb-0">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <span className="inline-block py-1 px-3 mb-4 text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 rounded-full">
                                    Next-Gen Wealth Management
                                </span>
                                <h1 className="text-5xl lg:text-7xl font-bold font-heading mb-6 leading-tight">
                                    Strategic <span className="text-gradient">Investment Insights</span> Powered by AI
                                </h1>
                                <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-lg">
                                    Empower your relationship managers with real-time, compliant, and hyper-personalized insights for every client portfolio.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link to="/login">
                                        <Button size="lg" className="h-14 px-8 text-lg button-glow w-full sm:w-auto">
                                            Get Started <ChevronRight className="ml-2 w-5 h-5" />
                                        </Button>
                                    </Link>
                                    <Button variant="outline" size="lg" className="h-14 px-8 text-lg border-2 hover:bg-secondary/50">
                                        Watch Demo
                                    </Button>
                                </div>
                                <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-green-500" /> Enterprise Grade
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-green-500" /> SEC Compliant
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                        <div className="w-full lg:w-1/2 px-4">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                                className="relative"
                            >
                                <div className="absolute -top-10 -left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
                                <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl animate-pulse" />
                                <img
                                    src="/hero_investment_ai.png"
                                    alt="Investment AI"
                                    className="relative z-10 w-full rounded-2xl shadow-2xl animate-float border border-white/50"
                                />
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white/30 backdrop-blur-sm border-y border-white/20">
                <div className="container px-4 mx-auto">
                    <div className="max-w-2xl mx-auto text-center mb-20">
                        <h2 className="text-4xl font-bold mb-4">Built for Elite Financial Institutions</h2>
                        <p className="text-muted-foreground text-lg">Harness the power of Large Language Models to transform complex data into actionable client narratives.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-primary-foreground">
                        {[
                            { icon: Zap, title: "Real-time Analysis", desc: "Instant evaluation of portfolio drift and market impacts.", bgColor: "bg-blue-500" },
                            { icon: Shield, title: "Compliance First", desc: "Every insight is cross-checked with regulatory guidelines.", bgColor: "bg-indigo-500" },
                            { icon: BarChart3, title: "Hyper-Personalized", desc: "Tailored narratives based on client-specific goals & tax status.", bgColor: "bg-violet-500" }
                        ].map((item, id) => (
                            <motion.div
                                key={id}
                                whileHover={{ y: -10 }}
                                className="premium-card p-10 text-left"
                            >
                                <div className={`w-14 h-14 ${item.bgColor} rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20`}>
                                    <item.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-foreground">{item.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trusted By Section */}
            <section className="py-20 text-center">
                <div className="container px-4 mx-auto">
                    <p className="uppercase tracking-widest text-xs font-bold text-muted-foreground mb-10">Trusted by modern wealth teams</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 grayscale opacity-50">
                        <div className="flex items-center gap-2 text-2xl font-bold"> <Globe className="w-8 h-8" /> VENTURE</div>
                        <div className="text-2xl font-bold italic">EQUITY.CO</div>
                        <div className="text-2xl font-serif">ASSET_LINK</div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="mt-auto py-12 border-t border-white/20 glass">
                <div className="container px-4 mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2 font-bold text-xl">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">I</div>
                        InvestmentPulse
                    </div>
                    <div className="flex gap-8 text-sm text-muted-foreground font-medium">
                        <a href="#" className="hover:text-primary transition-colors">Privacy</a>
                        <a href="#" className="hover:text-primary transition-colors">Compliance</a>
                        <a href="#" className="hover:text-primary transition-colors">Support</a>
                    </div>
                    <p className="text-sm text-muted-foreground">© 2026 InvestmentPulse AI. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};
