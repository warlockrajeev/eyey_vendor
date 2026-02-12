"use client";

import React, { useState } from "react";
import {
    Search,
    Filter,
    MoreVertical,
    Eye,
    Package,
    Truck,
    CheckCircle2,
    Clock,
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    Download,
    Calendar,
    ExternalLink,
    X,
    ShoppingCart
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const orders = [
    { id: "#ORD-9921", customer: "Amrit Singh", date: "Jan 12, 2026", status: "Processing", amount: "₹8,500", items: 1, tracking: null },
    { id: "#ORD-9918", customer: "Sarah Khan", date: "Jan 11, 2026", status: "Shipped", amount: "₹12,400", items: 2, tracking: "EY-TRK-7721" },
    { id: "#ORD-9915", customer: "Rahul Verma", date: "Jan 10, 2026", status: "Delivered", amount: "₹6,200", items: 1, tracking: "EY-TRK-7715" },
    { id: "#ORD-9912", customer: "Priya Das", date: "Jan 10, 2026", status: "Pending", amount: "₹4,500", items: 1, tracking: null },
    { id: "#ORD-9908", customer: "Kevin Peter", date: "Jan 09, 2026", status: "Cancelled", amount: "₹18,900", items: 3, tracking: null },
];

export default function OrdersPage() {
    const [showTrackingModal, setShowTrackingModal] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);

    const openTrackingModal = (order) => {
        setSelectedOrder(order);
        setShowTrackingModal(true);
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary leading-none mb-2 italic">Order Management</h1>
                    <p className="text-slate-500 font-bold text-sm tracking-wide uppercase">Track and fulfill customer requests</p>
                </div>
                <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
                    <button className="px-4 py-2 text-xs font-black uppercase tracking-widest text-primary bg-slate-50 rounded-lg">Real-time Orders</button>
                    <button className="px-4 py-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors">Order History</button>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="dashboard-card bg-white p-4 flex flex-col md:flex-row justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium"
                        placeholder="Search by Order ID, Customer..."
                    />
                </div>
                <div className="flex gap-2">
                    <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-200">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        <span className="text-xs font-bold text-slate-600">Jan 01 - Jan 12</span>
                    </div>
                    <button className="px-4 py-2 border border-slate-200 rounded-xl bg-white text-slate-600 text-xs font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
                        <Filter className="w-4 h-4" /> Status
                    </button>
                </div>
            </div>

            {/* Orders Table */}
            <div className="dashboard-card bg-white overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                            <tr>
                                <th className="px-8 py-5">Order ID</th>
                                <th className="px-4 py-5">Customer</th>
                                <th className="px-4 py-5">Date</th>
                                <th className="px-4 py-5">Amount</th>
                                <th className="px-4 py-5">Status</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {orders.map((order) => (
                                <tr key={order.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                                                <ShoppingCart className="w-5 h-5 text-slate-400" />
                                            </div>
                                            <p className="text-sm font-black text-primary italic">{order.id}</p>
                                        </div>
                                    </td>
                                    <td className="px-4 py-6">
                                        <div className="space-y-0.5">
                                            <p className="text-sm font-bold text-slate-800">{order.customer}</p>
                                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{order.items} Item(s)</p>
                                        </div>
                                    </td>
                                    <td className="px-4 py-6 text-xs font-bold text-slate-500">{order.date}</td>
                                    <td className="px-4 py-6 text-sm font-black text-primary italic">{order.amount}</td>
                                    <td className="px-4 py-6">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1.5 ${order.status === "Processing" ? "bg-amber-100 text-warning" :
                                            order.status === "Shipped" ? "bg-blue-100 text-secondary" :
                                                order.status === "Delivered" ? "bg-green-100 text-success" :
                                                    order.status === "Cancelled" ? "bg-red-100 text-danger" :
                                                        "bg-slate-100 text-slate-500"
                                            }`}>
                                            {order.status === "Delivered" && <CheckCircle2 className="w-3 h-3" />}
                                            {order.status === "Processing" && <Clock className="w-3 h-3" />}
                                            {order.status === "Shipped" && <Truck className="w-3 h-3" />}
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => openTrackingModal(order)}
                                                title="Update Tracking"
                                                className="p-2 bg-slate-50 hover:bg-secondary/10 rounded-lg text-slate-400 hover:text-secondary transition-all"
                                            >
                                                <Truck className="w-4 h-4" />
                                            </button>
                                            <button
                                                title="Download Invoice"
                                                className="p-2 bg-slate-50 hover:bg-primary/10 rounded-lg text-slate-400 hover:text-primary transition-all"
                                            >
                                                <Download className="w-4 h-4" />
                                            </button>
                                            <button title="Order Details" className="p-2 bg-slate-50 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-primary transition-all"><Eye className="w-4 h-4" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Tracking Modal */}
            <AnimatePresence>
                {showTrackingModal && selectedOrder && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowTrackingModal(false)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        ></motion.div>
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 space-y-8"
                        >
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <div className="bg-secondary/10 p-3 rounded-2xl text-secondary"><Truck className="w-6 h-6" /></div>
                                    <div>
                                        <h3 className="text-xl font-black text-primary italic leading-none">Shipment Details</h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">For Order {selectedOrder.id}</p>
                                    </div>
                                </div>
                                <button onClick={() => setShowTrackingModal(false)} className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors"><X className="w-5 h-5" /></button>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Couriers Partner</label>
                                    <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium">
                                        <option>Delhivery</option>
                                        <option>BlueDart</option>
                                        <option>Ecom Express</option>
                                        <option>XpressBees</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Tracking ID</label>
                                    <input
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium"
                                        placeholder="Enter AWB or Tracking Number"
                                        defaultValue={selectedOrder.tracking || ""}
                                    />
                                </div>
                                <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                                    <p className="text-[10px] text-secondary font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                                        <AlertCircle className="w-3.5 h-3.5" /> Quick Note
                                    </p>
                                    <p className="text-xs text-slate-500 leading-relaxed font-medium italic">
                                        Updating the tracking ID will automatically send a notification to <span className="text-primary font-bold">{selectedOrder.customer}</span> with the tracking link.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button onClick={() => setShowTrackingModal(false)} className="flex-1 px-6 py-4 bg-slate-50 hover:bg-slate-100 text-slate-400 font-black text-xs uppercase tracking-widest rounded-2xl transition-all">Cancel</button>
                                <button className="flex-1 btn-primary py-4 rounded-2xl text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-secondary/20">Update Status</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
