"use client";

import React from "react";
import {
    IndianRupee,
    ArrowUpRight,
    ArrowDownLeft,
    Download,
    Filter,
    Calendar,
    TrendingUp,
    Wallet,
    Building,
    CheckCircle2,
    Clock,
    ChevronRight,
    TrendingDown,
    Info
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from "recharts";

const monthlyEarnings = [
    { month: "Oct", amount: 124000 },
    { month: "Nov", amount: 156000 },
    { month: "Dec", amount: 189000 },
    { month: "Jan", amount: 245000 },
];

const transactions = [
    { id: "#STL-9921", date: "Jan 12, 2026", type: "Settlement", status: "Completed", amount: "₹1,24,500", acc: "HDFC ****9921" },
    { id: "#STL-9842", date: "Jan 05, 2026", type: "Settlement", status: "Completed", amount: "₹85,200", acc: "HDFC ****9921" },
    { id: "#COM-1201", date: "Jan 01, 2026", type: "Platform Fee", status: "Deducted", amount: "-₹12,450", acc: "System" },
    { id: "#STL-9712", date: "Dec 28, 2025", type: "Settlement", status: "Completed", amount: "₹1,42,000", acc: "HDFC ****9921" },
];

export default function EarningsPage() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary leading-none mb-2 italic">Earnings & Payouts</h1>
                    <p className="text-slate-500 font-bold text-sm tracking-wide uppercase">Financial summary and settlement reports</p>
                </div>
                <button className="btn-accent py-3 px-6 rounded-xl flex items-center gap-2 text-sm text-white font-black uppercase tracking-widest shadow-xl shadow-accent/20">
                    <Download className="w-5 h-5" /> Export Report
                </button>
            </div>

            {/* Financial Overview Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Balance Card */}
                <div className="lg:col-span-1 bg-primary rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/20 rounded-full -ml-12 -mb-12 blur-2xl"></div>

                    <div className="relative z-10 space-y-8">
                        <div className="flex justify-between items-start">
                            <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                                <Wallet className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Payout Balance</span>
                        </div>
                        <div>
                            <p className="text-4xl font-black italic">₹1,48,500</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2 flex items-center gap-1.5 line-through">
                                Next Settlement: Jan 15, 2026
                            </p>
                        </div>
                        <button className="w-full bg-white text-primary py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-transform active:scale-95 shadow-xl shadow-black/20">
                            Withdraw to Bank
                        </button>
                    </div>
                </div>

                {/* Mini Stats */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="dashboard-card bg-white p-8 flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                            <div className="bg-secondary/10 p-2.5 rounded-xl text-secondary">
                                <TrendingUp className="w-5 h-5" />
                            </div>
                            <div className="flex items-center gap-1 text-[10px] font-black text-success italic bg-green-50 px-2 py-0.5 rounded-full">
                                <ArrowUpRight className="w-3 h-3" /> +18.4%
                            </div>
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Gross Revenue</p>
                            <p className="text-2xl font-black text-primary italic mt-1 font-sans">₹28,54,000</p>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-50">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Total Sales (LTM)</p>
                        </div>
                    </div>

                    <div className="dashboard-card bg-white p-8 flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                            <div className="bg-danger/10 p-2.5 rounded-xl text-danger">
                                <TrendingDown className="w-5 h-5" />
                            </div>
                            <div className="flex items-center gap-1 text-[10px] font-black text-danger italic bg-red-50 px-2 py-0.5 rounded-full">
                                5.0% Fixed
                            </div>
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Marketplace Fee</p>
                            <p className="text-2xl font-black text-primary italic mt-1 font-sans">₹1,42,700</p>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-50 flex items-center gap-2">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Platform commission</p>
                            <Info className="w-3 h-3 text-slate-300" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts & Reports */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 dashboard-card bg-white p-8">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-lg font-black text-primary italic leading-none">Earnings Trends</h3>
                        <div className="flex gap-2">
                            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 italic text-[10px] font-bold text-slate-500">
                                Monthly Growth
                            </div>
                        </div>
                    </div>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={monthlyEarnings}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} fontWeight={800} axisLine={false} tickLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={10} fontWeight={800} axisLine={false} tickLine={false} tickFormatter={(value) => `₹${value / 1000}k`} />
                                <Tooltip
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ backgroundColor: "#0f172a", border: "none", borderRadius: "12px" }}
                                    itemStyle={{ color: "#fff", fontWeight: 800, fontSize: "12px" }}
                                />
                                <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                                    {monthlyEarnings.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index === 3 ? '#2563EB' : '#E2E8F0'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="dashboard-card bg-white p-8">
                    <h3 className="text-lg font-black text-primary italic leading-none mb-6">Payout Destination</h3>
                    <div className="space-y-6">
                        <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50 flex items-center gap-4">
                            <div className="bg-white p-3 rounded-xl shadow-sm"><Building className="w-6 h-6 text-primary" /></div>
                            <div className="flex-1">
                                <p className="text-xs font-black text-primary">HDFC Bank Ltd.</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">**** 9921 • CURRENT ACC</p>
                            </div>
                            <button className="text-[10px] font-black text-secondary hover:underline tracking-widest">CHANGE</button>
                        </div>
                        <div className="p-4 bg-green-50/50 rounded-2xl border border-green-100 flex gap-3">
                            <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                            <div>
                                <p className="text-[11px] text-success font-black uppercase tracking-widest">Verified Account</p>
                                <p className="text-[10px] text-slate-500 font-medium leading-relaxed mt-1">This account is authorized for 24h instant settlements policy.</p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Recent Settlement ID</p>
                        <div className="flex items-center justify-between group cursor-pointer">
                            <span className="text-sm font-black text-primary italic group-hover:text-secondary transition-colors">#STL-9921</span>
                            <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-secondary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Settlement History Table */}
            <div className="dashboard-card bg-white overflow-hidden">
                <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-lg font-black text-primary italic">Statement History</h3>
                    <div className="flex gap-2">
                        <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:text-primary transition-all"><Filter className="w-4 h-4" /></button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                            <tr>
                                <th className="px-8 py-5">Transaction ID</th>
                                <th className="px-4 py-5">Type</th>
                                <th className="px-4 py-5">Date</th>
                                <th className="px-4 py-5">Destination</th>
                                <th className="px-4 py-5 text-right">Amount</th>
                                <th className="px-8 py-5 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {transactions.map((tx) => (
                                <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors group text-sm">
                                    <td className="px-8 py-5 font-black text-primary italic">{tx.id}</td>
                                    <td className="px-4 py-5 font-bold text-slate-600 uppercase text-[10px] tracking-widest">{tx.type}</td>
                                    <td className="px-4 py-5 text-slate-500 font-medium">{tx.date}</td>
                                    <td className="px-4 py-5 text-slate-500 font-medium italic">{tx.acc}</td>
                                    <td className={`px-4 py-5 text-right font-black italic ${tx.amount.startsWith('-') ? "text-danger" : "text-primary"}`}>{tx.amount}</td>
                                    <td className="px-8 py-5 text-right">
                                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${tx.status === "Completed" ? "bg-green-100 text-success" :
                                                tx.status === "Deducted" ? "bg-red-100 text-danger" :
                                                    "bg-slate-100 text-slate-400"
                                            }`}>
                                            {tx.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-6 bg-slate-50 text-center">
                    <button className="text-[10px] font-black text-secondary uppercase tracking-widest hover:underline flex items-center gap-2 mx-auto">
                        Load More History <ChevronRight className="w-3 h-3" />
                    </button>
                </div>
            </div>
        </div>
    );
}
