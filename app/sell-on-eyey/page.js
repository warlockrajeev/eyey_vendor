"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
    ArrowRight,
    CheckCircle2,
    TrendingUp,
    ShieldCheck,
    IndianRupee,
    Zap,
    Truck,
    BarChart3,
    Users,
    Star,
    Globe,
    Plus,
    ArrowUpRight,
    Package,
    Layers,
    ChevronRight,
    Play
} from "lucide-react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

// --- Components ---

const Navbar = () => (
    <nav className="fixed top-0 w-full z-50 bg-primary/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform duration-500">
                    <Zap className="text-white fill-white w-6 h-6" />
                </div>
                <span className="text-2xl font-black text-white italic tracking-tighter">EYEY <span className="text-secondary">PARTNER</span></span>
            </Link>
            <div className="hidden md:flex items-center gap-10">
                <Link href="#features" className="text-sm font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest leading-none">Features</Link>
                <Link href="#how-it-works" className="text-sm font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest leading-none">Process</Link>
                <Link href="#payouts" className="text-sm font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest leading-none">Earnings</Link>
            </div>
            <div className="flex items-center gap-4">
                <Link href="/vendor/login" className="text-sm font-black text-white px-6 py-2 hover:text-secondary transition-colors uppercase tracking-widest">Login</Link>
                <Link href="/vendor/register" className="bg-secondary hover:bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-black uppercase tracking-widest transition-all shadow-lg shadow-secondary/20 active:scale-95">Register Now</Link>
            </div>
        </div>
    </nav>
);

const StatCard = ({ icon: Icon, label, value, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl group hover:border-secondary/50 transition-all cursor-default"
    >
        <div className="bg-secondary/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
            <Icon className="text-secondary w-6 h-6" />
        </div>
        <h3 className="text-3xl font-black text-white italic">{value}</h3>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{label}</p>
    </motion.div>
);

const FeatureCard = ({ icon: Icon, title, description, color = "secondary", index }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: index * 0.1 }}
        viewport={{ once: true }}
        className="group relative h-full bg-slate-900 border border-white/5 p-10 rounded-[2.5rem] overflow-hidden hover:border-secondary/30 transition-all"
    >
        <div className={`absolute top-0 right-0 w-40 h-40 bg-${color}/10 blur-[100px] -mr-20 -mt-20 group-hover:bg-secondary/20 transition-all`}></div>
        <div className={`w-16 h-16 bg-${color}/10 rounded-2xl flex items-center justify-center mb-8 relative z-10 border border-white/5 group-hover:bg-secondary transition-all duration-500`}>
            <Icon className={`w-8 h-8 text-secondary group-hover:text-white transition-colors`} />
        </div>
        <h3 className="text-2xl font-black text-white italic mb-4 relative z-10">{title}</h3>
        <p className="text-slate-400 font-medium leading-relaxed relative z-10">{description}</p>
    </motion.div>
);

const Step = ({ number, title, description, isLast }) => (
    <div className="relative flex flex-col items-center text-center px-6">
        <div className="w-20 h-20 bg-primary/80 border border-white/10 rounded-3xl flex items-center justify-center mb-6 relative z-10 shadow-2xl">
            <span className="text-4xl font-black text-secondary italic">{number}</span>
            {!isLast && (
                <div className="hidden lg:block absolute left-full w-full h-[2px] bg-gradient-to-r from-secondary to-transparent top-1/2 -ml-2 -translate-y-1/2"></div>
            )}
        </div>
        <h4 className="text-xl font-black text-white italic mb-2">{title}</h4>
        <p className="text-sm font-medium text-slate-500 max-w-[200px] leading-relaxed">{description}</p>
    </div>
);

// --- Page Component ---

export default function SellOnEyeyPage() {
    const containerRef = useRef(null);

    return (
        <div className="bg-primary min-h-screen text-white font-sans selection:bg-secondary selection:text-white" ref={containerRef}>
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
                {/* Animated Background Glows */}
                <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-secondary/20 blur-[150px] rounded-full -translate-x-1/2 opacity-50"></div>
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/20 blur-[150px] rounded-full translate-x-1/4 opacity-30"></div>

                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-10 relative z-10"
                    >
                        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 hover:bg-white/10 transition-colors cursor-pointer group">
                            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                            <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Join the Evolution</span>
                            <ChevronRight className="w-3 h-3 text-slate-500 group-hover:translate-x-1 transition-transform" />
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black leading-[0.9] italic tracking-tighter">
                            Turn Your Eyewear Brand Into a <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">Marketplace Bestseller</span>
                        </h1>

                        <p className="text-xl text-slate-400 font-medium max-w-lg leading-relaxed">
                            Join India's fastest growing premium eyewear marketplace and scale with zero infrastructure stress.
                        </p>

                        <div className="flex flex-wrap gap-6 pt-4">
                            <Link href="/vendor/register" className="group relative px-8 py-5 bg-gradient-to-r from-secondary to-blue-700 rounded-2xl flex items-center gap-3 shadow-2xl shadow-secondary/40 hover:scale-105 active:scale-95 transition-all">
                                <span className="text-lg font-black uppercase tracking-widest">Start Selling Today</span>
                                <ArrowUpRight className="w-6 h-6 group-hover:rotate-45 transition-transform" />
                            </Link>
                            <button className="px-8 py-5 border border-white/10 bg-white/5 hover:bg-white/10 rounded-2xl flex items-center gap-3 transition-all backdrop-blur-md">
                                <Play className="w-5 h-5 text-secondary fill-secondary" />
                                <span className="text-sm font-black uppercase tracking-widest">View Demo</span>
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/5">
                            <div className="space-y-1">
                                <p className="text-2xl font-black italic">10K+</p>
                                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Active Buyers</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-2xl font-black italic">₹12L+</p>
                                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Avg. Monthly Sales</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-2xl font-black italic">500+</p>
                                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Premium Brands</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Floating Mockup Illustration */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative hidden md:block"
                    >
                        <div className="absolute inset-0 bg-secondary/40 blur-[120px] rounded-full -z-10 animate-pulse"></div>

                        {/* Dashboard Mockup Mimic */}
                        <div className="bg-slate-900 border border-white/10 rounded-[3rem] p-4 shadow-3xl overflow-hidden shadow-black relative transform rotate-1 skew-x-1">
                            <div className="bg-[#0f172a] rounded-[2.5rem] p-8 min-h-[500px] border border-white/5 space-y-8">
                                <div className="flex justify-between items-center border-b border-white/5 pb-6">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                                    </div>
                                    <div className="bg-white/5 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-400">Merchant Hub v4.0</div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="h-24 bg-white/5 rounded-3xl border border-white/5 p-4 flex flex-col justify-between">
                                        <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Daily Revenue</span>
                                        <span className="text-xl font-black italic text-secondary">₹42,500</span>
                                    </div>
                                    <div className="h-24 bg-white/5 rounded-3xl border border-white/5 p-4 flex flex-col justify-between">
                                        <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Orders Feed</span>
                                        <span className="text-xl font-black italic text-white leading-none">12 New</span>
                                    </div>
                                </div>

                                <div className="bg-gradient-to-br from-white/5 to-transparent h-48 rounded-3xl border border-white/10 p-6 relative overflow-hidden">
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-[10px] font-black uppercase text-slate-400">Real-time Analytics</span>
                                        <TrendingUp className="w-4 h-4 text-secondary" />
                                    </div>
                                    <div className="flex items-end gap-2 h-20">
                                        <div className="flex-1 bg-secondary/20 h-full rounded-t-lg"></div>
                                        <div className="flex-1 bg-secondary h-[60%] rounded-t-lg"></div>
                                        <div className="flex-1 bg-secondary/40 h-[85%] rounded-t-lg"></div>
                                        <div className="flex-1 bg-secondary h-[40%] rounded-t-lg"></div>
                                        <div className="flex-1 bg-secondary/60 h-[75%] rounded-t-lg"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Cards */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-10 -left-10 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-2xl z-20"
                        >
                            <div className="flex items-center gap-4">
                                <div className="bg-secondary p-3 rounded-2xl"><IndianRupee className="w-6 h-6 text-white" /></div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Settlement Status</p>
                                    <p className="text-sm font-black italic">₹1,48,500 Disbursed</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute top-1/2 -right-16 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-2xl z-20"
                        >
                            <div className="flex items-center gap-4">
                                <div className="bg-accent p-3 rounded-2xl"><ShieldCheck className="w-6 h-6 text-white" /></div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quality Score</p>
                                    <p className="text-sm font-black italic text-accent">9.8/10 Excellent</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Trust & Satisfaction Section */}
            <section className="bg-white py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-primary">
                        <div className="max-w-md">
                            <h2 className="text-4xl md:text-5xl font-black italic leading-[0.95] tracking-tighter mb-4">India's Leading Opticians & Brands are on <span className="text-secondary">EYEY Partner</span></h2>
                            <p className="text-slate-500 font-medium">Join a network of professional frame manufacturers and retailers.</p>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 w-full md:w-auto">
                            <div className="text-center md:text-left">
                                <p className="text-5xl font-black italic leading-none mb-2">98%</p>
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Seller Retention</p>
                            </div>
                            <div className="text-center md:text-left">
                                <p className="text-5xl font-black italic leading-none mb-2">24h</p>
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Fast Settlement</p>
                            </div>
                            <div className="text-center md:text-left">
                                <p className="text-5xl font-black italic leading-none mb-2">35+</p>
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Delivery Partners</p>
                            </div>
                        </div>
                    </div>

                    {/* Brands Row */}
                    <div className="mt-20 pt-20 border-t border-slate-100 flex flex-wrap justify-center items-center gap-16 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                        <span className="text-4xl font-black italic tracking-tighter">LUXOTTICA</span>
                        <span className="text-4xl font-black italic tracking-tighter">SAFILO</span>
                        <span className="text-4xl font-black italic tracking-tighter">RAY·BAN</span>
                        <span className="text-4xl font-black italic tracking-tighter">MARCHON</span>
                        <span className="text-4xl font-black italic tracking-tighter">ESSILOR</span>
                    </div>
                </div>
            </section>

            {/* Why Sell Section - Dark Grid */}
            <section id="features" className="py-32 bg-[#0a0f1d] relative">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-24 space-y-4">
                        <span className="text-secondary font-black uppercase tracking-[0.3em] text-[10px]">The Partner Advantage</span>
                        <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter">We Build Infrastructure. <br /> You Build Your <span className="text-secondary">Brand.</span></h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            index={0}
                            icon={IndianRupee}
                            title="Low Commission"
                            description="Keep up to 95% of your sale price. Our flat commission structure ensures transparent earnings without hidden costs."
                        />
                        <FeatureCard
                            index={1}
                            icon={Zap}
                            title="Instant Listing"
                            description="Upload products via CSV or our intuitive builder. Get your inventory live and searchable within minutes."
                        />
                        <FeatureCard
                            index={2}
                            icon={Truck}
                            title="Pan-India Logistics"
                            description="Access 35+ courier partners. We handle the pickup, tracking, and customer updates automatically."
                        />
                        <FeatureCard
                            index={3}
                            icon={BarChart3}
                            title="Advanced Analytics"
                            description="Track sales trends, customer behavior, and SKU performance with our real-time business intelligence suite."
                        />
                        <FeatureCard
                            index={4}
                            icon={ShieldCheck}
                            title="Secure Payments"
                            description="Enterprise-grade payment encryption and 100% protection against fraudulent orders and chargebacks."
                        />
                        <FeatureCard
                            index={5}
                            icon={Globe}
                            title="Brand Presence"
                            description="Get your own dedicated brand store page within EYEY to showcase your collections and build customer loyalty."
                        />
                    </div>
                </div>
            </section>

            {/* Dashboard Showcase */}
            <section className="py-32 relative overflow-hidden bg-primary">
                <div className="absolute inset-0 bg-secondary/5 blur-[150px] rounded-full"></div>
                <div className="max-w-7xl mx-auto px-6 text-center space-y-16">
                    <div className="max-w-3xl mx-auto space-y-6">
                        <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter">Everything You Need. <br /> One Powerful Dashboard.</h2>
                        <p className="text-slate-400 font-medium">From inventory management to deep financial insights, manage your entire eyewear business from a single viewport.</p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative group lg:px-20"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent z-10"></div>
                        <div className="absolute inset-0 bg-secondary/20 blur-[100px] -z-10 group-hover:bg-secondary/30 transition-all duration-700"></div>

                        <div className="bg-slate-900 rounded-[3rem] p-1 border border-white/10 shadow-3xl overflow-hidden group-hover:border-secondary/50 transition-colors duration-500">
                            <div className="bg-primary/50 backdrop-blur-xl h-[600px] rounded-[2.8rem] flex items-center justify-center relative">
                                <div className="text-center space-y-4">
                                    <div className="w-20 h-20 bg-secondary/20 rounded-3xl flex items-center justify-center mx-auto animate-bounce">
                                        <Layers className="text-secondary w-10 h-10" />
                                    </div>
                                    <p className="text-lg font-black italic text-white">Full Stack Vendor Control</p>
                                </div>

                                {/* Simulated Floating UI Elements */}
                                <div className="absolute top-20 left-20 bg-white/5 border border-white/10 backdrop-blur-xl p-4 rounded-2xl w-60 text-left space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] uppercase font-black text-slate-500">Inventory Status</span>
                                        <span className="w-2 h-2 rounded-full bg-success"></span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="h-2 w-[80%] bg-white/10 rounded-full"></div>
                                        <div className="h-2 w-[60%] bg-white/10 rounded-full"></div>
                                    </div>
                                </div>

                                <div className="absolute bottom-20 right-20 bg-white/5 border border-white/10 backdrop-blur-xl p-6 rounded-2xl w-80 text-left space-y-6">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] uppercase font-black text-slate-500">Revenue Growth</span>
                                        <TrendingUp className="w-4 h-4 text-success" />
                                    </div>
                                    <div className="h-32 flex items-end gap-3">
                                        <div className="flex-1 bg-secondary/40 h-1/2 rounded-lg"></div>
                                        <div className="flex-1 bg-secondary/60 h-3/4 rounded-lg"></div>
                                        <div className="flex-1 bg-secondary h-full rounded-lg"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* How it Works */}
            <section id="how-it-works" className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-24 text-primary">
                        <span className="text-secondary font-black uppercase tracking-[0.3em] text-[10px]">Simple Workflow</span>
                        <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter">Your Success In 3 Steps</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:px-20">
                        <Step
                            number="01"
                            title="Register & Verify"
                            description="Complete your business discovery profile and upload KYC documents for instant verification."
                        />
                        <Step
                            number="02"
                            title="List Products"
                            description="Use our smart bulk upload tools to get your eyewear collections live on the marketplace."
                        />
                        <Step
                            number="03"
                            title="Scale Fast"
                            description="Receive orders, use our automated shipping, and watch your brand grow with 24h settlements."
                            isLast
                        />
                    </div>
                </div>
            </section>

            {/* Earnings Comparison */}
            <section id="payouts" className="py-32 bg-slate-50 overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
                    <div className="space-y-8 text-primary relative z-10 text-center md:text-left">
                        <span className="text-secondary font-black uppercase tracking-[0.3em] text-[10px]">Profit Optimization</span>
                        <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter leading-none">Keep More of <br /> What You <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">Earn.</span></h2>
                        <p className="text-slate-500 font-medium max-w-md">Traditional marketplaces take up to 30% of your margins. We believe in high volume, low commission partnership.</p>

                        <div className="space-y-6 max-w-sm mx-auto md:mx-0">
                            <div className="flex items-center gap-4 text-slate-700 font-black italic text-lg">
                                <CheckCircle2 className="w-6 h-6 text-success" /> Transparent commission fees
                            </div>
                            <div className="flex items-center gap-4 text-slate-700 font-black italic text-lg">
                                <CheckCircle2 className="w-6 h-6 text-success" /> No hidden marketing charges
                            </div>
                            <div className="flex items-center gap-4 text-slate-700 font-black italic text-lg">
                                <CheckCircle2 className="w-6 h-6 text-success" /> Standard 24h payout cycle
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-secondary/10 blur-[100px] rounded-full"></div>
                        <div className="bg-primary rounded-[3rem] p-10 space-y-10 shadow-3xl text-white relative transform -rotate-2">
                            <div className="space-y-6">
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Fee Structure Comparison</p>

                                <div className="space-y-4">
                                    <label className="text-xs font-bold text-slate-500 flex justify-between">Others <span>25% - 35%</span></label>
                                    <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-slate-700 w-[85%]"></div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-xs font-bold text-secondary flex justify-between">EYEY Partner <span className="text-secondary">Fixed 5%</span></label>
                                    <div className="w-full h-3 bg-secondary/20 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: "15%" }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            className="h-full bg-secondary"
                                        ></motion.div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-10 border-t border-white/5 flex items-center justify-between">
                                <div>
                                    <p className="text-4xl font-black italic">Save 30%+</p>
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Direct Profit Increase</p>
                                </div>
                                <div className="w-16 h-16 bg-success/20 rounded-2xl flex items-center justify-center">
                                    <ArrowUpRight className="text-success w-8 h-8" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-40 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary via-primary to-accent opacity-20"></div>
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-none">Ready to Scale Your Eyewear Brand?</h2>
                        <p className="text-xl text-slate-400 font-medium max-w-lg mx-auto">
                            Join our exclusive network of elite vendors and reach millions of eyewear enthusiasts across India.
                        </p>
                    </motion.div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link href="/vendor/register" className="px-12 py-6 bg-white text-primary rounded-[2rem] text-xl font-black italic uppercase tracking-widest shadow-2xl hover:bg-secondary hover:text-white transition-all transform hover:scale-105 active:scale-95 group flex items-center gap-4">
                            Become a Vendor
                            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </div>

                    <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.2em]">Application approval within 24 hours</p>
                </div>

                {/* Floating Orbs for high impact */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/30 blur-[150px] rounded-full translate-x-1/2 "></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/30 blur-[150px] rounded-full -translate-x-1/2 "></div>
            </section>

            {/* Simple Footer */}
            <footer className="py-12 border-t border-white/5 bg-primary/20">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                            <Zap className="text-white fill-white w-4 h-4" />
                        </div>
                        <span className="text-xl font-black text-white italic tracking-tighter uppercase">EYEY Partner</span>
                    </div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">© 2026 EYEY Marketplace. All rights reserved.</p>
                    <div className="flex gap-8">
                        <Link href="#" className="text-[10px] font-bold text-slate-500 hover:text-white uppercase tracking-widest transition-colors">Privacy</Link>
                        <Link href="#" className="text-[10px] font-bold text-slate-500 hover:text-white uppercase tracking-widest transition-colors">Terms</Link>
                        <Link href="#" className="text-[10px] font-bold text-slate-500 hover:text-white uppercase tracking-widest transition-colors">Support</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
