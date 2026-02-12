"use client";

import React from "react";
import {
    Package,
    ShoppingCart,
    IndianRupee,
    Clock,
    TrendingUp,
    TrendingDown,
    ArrowUpRight,
    MoreVertical,
    Calendar,
    Eye,
    Star
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from "recharts";

const salesData = [
    { name: "Week 1", sales: 42000 },
    { name: "Week 2", sales: 85000 },
    { name: "Week 3", sales: 62000 },
    { name: "Week 4", sales: 124500 },
];

const topProducts = [
    { id: 1, name: "Aviator Classic Gray", price: "₹8,500", sales: 124, stock: 42, revenue: "₹10,54,000" },
    { id: 2, name: "Wayfarer Liteforce", price: "₹12,400", sales: 86, stock: 15, revenue: "₹10,66,400" },
    { id: 3, name: "Clubmaster Oversized", price: "₹14,200", sales: 52, stock: 0, revenue: "₹7,38,400" },
];

const recentOrders = [
    { id: "#ORD-9921", customer: "Amrit Singh", date: "2 mins ago", status: "Processing", amount: "₹8,500" },
    { id: "#ORD-9918", customer: "Sarah Khan", date: "45 mins ago", status: "Shipped", amount: "₹12,400" },
    { id: "#ORD-9915", customer: "Rahul Verma", date: "2 hours ago", status: "Delivered", amount: "₹6,200" },
];

export default function DashboardPage() {
    const stats = [
        { label: "Total Revenue", value: "₹24,58,900", icon: IndianRupee, trend: "+12.5%", isUp: true, color: "bg-secondary" },
        { label: "Total Orders", value: "1,248", icon: ShoppingCart, trend: "+8.2%", isUp: true, color: "bg-accent" },
        { label: "Active Products", value: "42", icon: Package, trend: "0%", isUp: true, color: "bg-primary" },
        { label: "Pending Shipments", value: "24", icon: Clock, trend: "-2.4%", isUp: false, color: "bg-warning" },
    ];

    return (
        <div className="space-y-8">
            {/* Welcome Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary leading-none mb-2 italic">Dashboard Overview</h1>
                    <p className="text-slate-500 font-bold text-sm tracking-wide uppercase">Performance Metrics for Ray-Ban India</p>
                </div>
                <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
                    <button className="px-4 py-2 text-xs font-black uppercase tracking-widest text-primary bg-slate-50 rounded-lg">Last 30 Days</button>
                    <button className="px-4 py-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors">Last 12 Months</button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.label} className="dashboard-card p-6 bg-white relative overflow-hidden group">
                        <div className={`absolute top-0 right-0 w-24 h-24 ${stat.color}/5 rounded-full -mr-8 -mt-8 transition-transform group-hover:scale-125`}></div>
                        <div className="relative z-10 flex flex-col h-full justify-between gap-4">
                            <div className="flex items-center justify-between">
                                <div className={`${stat.color} p-2.5 rounded-xl`}>
                                    <stat.icon className="w-5 h-5 text-white" />
                                </div>
                                <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black italic ${stat.isUp ? "bg-green-100 text-success" : "bg-red-100 text-danger"}`}>
                                    {stat.isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                    {stat.trend}
                                </div>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
                                <p className="text-2xl font-black text-primary italic">{stat.value}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 dashboard-card bg-white p-8">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-black text-primary italic">Sales Analytics</h3>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Revenue generated across time</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-slate-400" />
                            <span className="text-xs font-bold text-slate-500">Jan 2026</span>
                        </div>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={salesData}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} fontWeight={700} axisLine={false} tickLine={false} tick={{ dy: 10 }} />
                                <YAxis stroke="#94a3b8" fontSize={10} fontWeight={700} axisLine={false} tickLine={false} tickFormatter={(value) => `₹${value / 1000}k`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "#0f172a", border: "none", borderRadius: "12px", boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                    itemStyle={{ color: "#fff", fontWeight: 800, fontSize: "12px" }}
                                    labelStyle={{ color: "#64748b", fontWeight: 700, fontSize: "10px", marginBottom: "4px" }}
                                    cursor={{ stroke: "#2563eb", strokeWidth: 2 }}
                                />
                                <Area type="monotone" dataKey="sales" stroke="#2563EB" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="dashboard-card bg-primary p-8 text-white flex flex-col">
                    <div className="mb-6 flex justify-between items-start">
                        <div>
                            <h3 className="text-lg font-black italic">Platform Trust Score</h3>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Calculated based on performance</p>
                        </div>
                        <div className="bg-white/10 p-2 rounded-lg"><Star className="w-5 h-5 text-warning fill-warning" /></div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center items-center text-center space-y-4">
                        <div className="relative w-40 h-40">
                            <svg className="w-full h-full -rotate-90">
                                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/5" />
                                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="440" strokeDashoffset="44" className="text-secondary transition-all duration-1000 ease-out" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-5xl font-black italic">9.2</span>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Excellent</span>
                            </div>
                        </div>
                        <p className="text-sm font-medium text-slate-300 leading-relaxed px-4">
                            You are in the <span className="text-secondary font-black">Top 5%</span> of eyewear vendors this month. Keep up the fast shipping!
                        </p>
                    </div>

                    <button className="mt-8 bg-white/10 hover:bg-white text-white hover:text-primary transition-all py-3 rounded-xl text-xs font-black uppercase tracking-widest border border-white/10">View Detailed Report</button>
                </div>
            </div>

            {/* Tables Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Top Products */}
                <div className="dashboard-card bg-white overflow-hidden">
                    <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                        <h3 className="text-lg font-black text-primary italic">Top Selling Frames</h3>
                        <button className="text-[10px] font-black text-secondary uppercase tracking-widest hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                <tr>
                                    <th className="px-8 py-4">Product</th>
                                    <th className="px-4 py-4">Stock</th>
                                    <th className="px-4 py-4">Sales</th>
                                    <th className="px-8 py-4 text-right">Revenue</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {topProducts.map((product) => (
                                    <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center overflow-hidden">
                                                    <Package className="w-5 h-5 text-slate-300" />
                                                </div>
                                                <p className="text-sm font-black text-primary italic truncate max-w-[150px]">{product.name}</p>
                                            </div>
                                        </td>
                                        <td className="px-4 py-5">
                                            <span className={`text-[10px] font-black px-2 py-1 rounded-md ${product.stock > 10 ? "bg-green-50 text-success" : product.stock > 0 ? "bg-warning/10 text-warning" : "bg-red-50 text-danger"}`}>
                                                {product.stock > 0 ? `${product.stock} left` : "Out of stock"}
                                            </span>
                                        </td>
                                        <td className="px-4 py-5 text-sm font-bold text-slate-600">{product.sales}</td>
                                        <td className="px-8 py-5 text-right font-black text-primary italic">{product.revenue}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Orders */}
                <div className="dashboard-card bg-white overflow-hidden">
                    <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                        <h3 className="text-lg font-black text-primary italic">Recent Activity</h3>
                        <button className="text-[10px] font-black text-secondary uppercase tracking-widest hover:underline">View All</button>
                    </div>
                    <div className="px-8 py-2">
                        {recentOrders.map((order, idx) => (
                            <div key={order.id} className="flex items-center gap-4 py-6 border-b border-slate-50 last:border-0 group">
                                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-secondary/5 transition-colors">
                                    <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-secondary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <p className="text-sm font-black text-primary italic">{order.customer}</p>
                                        <p className="text-[10px] font-bold text-slate-400">{order.date}</p>
                                    </div>
                                    <div className="flex justify-between items-center mt-1">
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{order.id} • {order.amount}</p>
                                        <span className={`text-[9px] font-black uppercase tracking-[0.15em] px-2 py-0.5 rounded-full ${order.status === "Delivered" ? "bg-green-100 text-success" :
                                                order.status === "Shipped" ? "bg-blue-100 text-secondary" :
                                                    "bg-warning/10 text-warning"
                                            }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="bg-slate-50 p-6">
                        <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                            <div className="flex items-center gap-3">
                                <div className="bg-secondary/10 p-2 rounded-lg"><Clock className="w-4 h-4 text-secondary" /></div>
                                <p className="text-xs font-bold text-primary italic">24 New reviews pending reply</p>
                            </div>
                            <button className="btn-primary py-1.5 px-3 text-[10px] text-white">Reply Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
