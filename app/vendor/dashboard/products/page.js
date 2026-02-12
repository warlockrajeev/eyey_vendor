"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import { toast } from "react-hot-toast";
import {
    Plus,
    Search,
    Package,
    Clock,
    Trash2
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${API_URL}/api/vendor/products`, { withCredentials: true });
            setProducts(res.data);
        } catch (error) {
            console.error("Fetch products error:", error);
            toast.error("Failed to load products");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this product?")) return;
        try {
            await axios.delete(`${API_URL}/api/vendor/products/${id}`, { withCredentials: true });
            toast.success("Product deleted successfully");
            fetchProducts();
        } catch (error) {
            console.error("Delete error:", error);
            toast.error("Failed to delete product");
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary leading-none mb-2 italic">Product Catalog</h1>
                    <p className="text-slate-500 font-bold text-sm tracking-wide uppercase">Manage your eyewear listings</p>
                </div>
                <Link
                    href="/vendor/dashboard/products/add"
                    className="btn-primary py-3 px-6 rounded-xl flex items-center gap-2 text-sm text-white font-black uppercase tracking-widest shadow-xl shadow-secondary/20"
                >
                    <Plus className="w-5 h-5" /> Add New Product
                </Link>
            </div>

            {/* Filters & Search */}
            <div className="dashboard-card bg-white p-4 flex flex-col md:flex-row justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium"
                        placeholder="Search by product name, category..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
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
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-8 py-20 text-center">
                                        <Clock className="w-6 h-6 text-secondary animate-spin mx-auto" />
                                        <p className="mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Loading catalog...</p>
                                    </td>
                                </tr>
                            ) : filteredProducts.length > 0 ? filteredProducts.map((product) => (
                                <tr key={product._id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center border border-slate-200 overflow-hidden shrink-0 group-hover:border-secondary/30 transition-colors">
                                                {product.images?.[0]?.url ? (
                                                    <img src={product.images[0].url} alt={product.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <Package className="w-6 h-6 text-slate-300" />
                                                )}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-black text-primary italic truncate group-hover:text-secondary transition-colors">{product.name}</p>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">ID: {product._id.slice(-6).toUpperCase()}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-6">
                                        <span className="text-xs font-bold text-slate-600">{product.category}</span>
                                    </td>
                                    <td className="px-4 py-6">
                                        <span className="text-sm font-black text-primary italic">₹{product.price.toLocaleString()}</span>
                                    </td>
                                    <td className="px-4 py-6">
                                        <div className="flex flex-col gap-1">
                                            <span className={`text-[10px] font-black uppercase tracking-widest ${product.stock === 0 ? "text-danger" : product.stock < 10 ? "text-warning" : "text-success"}`}>
                                                {product.stock} units
                                            </span>
                                            <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${product.stock === 0 ? "bg-danger" : product.stock < 10 ? "bg-warning" : "bg-success"}`}
                                                    style={{ width: `${Math.min((product.stock / 100) * 100, 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => handleDelete(product._id)}
                                                className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-danger transition-all"
                                                title="Delete Product"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="px-8 py-20 text-center">
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No products found</p>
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
