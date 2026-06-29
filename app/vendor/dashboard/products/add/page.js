"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
    Plus,
    Upload,
    X,
    ArrowLeft,
    Package,
    IndianRupee,
    Info,
    Truck,
    Maximize2,
    CheckCircle2
} from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function AddProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [images, setImages] = useState([]);
    const [previews, setPreviews] = useState([]);
    const [tryOnImage, setTryOnImage] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "Sunglasses",
        stock: "",
        brand: "",
        frameDimensions: "",
        productInformation: "",
        deliveryTimeline: "3-5 Business Days",
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (images.length + files.length > 4) {
            toast.error("Maximum 4 images allowed");
            return;
        }

        setImages(prev => [...prev, ...files]);

        const newPreviews = files.map(file => URL.createObjectURL(file));
        setPreviews(prev => [...prev, ...newPreviews]);
    };

    const removeImage = (index) => {
        setImages(prev => prev.filter((_, i) => i !== index));
        setPreviews(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            Object.keys(formData).forEach(key => {
                data.append(key, formData[key]);
            });

            images.forEach(image => {
                data.append("images", image);
            });

            if (tryOnImage) {
                data.append("tryOnImage", tryOnImage);
            }

            await axios.post(`${API_URL}/api/vendor/products`, data, {
                withCredentials: true,
                headers: { "Content-Type": "multipart/form-data" }
            });

            toast.success("Product created successfully!");
            router.push("/vendor/dashboard/products");
        } catch (error) {
            console.error("Create product error:", error);
            toast.error(error.response?.data?.message || "Failed to create product");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-20">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => router.back()}
                        className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-primary hover:border-primary transition-all shadow-sm"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-black text-primary leading-none mb-2 italic uppercase">New Listing</h1>
                        <p className="text-slate-500 font-bold text-sm tracking-wide uppercase">Add a premium product to the catalog</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => router.back()}
                        className="px-6 py-3 text-sm font-black text-slate-400 uppercase tracking-[0.15em] hover:text-primary transition-colors"
                    >
                        Discard
                    </button>
                    <button
                        form="product-form"
                        disabled={loading}
                        className="bg-primary text-white px-8 py-3 rounded-2xl text-sm font-black uppercase tracking-[0.15em] shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 flex items-center gap-2"
                    >
                        {loading ? "Creating..." : "Publish Product"}
                        {!loading && <CheckCircle2 className="w-4 h-4" />}
                    </button>
                </div>
            </div>

            <form id="product-form" onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Main Info */}
                <div className="lg:col-span-2 space-y-8">
                    <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-6">
                        <div className="flex items-center gap-2 mb-2">
                            <Info className="w-5 h-5 text-secondary" />
                            <h3 className="font-black text-primary italic uppercase text-lg">Identity & Details</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Product Title</label>
                                <input
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-secondary/5 outline-none focus:border-secondary transition-all text-sm font-bold text-primary italic"
                                    placeholder="e.g. Classic Wayfarer Slate Black"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Category</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-secondary/5 outline-none focus:border-secondary transition-all text-sm font-bold text-primary italic appearance-none"
                                    >
                                        <option>Sunglasses</option>
                                        <option>Computer Glasses</option>
                                        <option>Contact Lenses</option>
                                        <option>Eyeglasses</option>
                                        <option>Reading Glasses</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Brand</label>
                                    <input
                                        name="brand"
                                        required
                                        value={formData.brand}
                                        onChange={handleInputChange}
                                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-secondary/5 outline-none focus:border-secondary transition-all text-sm font-bold text-primary italic"
                                        placeholder="e.g. Ray-Ban"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Premium Description</label>
                                <textarea
                                    name="description"
                                    required
                                    rows="6"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-secondary/5 outline-none focus:border-secondary transition-all text-sm font-bold text-primary italic resize-none"
                                    placeholder="Describe the aesthetic, quality and feel of this eyewear..."
                                ></textarea>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-6">
                        <div className="flex items-center gap-2 mb-2">
                            <Maximize2 className="w-5 h-5 text-secondary" />
                            <h3 className="font-black text-primary italic uppercase text-lg">Technical Specifications</h3>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Dimensions (Lens-Bridge-Temple)</label>
                                <input
                                    name="frameDimensions"
                                    value={formData.frameDimensions}
                                    onChange={handleInputChange}
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-secondary/5 outline-none focus:border-secondary transition-all text-sm font-bold text-primary"
                                    placeholder="e.g. 54-18-145 mm"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Material & Tech</label>
                                <input
                                    name="productInformation"
                                    value={formData.productInformation}
                                    onChange={handleInputChange}
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-secondary/5 outline-none focus:border-secondary transition-all text-sm font-bold text-primary"
                                    placeholder="e.g. Acetate Frame, Polarized Lenses"
                                />
                            </div>
                        </div>
                    </section>
                </div>

                {/* Right Column - Media & Inventory */}
                <div className="space-y-8">
                    <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-6">
                        <div className="flex items-center gap-2 mb-2">
                            <Upload className="w-5 h-5 text-secondary" />
                            <h3 className="font-black text-primary italic uppercase text-lg">Media Assets</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                {previews.map((src, idx) => (
                                    <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border border-slate-100 group">
                                        <img src={src} className="w-full h-full object-cover" />
                                        <button
                                            type="button"
                                            onClick={() => removeImage(idx)}
                                            className="absolute top-2 right-2 p-1.5 bg-danger text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <X className="w-3 h-3" />
                                        </button>
                                    </div>
                                ))}
                                {previews.length < 4 && (
                                    <label className="aspect-square bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-secondary transition-all group">
                                        <Plus className="w-6 h-6 text-slate-300 group-hover:text-secondary group-hover:scale-110 transition-all" />
                                        <span className="text-[9px] font-black text-slate-400 uppercase mt-2">Add Plate</span>
                                        <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageChange} />
                                    </label>
                                )}
                            </div>
                            <p className="text-[9px] font-medium text-slate-400 text-center uppercase tracking-widest">Minimal 2 High-Res images 1:1 ratio</p>

                            {/* Virtual Try-On Asset */}
                            <div className="border-t border-slate-100 pt-6 mt-6 space-y-4">
                                <div className="flex items-center gap-1.5">
                                    <Maximize2 className="w-4 h-4 text-secondary" />
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Virtual Try-On Frame Image (Transparent PNG)</label>
                                </div>
                                
                                <div className="flex flex-col items-center justify-center">
                                    {tryOnImage ? (
                                        <div className="relative w-full aspect-video bg-slate-900 rounded-2xl border border-slate-800 p-4 flex flex-col items-center justify-center gap-2 group">
                                            <img src={URL.createObjectURL(tryOnImage)} className="h-24 object-contain" />
                                            <button
                                                type="button"
                                                onClick={() => setTryOnImage(null)}
                                                className="px-3 py-1 bg-red-650 hover:bg-red-700 text-white text-xs font-black rounded-lg uppercase tracking-wider transition-colors shadow-md"
                                            >
                                                Remove Frame
                                            </button>
                                        </div>
                                    ) : (
                                        <label className="w-full aspect-video bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-secondary transition-all group">
                                            <Plus className="w-6 h-6 text-slate-300 group-hover:text-secondary group-hover:scale-110 transition-all" />
                                            <span className="text-[9px] font-black text-slate-400 uppercase mt-2">Upload Try-On PNG</span>
                                            <input 
                                                type="file" 
                                                accept="image/png" 
                                                className="hidden" 
                                                onChange={(e) => {
                                                    const file = e.target.files[0];
                                                    if (file) setTryOnImage(file);
                                                }} 
                                            />
                                        </label>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-6">
                        <div className="flex items-center gap-2 mb-2">
                            <Package className="w-5 h-5 text-secondary" />
                            <h3 className="font-black text-primary italic uppercase text-lg">Inventory & Logistics</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Base Price (₹)</label>
                                <div className="relative">
                                    <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        name="price"
                                        required
                                        type="number"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-secondary/5 outline-none focus:border-secondary transition-all text-sm font-black text-primary italic"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Current Stock Count</label>
                                <input
                                    name="stock"
                                    required
                                    type="number"
                                    value={formData.stock}
                                    onChange={handleInputChange}
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-secondary/5 outline-none focus:border-secondary transition-all text-sm font-bold text-primary"
                                    placeholder="e.g. 50"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Logistics Timeline</label>
                                <div className="relative">
                                    <Truck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        name="deliveryTimeline"
                                        value={formData.deliveryTimeline}
                                        onChange={handleInputChange}
                                        className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-secondary/5 outline-none focus:border-secondary transition-all text-sm font-bold text-primary"
                                        placeholder="3-5 Business Days"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </form>
        </div>
    );
}
