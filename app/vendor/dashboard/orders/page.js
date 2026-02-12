"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import {
    Search,
    ShoppingCart,
    Package,
    Clock,
    CheckCircle2,
    Truck
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const STATUS_COLORS = {
    pending: "bg-slate-100 text-slate-500",
    confirmed: "bg-blue-100 text-blue-600",
    processing: "bg-amber-100 text-warning",
    shipped: "bg-blue-100 text-secondary",
    delivered: "bg-green-100 text-success",
    cancelled: "bg-red-100 text-danger",
};

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [updatingStatus, setUpdatingStatus] = useState("");

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${API_URL}/api/vendor/orders`, { withCredentials: true });
            setOrders(res.data);
        } catch (error) {
            console.error("Fetch orders error:", error);
            toast.error("Failed to load orders");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleUpdateStatus = async (orderId, newStatus) => {
        setUpdatingStatus(orderId);
        try {
            await axios.put(`${API_URL}/api/vendor/orders/${orderId}/status`,
                { status: newStatus },
                { withCredentials: true }
            );
            toast.success(`Order status updated to ${newStatus}`);
            fetchOrders();
        } catch (error) {
            console.error("Update status error:", error);
            toast.error(error.response?.data?.message || "Failed to update status");
        } finally {
            setUpdatingStatus("");
        }
    };

    const filteredOrders = orders.filter(o =>
        o._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.shippingAddress?.fullName?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary leading-none mb-2 italic">Order Management</h1>
                    <p className="text-slate-500 font-bold text-sm tracking-wide uppercase">Track and fulfill customer requests</p>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="dashboard-card bg-white p-4 flex flex-col md:flex-row justify-between gap-4 border border-slate-100 shadow-sm">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium"
                        placeholder="Search by Order ID, Customer..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Orders Table */}
            <div className="dashboard-card bg-white overflow-hidden border border-slate-100 shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                            <tr>
                                <th className="px-8 py-5">Order ID</th>
                                <th className="px-4 py-5">Customer</th>
                                <th className="px-4 py-5">Items To Fulfill</th>
                                <th className="px-4 py-5">Status</th>
                                <th className="px-8 py-5 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-8 py-20 text-center">
                                        <Clock className="w-6 h-6 text-secondary animate-spin mx-auto" />
                                        <p className="mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Loading orders...</p>
                                    </td>
                                </tr>
                            ) : filteredOrders.length > 0 ? filteredOrders.map((order) => (
                                <tr key={order._id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                                                <ShoppingCart className="w-5 h-5 text-slate-400" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-black text-primary italic truncate">#{order._id.slice(-6).toUpperCase()}</p>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(order.createdAt).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-6">
                                        <div className="space-y-0.5">
                                            <p className="text-sm font-bold text-slate-800">{order.shippingAddress?.fullName || "Guest Customer"}</p>
                                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{order.shippingAddress?.city}</p>
                                        </div>
                                    </td>
                                    <td className="px-4 py-6">
                                        <div className="flex flex-col gap-1">
                                            {order.items.map((item, idx) => (
                                                <p key={idx} className="text-xs font-bold text-slate-600 italic">
                                                    {item.quantity}x {item.name}
                                                </p>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="px-4 py-6">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1.5 ${STATUS_COLORS[order.status] || "bg-slate-100 text-slate-500"}`}>
                                            {order.status === "delivered" && <CheckCircle2 className="w-3 h-3" />}
                                            {order.status === "shipped" && <Truck className="w-3 h-3" />}
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            {order.status !== "cancelled" && order.status !== "delivered" && (
                                                <select
                                                    disabled={updatingStatus === order._id}
                                                    onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                                                    value={order.status}
                                                    className="px-3 py-1.5 text-[10px] font-black uppercase tracking-widest bg-white border border-slate-200 rounded-lg outline-none focus:border-secondary transition-all cursor-pointer disabled:opacity-50"
                                                >
                                                    <option value="processing">Mark Processing</option>
                                                    <option value="shipped">Mark Shipped</option>
                                                    <option value="delivered">Mark Delivered</option>
                                                </select>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="px-8 py-20 text-center">
                                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                                            <Package className="w-6 h-6 text-slate-200" />
                                        </div>
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No orders found</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
