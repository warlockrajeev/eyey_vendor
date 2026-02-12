"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    IndianRupee,
    BarChart3,
    Star,
    UserCircle,
    LifeBuoy,
    LogOut,
    ChevronRight,
    Plus
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/vendor/dashboard" },
    {
        name: "Products", icon: Package, path: "/vendor/dashboard/products",
        submenu: [
            { name: "All Products", path: "/vendor/dashboard/products" },
            { name: "Add Product", path: "/vendor/dashboard/products/add", icon: Plus }
        ]
    },
    { name: "Orders", icon: ShoppingCart, path: "/vendor/dashboard/orders" },
    { name: "Earnings", icon: IndianRupee, path: "/vendor/dashboard/earnings" },
    // { name: "Analytics", icon: BarChart3, path: "/vendor/dashboard/analytics" },
    { name: "Reviews", icon: Star, path: "/vendor/dashboard/reviews" },
    { name: "Profile", icon: UserCircle, path: "/vendor/dashboard/profile" },
    // { name: "Support", icon: LifeBuoy, path: "/vendor/dashboard/support" },
];

export default function Sidebar({ vendor }) {
    const pathname = usePathname();

    const initials = vendor?.businessName?.[0] || "V";

    return (
        <aside className="w-72 bg-primary h-screen fixed left-0 top-0 text-slate-300 flex flex-col z-50">
            {/* Brand */}
            <div className="p-8 pb-10">
                <div className="flex items-center gap-3">
                    <div className="bg-white/10 w-10 h-10 rounded-xl flex items-center justify-center border border-white/5">
                        <span className="text-white font-black text-xl tracking-tighter italic">{initials}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-black text-2xl tracking-tighter text-white leading-none uppercase truncate max-w-[150px]">{vendor?.businessName?.split(' ')[0] || 'EYEY'}</span>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary">Vendor Hub</span>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto overflow-hidden">
                {menuItems.map((item) => {
                    const isActive = pathname === item.path || pathname.startsWith(item.path + "/");
                    return (
                        <div key={item.name} className="space-y-1">
                            <Link
                                href={item.path}
                                className={cn(
                                    "flex items-center justify-between px-4 py-3 rounded-xl transition-all group",
                                    isActive
                                        ? "bg-secondary text-white shadow-lg shadow-secondary/20"
                                        : "hover:bg-white/5 hover:text-white"
                                )}
                            >
                                <div className="flex items-center gap-4">
                                    <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300")} />
                                    <span className="text-sm font-bold tracking-wide">{item.name}</span>
                                </div>
                                {item.submenu && <ChevronRight className={cn("w-4 h-4 transition-transform", isActive && "rotate-90")} />}
                            </Link>

                            {item.submenu && isActive && (
                                <div className="ml-9 space-y-1 pt-1">
                                    {item.submenu.map((sub) => (
                                        <Link
                                            key={sub.name}
                                            href={sub.path}
                                            className={cn(
                                                "flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-bold transition-all",
                                                pathname === sub.path ? "text-secondary" : "text-slate-500 hover:text-slate-300"
                                            )}
                                        >
                                            {sub.icon && <sub.icon className="w-3 h-3" />}
                                            {sub.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </nav>

            {/* Footer / Profile Mini */}
            <div className="p-4 border-t border-white/5">
                <div className="bg-white/5 rounded-2xl p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white font-black italic">
                        {initials}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-black text-white truncate">{vendor?.businessName || "Vendor Name"}</p>
                        <p className="text-[10px] text-slate-500 font-bold truncate tracking-wider">OFFICIAL VENDOR</p>
                    </div>
                    <button
                        onClick={() => {
                            fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/vendor/logout`, { method: "POST", credentials: "include" })
                                .finally(() => window.location.href = "/vendor/login");
                        }}
                        className="text-slate-500 hover:text-danger hover:bg-danger/10 p-2 rounded-lg transition-all"
                    >
                        <LogOut className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </aside>
    );
}
