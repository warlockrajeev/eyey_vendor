"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ChevronRight,
    ShieldCheck,
    AlertCircle,
    Clock,
    Loader2,
    XCircle
} from "lucide-react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function VendorLogin() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [statusInfo, setStatusInfo] = useState(null); // { status, message, reason }

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");
        setStatusInfo(null);

        try {
            const res = await fetch(`${API_URL}/api/vendor/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                // Login successful — redirect to dashboard
                router.push("/vendor/dashboard");
            } else if (res.status === 403) {
                // Status-based denial (PENDING, REJECTED, SUSPENDED)
                setStatusInfo({
                    status: data.status,
                    message: data.message,
                    reason: data.reason,
                });
            } else {
                setError(data.message || "Login failed. Please try again.");
            }
        } catch (err) {
            console.error("Login error:", err);
            setError("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const resetToLogin = () => {
        setStatusInfo(null);
        setError("");
        setEmail("");
        setPassword("");
    };

    return (
        <div className="min-h-screen relative bg-slate-900 flex items-center justify-center p-4 overflow-hidden selection:bg-secondary/30">
            {/* Dynamic Background */}
            <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-[10%] left-[10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[10%] right-[10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[120px] animate-pulse delay-700"></div>
            </div>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="max-w-md w-full relative z-10"
            >
                <AnimatePresence mode="wait">
                    {!statusInfo ? (
                        <motion.div
                            key="login"
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="glass-card bg-slate-800/40 border-slate-700/50 p-10 space-y-8 shadow-2xl"
                        >
                            {/* Brand */}
                            <div className="text-center space-y-2">
                                <div className="flex items-center justify-center gap-2 mb-4">
                                    <div className="bg-white w-10 h-10 rounded-xl flex items-center justify-center shadow-lg">
                                        <span className="text-primary font-black text-xl tracking-tighter italic">EY</span>
                                    </div>
                                    <span className="font-black text-3xl tracking-tighter text-white">EY <span className="text-secondary font-medium text-lg ml-1 italic">VENDORS</span></span>
                                </div>
                                <h2 className="text-xl font-bold text-slate-200">Welcome Back Partner!</h2>
                                <p className="text-slate-400 text-sm font-medium">Manage your eyewear brand with ease.</p>
                            </div>

                            {/* Error */}
                            {error && (
                                <div className="bg-red-900/30 border border-red-700/50 rounded-xl p-3 flex items-center gap-3">
                                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                                    <p className="text-red-300 text-sm font-medium">{error}</p>
                                </div>
                            )}

                            {/* Form */}
                            <form onSubmit={handleLogin} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Email Address</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-secondary transition-colors" />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            className="w-full pl-12 pr-4 py-3.5 bg-slate-900/50 border border-slate-700/50 rounded-2xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium text-white placeholder:text-slate-600"
                                            placeholder="vendor@eyey.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between items-center ml-1">
                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Password</label>
                                        <Link href="#" className="text-[10px] font-bold text-secondary uppercase tracking-wider hover:underline">Forgot?</Link>
                                    </div>
                                    <div className="relative group">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-secondary transition-colors" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            className="w-full pl-12 pr-12 py-3.5 bg-slate-900/50 border border-slate-700/50 rounded-2xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium text-white placeholder:text-slate-600"
                                            placeholder="Your secure password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full btn-primary py-4 rounded-2xl text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-secondary/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-60 disabled:hover:scale-100 flex items-center justify-center gap-2"
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" /> Signing In...
                                        </>
                                    ) : (
                                        "Sign In to Dashboard"
                                    )}
                                </button>
                            </form>

                            {/* Register Link */}
                            <div className="pt-4 text-center space-y-4">
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800"></div></div>
                                    <div className="relative flex justify-center text-[10px] uppercase font-bold"><span className="bg-slate-900 px-3 text-slate-600 tracking-widest leading-none">New to the platform?</span></div>
                                </div>
                                <Link href="/vendor/register" className="text-sm font-bold text-slate-300 hover:text-secondary transition-colors inline-block italic">
                                    Apply for a Vendor Account <ChevronRight className="w-4 h-4 inline" />
                                </Link>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="status"
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="glass-card bg-slate-800/40 border-slate-700/50 p-10 text-center space-y-8"
                        >
                            {/* Status-specific icons */}
                            {statusInfo.status === "PENDING" && (
                                <div className="w-20 h-20 bg-warning/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-warning/20">
                                    <Clock className="w-10 h-10 text-warning" />
                                </div>
                            )}
                            {statusInfo.status === "REJECTED" && (
                                <div className="w-20 h-20 bg-red-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-red-500/20">
                                    <XCircle className="w-10 h-10 text-red-400" />
                                </div>
                            )}
                            {statusInfo.status === "SUSPENDED" && (
                                <div className="w-20 h-20 bg-red-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-red-500/20">
                                    <ShieldCheck className="w-10 h-10 text-red-400" />
                                </div>
                            )}

                            <div className="space-y-4">
                                <h2 className="text-3xl font-black text-white italic">
                                    {statusInfo.status === "PENDING" && "Approval Pending"}
                                    {statusInfo.status === "REJECTED" && "Application Rejected"}
                                    {statusInfo.status === "SUSPENDED" && "Account Suspended"}
                                </h2>
                                <p className="text-slate-400 text-sm font-medium leading-relaxed">
                                    {statusInfo.message}
                                </p>
                                {statusInfo.reason && (
                                    <div className="bg-red-900/20 border border-red-700/30 rounded-xl p-4 text-left">
                                        <p className="text-red-300 text-sm font-medium">
                                            <strong>Reason:</strong> {statusInfo.reason}
                                        </p>
                                    </div>
                                )}
                                {statusInfo.status === "PENDING" && (
                                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 text-left space-y-3">
                                        <div className="flex items-start gap-3">
                                            <ShieldCheck className="w-4 h-4 text-success shrink-0 mt-0.5" />
                                            <p className="text-[11px] text-slate-300 font-medium">Registration received</p>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <AlertCircle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                                            <p className="text-[11px] text-slate-300 font-medium italic">Admin review in progress</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={resetToLogin}
                                className="w-full bg-slate-700/50 hover:bg-slate-700 text-slate-300 font-bold py-3.5 rounded-2xl transition-all text-sm uppercase tracking-widest"
                            >
                                Back to Login
                            </button>
                            <p className="text-[10px] text-slate-500 font-medium">
                                Need help? Contact <a href="mailto:partners@eyey.com" className="text-secondary hover:underline underline-offset-4">partners@eyey.com</a>
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Footer Links */}
                <div className="mt-8 flex justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-slate-600">
                    <Link href="/" className="hover:text-slate-400 transition-colors">Main Site</Link>
                    <span className="text-slate-800">•</span>
                    <Link href="#" className="hover:text-slate-400 transition-colors">Contact Support</Link>
                    <span className="text-slate-800">•</span>
                    <Link href="#" className="hover:text-slate-400 transition-colors">Help Center</Link>
                </div>
            </motion.div>
        </div>
    );
}
