"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../../../components/Sidebar";
import Navbar from "../../../components/Navbar";
import { motion } from "framer-motion";
import { Loader2, ShieldAlert } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function DashboardLayout({ children }) {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [vendor, setVendor] = useState(null);
    const [suspended, setSuspended] = useState(false);

    useEffect(() => {
        const verifyVendor = async () => {
            try {
                const res = await fetch(`${API_URL}/api/vendor/me`, {
                    method: "GET",
                    credentials: "include",
                });

                if (!res.ok) {
                    router.push("/vendor/login");
                    return;
                }

                const data = await res.json();

                if (data.status === "SUSPENDED") {
                    setSuspended(true);
                    setLoading(false);
                    return;
                }

                if (data.status !== "APPROVED") {
                    router.push("/vendor/login?error=not_approved");
                    return;
                }

                setVendor(data);
            } catch (error) {
                console.error("Auth check error:", error);
                router.push("/vendor/login");
            } finally {
                setLoading(false);
            }
        };

        verifyVendor();
    }, [router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="text-center space-y-4">
                    <Loader2 className="w-8 h-8 text-secondary animate-spin mx-auto" />
                    <p className="text-sm text-slate-400 font-medium">Verifying authentication...</p>
                </div>
            </div>
        );
    }

    if (suspended) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-10 text-center space-y-6">
                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                        <ShieldAlert className="w-10 h-10 text-red-500" />
                    </div>
                    <h2 className="text-2xl font-black text-primary">Account Suspended</h2>
                    <p className="text-slate-500 text-sm font-medium leading-relaxed">
                        Your vendor account has been suspended by the administrator. You no longer have access to the vendor dashboard.
                    </p>
                    <p className="text-[10px] text-slate-400 font-medium">
                        Contact support at <a href="mailto:partners@eyey.com" className="text-secondary hover:underline">partners@eyey.com</a> for more information.
                    </p>
                    <button
                        onClick={() => {
                            fetch(`${API_URL}/api/vendor/logout`, { method: "POST", credentials: "include" })
                                .finally(() => router.push("/vendor/login"));
                        }}
                        className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition-all text-sm"
                    >
                        Return to Login
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Navigation */}
            <Sidebar vendor={vendor} />

            {/* Main Content Area */}
            <div className="pl-72 flex flex-col min-h-screen">
                <Navbar vendor={vendor} />

                <main className="flex-1 p-8 overflow-y-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        {children}
                    </motion.div>
                </main>

                {/* Footer */}
                <footer className="px-8 py-6 border-t border-slate-200 flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                    <span>EYEY Marketplace • Vendor OS v1.0</span>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-primary transition-colors">Documentation</a>
                        <a href="#" className="hover:text-primary transition-colors">API Keys</a>
                        <a href="#" className="hover:text-primary transition-colors">Privacy</a>
                    </div>
                </footer>
            </div>
        </div>
    );
}
