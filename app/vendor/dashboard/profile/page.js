"use client";

import React from "react";
import {
    Building2,
    MapPin,
    Globe,
    CreditCard,
    ShieldCheck,
    Lock,
    Camera,
    Upload,
    CheckCircle2,
    AlertTriangle,
    FileText,
    ChevronRight
} from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-black text-primary leading-none mb-2 italic">Account Settings</h1>
                <p className="text-slate-500 font-bold text-sm tracking-wide uppercase">Manage your brand identity and payouts</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left - Profile Mini */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="dashboard-card bg-white p-8 text-center space-y-6">
                        <div className="relative inline-block group">
                            <div className="w-32 h-32 rounded-[2rem] bg-gradient-to-br from-secondary to-accent p-1">
                                <div className="w-full h-full bg-white rounded-[1.8rem] flex items-center justify-center font-black text-4xl text-primary italic overflow-hidden">
                                    <span className="group-hover:opacity-0 transition-opacity">RB</span>
                                </div>
                            </div>
                            <button className="absolute bottom-0 right-0 bg-primary text-white p-3 rounded-2xl shadow-xl hover:scale-110 active:scale-95 transition-all">
                                <Camera className="w-5 h-5" />
                            </button>
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-primary italic leading-none">Ray-Ban India</h2>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-2">Luxottica Group Vendor</p>
                        </div>
                        <div className="pt-6 border-t border-slate-50 space-y-4">
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                <span className="text-slate-400">Merchant Category</span>
                                <span className="text-primary italic">Premium Eyewear</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                <span className="text-slate-400">Onboarding Date</span>
                                <span className="text-primary italic">Dec 12, 2025</span>
                            </div>
                        </div>
                        <div className="bg-success/5 p-4 rounded-2xl border border-success/10 flex items-center gap-3">
                            <ShieldCheck className="w-5 h-5 text-success" />
                            <span className="text-[10px] font-black text-success uppercase tracking-widest">Verified Multi-Vendor</span>
                        </div>
                    </div>

                    <div className="dashboard-card bg-white p-8 space-y-6">
                        <h3 className="text-sm font-black text-primary italic uppercase tracking-widest border-b border-slate-50 pb-4">Security Center</h3>
                        <div className="space-y-4">
                            <button className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all group">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-xl"><Lock className="w-4 h-4 text-slate-400" /></div>
                                    <span className="text-xs font-bold text-slate-600">Change Password</span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-all" />
                            </button>
                            <button className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all group">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-xl"><ShieldCheck className="w-4 h-4 text-slate-400" /></div>
                                    <span className="text-xs font-bold text-slate-600">2FA Settings</span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-all" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right - Tabs / Sections */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Section: Business Details */}
                    <div className="dashboard-card bg-white p-10">
                        <div className="flex items-center justify-between mb-10">
                            <div className="flex items-center gap-3">
                                <div className="bg-secondary/10 p-3 rounded-2xl text-secondary"><Building2 className="w-6 h-6" /></div>
                                <h3 className="text-xl font-black text-primary italic leading-none">Corporate Information</h3>
                            </div>
                            <button className="btn-primary py-2 px-6 rounded-xl text-[10px] font-black uppercase tracking-widest text-white">Save Changes</button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Registered Business Name</label>
                                <input className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-bold text-primary italic" defaultValue="Ray-Ban India Pvt. Ltd." />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Official Website</label>
                                <div className="relative">
                                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                                    <input className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-bold text-primary italic" defaultValue="www.rayban.india" />
                                </div>
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Warehouse / Return Address</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-5 w-4 h-4 text-slate-300" />
                                    <textarea rows="3" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-bold text-primary italic resize-none" defaultValue="Plot 42, DLF Cyber City, Sector 25, Gurgaon, HR - 122002"></textarea>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section: Banking */}
                    <div className="dashboard-card bg-white p-10">
                        <div className="flex items-center gap-3 mb-10">
                            <div className="bg-accent/10 p-3 rounded-2xl text-accent"><CreditCard className="w-6 h-6" /></div>
                            <h3 className="text-xl font-black text-primary italic leading-none">Financial Settlement Details</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Bank Name</label>
                                <input className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-secondary-10 outline-none focus:border-secondary transition-all text-sm font-bold text-primary italic" defaultValue="HDFC Bank" disabled />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">IFSC Code</label>
                                <input className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-secondary-10 outline-none focus:border-secondary transition-all text-sm font-bold text-primary italic" defaultValue="HDFC0001221" disabled />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Account Number</label>
                                <input className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-secondary-10 outline-none focus:border-secondary transition-all text-sm font-bold text-primary italic" defaultValue="******** 9921" disabled />
                            </div>
                        </div>

                        <div className="mt-8 bg-blue-50/50 p-6 rounded-2xl border border-blue-100 border-dashed flex items-start gap-4">
                            <AlertTriangle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                            <p className="text-[11px] text-slate-500 font-medium italic leading-relaxed">
                                Banking details are locked and verified. To change your settlement account, please contact our support team with valid business proof.
                            </p>
                        </div>
                    </div>

                    {/* KYC Status */}
                    <div className="dashboard-card bg-slate-900 p-8 text-white">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 bg-white/10 rounded-[1.5rem] flex items-center justify-center border border-white/10 shrink-0">
                                    <FileText className="w-8 h-8 text-secondary" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-black italic">KYC Compliance</h3>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">All Business documents up to date</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">View Docs</button>
                                <button className="px-6 py-3 bg-secondary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-secondary/20 active:scale-95 transition-all">Verified</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
