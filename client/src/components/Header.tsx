import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { BarChart3, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Header() {
    const { isAuthenticated, logout } = useAuth();

    return (
        <header className="fixed top-0 w-full z-50 glass">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center space-x-3 group">
                    <div className="bg-primary p-2.5 rounded-xl shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                        <BarChart3 className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-extrabold tracking-tight text-foreground">
                        Investment<span className="text-primary">Pulse</span>
                    </span>
                </Link>

                <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-muted-foreground">
                    <a href="#" className="hover:text-primary transition-colors">Insights</a>
                    <a href="#" className="hover:text-primary transition-colors">Portfolios</a>
                    <a href="#" className="hover:text-primary transition-colors">Compliance</a>
                    <a href="#" className="hover:text-primary transition-colors">Reports</a>
                </nav>

                <div className="flex items-center space-x-4">
                    {isAuthenticated ? (
                        <>
                            <div className="hidden lg:flex items-center gap-2 mr-2 text-sm font-medium text-muted-foreground">
                                <User className="w-4 h-4" /> Analyst Mode
                            </div>
                            <Button variant="outline" size="sm" onClick={logout} className="border-2 font-bold px-6">
                                Sign Out
                            </Button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors hidden sm:block">
                                Sign In
                            </Link>
                            <Link to="/login">
                                <Button size="sm" className="button-glow px-6 font-bold">
                                    Get Started
                                </Button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
