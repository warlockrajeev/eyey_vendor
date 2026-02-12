"use client";

import React, { useState } from "react";
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    Edit2,
    Trash2,
    Eye,
    Package,
    CheckCircle2,
    Clock,
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    Upload,
    X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const products = [
    { id: 101, name: "Aviator Classic Gray", category: "Sunglasses", price: "₹8,500", stock: 42, status: "Active", image: null },
    { id: 102, name: "Wayfarer Liteforce", category: "Sunglasses", price: "₹12,400", stock: 15, status: "Active", image: null },
    { id: 103, name: "Clubmaster Oversized", category: "Sunglasses", price: "₹14,200", stock: 0, status: "Out of Stock", image: null },
    { id: 104, name: "Tech Blue Block", category: "Computer Glasses", price: "₹4,500", stock: 86, status: "Pending", image: null },
    { id: 105, name: "Luxury Gold Rim", category: "Eyeglasses", price: "₹18,900", stock: 12, status: "Rejected", image: null },
];

export default function ProductsPage() {
    const [showAddModal, setShowAddModal] = useState(false);

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary leading-none mb-2 italic">Product Catalog</h1>
                    <p className="text-slate-500 font-bold text-sm tracking-wide uppercase">Manage your eyewear listings</p>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="btn-primary py-3 px-6 rounded-xl flex items-center gap-2 text-sm text-white font-black uppercase tracking-widest shadow-xl shadow-secondary/20"
                >
                    <Plus className="w-5 h-5" /> Add New Product
                </button>
            </div>

            {/* Filters & Search */}
            <div className="dashboard-card bg-white p-4 flex flex-col md:flex-row justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium"
                        placeholder="Search by product name, SKU..."
                    />
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 border border-slate-200 rounded-xl bg-white text-slate-600 text-xs font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
                        <Filter className="w-4 h-4" /> Category
                    </button>
                    <button className="px-4 py-2 border border-slate-200 rounded-xl bg-white text-slate-600 text-xs font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
                        Status
                    </button>
                </div>
            </div>

            {/* Product Table */}
            <div className="dashboard-card bg-white overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                            <tr>
                                <th className="px-8 py-5">Product Details</th>
                                <th className="px-4 py-5">Category</th>
                                <th className="px-4 py-5">Price</th>
                                <th className="px-4 py-5">Stock</th>
                                <th className="px-4 py-5">Status</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {products.map((product) => (
                                <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center border border-slate-200 overflow-hidden shrink-0 group-hover:border-secondary/30 transition-colors">
                                                <Package className="w-6 h-6 text-slate-300" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-black text-primary italic truncate group-hover:text-secondary transition-colors">{product.name}</p>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">ID: #EY-{product.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-6">
                                        <span className="text-xs font-bold text-slate-600">{product.category}</span>
                                    </td>
                                    <td className="px-4 py-6">
                                        <span className="text-sm font-black text-primary italic">{product.price}</span>
                                    </td>
                                    <td className="px-4 py-6">
                                        <div className="flex flex-col gap-1">
                                            <span className={`text-[10px] font-black uppercase tracking-widest ${product.stock === 0 ? "text-danger" : product.stock < 20 ? "text-warning" : "text-success"}`}>
                                                {product.stock} units
                                            </span>
                                            <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${product.stock === 0 ? "bg-danger" : product.stock < 20 ? "bg-warning" : "bg-success"}`}
                                                    style={{ width: `${Math.min((product.stock / 100) * 100, 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-6">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1.5 ${product.status === "Active" ? "bg-green-100 text-success" :
                                                product.status === "Pending" ? "bg-blue-100 text-secondary" :
                                                    product.status === "Out of Stock" ? "bg-amber-100 text-warning" :
                                                        "bg-red-100 text-danger"
                                            }`}>
                                            {product.status === "Active" && <CheckCircle2 className="w-3 h-3" />}
                                            {product.status === "Pending" && <Clock className="w-3 h-3" />}
                                            {product.status === "Rejected" && <AlertCircle className="w-3 h-3" />}
                                            {product.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-secondary transition-all"><Edit2 className="w-4 h-4" /></button>
                                            <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-danger transition-all"><Trash2 className="w-4 h-4" /></button>
                                            <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-primary transition-all"><MoreVertical className="w-4 h-4" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* Pagination */}
                <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Showing 5 of 42 products</p>
                    <div className="flex gap-2">
                        <button className="p-2 border border-slate-200 rounded-lg bg-white text-slate-400 hover:text-primary transition-all active:scale-95"><ChevronLeft className="w-4 h-4" /></button>
                        <button className="p-2 border border-slate-200 rounded-lg bg-white text-slate-400 hover:text-primary transition-all active:scale-95"><ChevronRight className="w-4 h-4" /></button>
                    </div>
                </div>
            </div>

            {/* Add Product Modal UI */}
            <AnimatePresence>
                {showAddModal && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowAddModal(false)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        ></motion.div>
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
                        >
                            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white relative z-10">
                                <div className="flex items-center gap-3">
                                    <div className="bg-secondary/10 p-2 rounded-xl text-secondary"><Plus className="w-5 h-5" /></div>
                                    <div>
                                        <h3 className="font-black text-primary italic leading-none">Add New Listing</h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Fill in frames & lenses details</p>
                                    </div>
                                </div>
                                <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 transition-all"><X className="w-5 h-5" /></button>
                            </div>

                            <div className="p-8 max-h-[70vh] overflow-y-auto">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Left - Basic Info */}
                                    <div className="space-y-6">
                                        <div className="space-y-2 text-left">
                                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Product Name</label>
                                            <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium" placeholder="e.g. Aviator Classic" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2 text-left">
                                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Category</label>
                                                <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium">
                                                    <option>Sunglasses</option>
                                                    <option>Computer Glasses</option>
                                                    <option>Contact Lenses</option>
                                                </select>
                                            </div>
                                            <div className="space-y-2 text-left">
                                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Price (₹)</label>
                                                <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium" placeholder="0.00" />
                                            </div>
                                        </div>
                                        <div className="space-y-2 text-left">
                                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Description</label>
                                            <textarea rows="4" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium resize-none" placeholder="Write premium product details..."></textarea>
                                        </div>
                                    </div>

                                    {/* Right - Media & Options */}
                                    <div className="space-y-6">
                                        <div className="space-y-2 text-left">
                                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Product Images</label>
                                            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-secondary/40 transition-colors cursor-pointer bg-slate-50 group">
                                                <Upload className="w-10 h-10 text-slate-300 mx-auto mb-3 group-hover:text-secondary transition-all group-hover:-translate-y-1" />
                                                <p className="text-xs font-bold text-primary">Drop product assets here</p>
                                                <p className="text-[9px] text-slate-400 mt-1 uppercase font-bold tracking-tighter">Support PNG, JPG, WEBP (Max 5MB)</p>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2 text-left">
                                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Brand Name</label>
                                                <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium" placeholder="Ray-Ban" />
                                            </div>
                                            <div className="space-y-2 text-left">
                                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Total Stock</label>
                                                <input type="number" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium" placeholder="42" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                                <button onClick={() => setShowAddModal(false)} className="px-6 py-3 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors">Cancel</button>
                                <button className="btn-primary py-3 px-8 rounded-xl text-xs font-black uppercase tracking-widest text-white shadow-lg shadow-secondary/20">Create Product</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
