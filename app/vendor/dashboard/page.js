"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import {
    IndianRupee,
    ShoppingCart,
    Package,
    Clock,
    ArrowUpRight
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function DashboardPage() {
    const [summary, setSummary] = useState({
        totalProducts: 0,
        totalOrders: 0,
        totalRevenue: 0,
        pendingOrders: 0
    });
    const [recentOrders, setRecentOrders] = useState([]);
    const [topProducts, setTopProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch summary
                const summaryRes = await axios.get(`${API_URL}/api/vendor/dashboard/summary`, { withCredentials: true });
                setSummary(summaryRes.data);

                // Fetch orders for "Recent Activity"
                const ordersRes = await axios.get(`${API_URL}/api/vendor/orders`, { withCredentials: true });
                setRecentOrders(ordersRes.data.slice(0, 5)); // Just the latest 5

                // Fetch products for "Top Selling" (for now just using latest products as placeholder for top)
                const productsRes = await axios.get(`${API_URL}/api/vendor/products`, { withCredentials: true });
                setTopProducts(productsRes.data.slice(0, 5));
            } catch (error) {
                console.error("Dashboard fetch error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const stats = [
        { label: "Total Revenue", value: `₹${summary.totalRevenue.toLocaleString()}`, icon: IndianRupee, trend: "+0%", isUp: true, color: "bg-secondary" },
        { label: "Total Orders", value: summary.totalOrders.toString(), icon: ShoppingCart, trend: "+0%", isUp: true, color: "bg-accent" },
        { label: "Active Products", value: summary.totalProducts.toString(), icon: Package, trend: "0%", isUp: true, color: "bg-primary" },
        { label: "Pending Shipments", value: summary.pendingOrders.toString(), icon: Clock, trend: "0%", isUp: false, color: "bg-warning" },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Clock className="w-8 h-8 text-secondary animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Welcome Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary leading-none mb-2 italic">Dashboard Overview</h1>
                    <p className="text-slate-500 font-bold text-sm tracking-wide uppercase">Real-time performance metrics</p>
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
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
                                <p className="text-2xl font-black text-primary italic">{stat.value}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Tables Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Products */}
                <div className="dashboard-card bg-white overflow-hidden">
                    <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                        <h3 className="text-lg font-black text-primary italic">Your Products</h3>
                        <a href="/vendor/dashboard/products" className="text-[10px] font-black text-secondary uppercase tracking-widest hover:underline">View All</a>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                <tr>
                                    <th className="px-8 py-4">Product</th>
                                    <th className="px-4 py-4">Price</th>
                                    <th className="px-8 py-4 text-right">Stock</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {topProducts.map((product) => (
                                    <tr key={product._id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center overflow-hidden">
                                                    {product.images?.[0]?.url ? (
                                                        <img src={product.images[0].url} alt={product.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <Package className="w-5 h-5 text-slate-300" />
                                                    )}
                                                </div>
                                                <p className="text-sm font-black text-primary italic truncate max-w-[150px]">{product.name}</p>
                                            </div>
                                        </td>
                                        <td className="px-4 py-5 text-sm font-bold text-slate-600">₹{product.price.toLocaleString()}</td>
                                        <td className="px-8 py-5 text-right">
                                            <span className={`text-[10px] font-black px-2 py-1 rounded-md ${product.stock > 10 ? "bg-green-50 text-success" : product.stock > 0 ? "bg-warning/10 text-warning" : "bg-red-50 text-danger"}`}>
                                                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                                            </span>
                                        </td>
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
                        <a href="/vendor/dashboard/orders" className="text-[10px] font-black text-secondary uppercase tracking-widest hover:underline">View All</a>
                    </div>
                    <div className="px-8 py-2">
                        {recentOrders.length > 0 ? recentOrders.map((order) => (
                            <div key={order._id} className="flex items-center gap-4 py-6 border-b border-slate-50 last:border-0 group">
                                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-secondary/5 transition-colors">
                                    <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-secondary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <p className="text-sm font-black text-primary italic">{order.shippingAddress?.name || "Customer"}</p>
                                        <p className="text-[10px] font-bold text-slate-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <div className="flex justify-between items-center mt-1">
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">ID: {order.orderId} • ₹{order.orderSummary?.total.toLocaleString()}</p>
                                        <span className={`text-[9px] font-black uppercase tracking-[0.15em] px-2 py-0.5 rounded-full ${order.status === "delivered" ? "bg-green-100 text-success" :
                                            order.status === "shipped" ? "bg-blue-100 text-secondary" :
                                                "bg-warning/10 text-warning"
                                            }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )) : (
                            <div className="py-20 text-center text-slate-400 text-xs font-bold uppercase tracking-widest">No recent orders</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
