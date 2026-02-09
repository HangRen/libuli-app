import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Home, PlusCircle, List, PieChart, Users, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const Layout = () => {
    return (
        <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50/80 via-background to-emerald-50/50 text-foreground overflow-hidden">
            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto pb-20 no-scrollbar">
                <Outlet />
            </main>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 border-t bg-card/80 backdrop-blur-md safe-area-bottom pb-1 shadow-[0_-1px_3px_rgba(0,0,0,0.05)]">
                <div className="flex justify-around items-center h-16">
                    <NavItem to="/" icon={Home} label="首页" />
                    <NavItem to="/records" icon={List} label="记录" />

                    {/* Main Action Button (Add) - Raised/Prominent */}
                    <div className="-mt-8">
                        <NavLink
                            to="/add"
                            className={({ isActive }) => cn(
                                "flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-transform active:scale-95",
                                isActive
                                    ? "bg-primary text-primary-foreground ring-4 ring-background shadow-primary/30"
                                    : "bg-primary text-primary-foreground ring-4 ring-background shadow-primary/30"
                            )}
                        >
                            <PlusCircle className="w-8 h-8" />
                        </NavLink>
                    </div>

                    <NavItem to="/stats" icon={PieChart} label="统计" />
                    <NavItem to="/contacts" icon={Users} label="人情" />
                </div>
            </nav>
        </div>
    );
};

const NavItem = ({ to, icon: Icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) => cn(
            "flex flex-col items-center justify-center w-12 h-full space-y-1 text-[10px] font-medium transition-colors",
            isActive ? "text-primary scale-105" : "text-muted-foreground hover:text-foreground"
        )}
    >
        {({ isActive }) => (
            <>
                <Icon className="w-5 h-5 mb-0.5" strokeWidth={isActive ? 2.5 : 2} />
                <span>{label}</span>
            </>
        )}
    </NavLink>
);

export default Layout;
