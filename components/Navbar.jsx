"use client";

import React from "react";
import {
    Bell,
    Search,
    ChevronDown,
    Moon,
    Globe,
    TrendingUp,
    ShieldCheck,
    Menu
} from "lucide-react";

export default function Navbar() {
    return (
        <header className="h-20 bg-white border-b border-slate-200 sticky top-0 z-40 px-8 flex items-center justify-between shadow-sm">
            {/* Search & Stats Mini */}
            <div className="flex items-center gap-8">
                <div className="relative group hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-secondary transition-colors" />
                    <input
                        className="bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm font-medium w-64 focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all"
                        placeholder="Search orders, products..."
                    />
                </div>

                <div className="hidden lg:flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-success" />
                        <span className="text-xs font-black text-primary italic">₹1,24,500</span>
                    </div>
                    <div className="h-3 w-[1px] bg-slate-200"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Today's Earnings</span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
                <button className="p-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-500 transition-all relative">
                    <Globe className="w-5 h-5" />
                </button>

                <button className="p-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-500 transition-all relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border-2 border-white animate-pulse"></span>
                </button>

                <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>

                <button className="flex items-center gap-3 pl-1 pr-3 py-1 bg-slate-50 hover:bg-slate-100 rounded-xl transition-all border border-slate-100">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                        <ShieldCheck className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left hidden sm:block">
                        <p className="text-xs font-black text-primary italic">Ray-Ban Support</p>
                        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Verified Official</p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>
            </div>
        </header>
    );
}
