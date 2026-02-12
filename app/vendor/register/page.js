"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Building2,
    User,
    Mail,
    Phone,
    FileText,
    CreditCard,
    MapPin,
    ChevronRight,
    ChevronLeft,
    Upload,
    CheckCircle2,
    AlertCircle,
    Eye,
    Store,
    Loader2
} from "lucide-react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function VendorRegister() {
    const [step, setStep] = useState(1);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [vendorId, setVendorId] = useState("");

    // Form state
    const [formData, setFormData] = useState({
        businessName: "",
        ownerName: "",
        email: "",
        mobile: "",
        productCategory: "",
        address: "",
        gstNumber: "",
        panNumber: "",
        accountHolderName: "",
        bankName: "",
        ifscCode: "",
        accountNumber: "",
        upiId: "",
        agreeTerms: false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
        setError("");
    };

    // Form Steps
    const nextStep = () => {
        // Step 1 validation
        if (step === 1) {
            if (!formData.businessName || !formData.ownerName || !formData.email || !formData.mobile || !formData.productCategory || !formData.address) {
                setError("Please fill all fields before proceeding.");
                return;
            }
        }
        // Step 2 validation
        if (step === 2) {
            if (!formData.gstNumber || !formData.panNumber) {
                setError("Please enter GST and PAN numbers.");
                return;
            }
            // Validate GST format
            const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
            if (!gstRegex.test(formData.gstNumber.toUpperCase())) {
                setError("Please enter a valid 15-digit GST number.");
                return;
            }
            // Validate PAN format
            const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
            if (!panRegex.test(formData.panNumber.toUpperCase())) {
                setError("Please enter a valid 10-character PAN number.");
                return;
            }
        }
        setError("");
        setStep((s) => s + 1);
    };
    const prevStep = () => {
        setError("");
        setStep((s) => s - 1);
    };

    const steps = [
        { id: 1, name: "Business Info", icon: <Building2 className="w-5 h-5" /> },
        { id: 2, name: "Verification", icon: <FileText className="w-5 h-5" /> },
        { id: 3, name: "Banking", icon: <CreditCard className="w-5 h-5" /> },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.agreeTerms) {
            setError("Please agree to the vendor agreement.");
            return;
        }

        setIsLoading(true);
        setError("");

        try {
            const payload = {
                businessName: formData.businessName,
                ownerName: formData.ownerName,
                email: formData.email,
                mobile: formData.mobile,
                gstNumber: formData.gstNumber,
                panNumber: formData.panNumber,
                address: formData.address,
                productCategory: formData.productCategory,
                bankDetails: {
                    accountHolderName: formData.accountHolderName,
                    bankName: formData.bankName,
                    ifscCode: formData.ifscCode,
                    accountNumber: formData.accountNumber,
                    upiId: formData.upiId,
                },
            };

            const res = await fetch(`${API_URL}/api/vendor/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (res.ok) {
                setVendorId(data.vendorId || "");
                setIsSubmitted(true);
            } else {
                setError(data.message || "Registration failed. Please try again.");
            }
        } catch (err) {
            console.error("Registration error:", err);
            setError("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="max-w-md w-full glass-card p-10 text-center space-y-6"
                >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10 text-success" />
                    </div>
                    <h2 className="text-3xl font-black text-primary italic">Registration Submitted!</h2>
                    <p className="text-slate-600 font-medium">
                        Thank you for applying to sell on EYEY. Your application is currently <span className="text-warning font-bold italic">Under Review</span>.
                    </p>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-left text-sm space-y-2">
                        <div className="flex justify-between">
                            <span className="text-slate-400">Business:</span>
                            <span className="font-bold text-primary">{formData.businessName}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-400">Email:</span>
                            <span className="font-bold text-primary">{formData.email}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-400">Status:</span>
                            <span className="font-bold text-warning">Pending Approval</span>
                        </div>
                    </div>
                    <p className="text-slate-400 text-xs">
                        We will review your documents and get back to you within 24-48 business hours via email with your login credentials.
                    </p>
                    <Link href="/sell-on-eyey" className="btn-primary w-full inline-block py-3 text-white">
                        Return Home
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col items-center gap-4 mb-8">
                    <div className="flex items-center gap-2">
                        <div className="bg-primary w-10 h-10 rounded-xl flex items-center justify-center">
                            <span className="text-white font-black text-xl tracking-tighter italic">EY</span>
                        </div>
                        <span className="font-black text-2xl tracking-tighter text-primary">EY <span className="text-secondary font-medium text-lg ml-1 italic">PARTNERS</span></span>
                    </div>
                    <h1 className="text-2xl font-bold text-primary">Join the EYEY Marketplace</h1>
                </div>

                {/* Stepper */}
                <div className="flex justify-between relative max-w-2xl mx-auto">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
                    {steps.map((s) => (
                        <div key={s.id} className="relative z-10 flex flex-col items-center gap-2">
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${step >= s.id
                                    ? "bg-secondary border-secondary text-white shadow-lg shadow-secondary/20"
                                    : "bg-white border-slate-200 text-slate-400"
                                    }`}
                            >
                                {step > s.id ? <CheckCircle2 className="w-5 h-5" /> : s.icon}
                            </div>
                            <span className={`text-[10px] font-bold uppercase tracking-wider ${step >= s.id ? "text-secondary" : "text-slate-400"
                                }`}>
                                {s.name}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Error Message */}
                {error && (
                    <div className="max-w-2xl mx-auto bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <p className="text-sm font-medium">{error}</p>
                    </div>
                )}

                {/* Form Card */}
                <motion.div
                    className="dashboard-card bg-white p-8 md:p-10 shadow-xl max-w-2xl mx-auto"
                    layout
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Business Name</label>
                                            <div className="relative">
                                                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                                <input name="businessName" value={formData.businessName} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium" placeholder="e.g. Vision Pro Optics" required />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Owner Name</label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                                <input name="ownerName" value={formData.ownerName} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium" placeholder="Owner Full Name" required />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Business Email</label>
                                            <div className="relative">
                                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                                <input name="email" type="email" value={formData.email} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium" placeholder="vendor@example.com" required />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Mobile Number</label>
                                            <div className="relative">
                                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                                <input name="mobile" value={formData.mobile} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium" placeholder="+91 00000 00000" required />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Product Category</label>
                                        <select name="productCategory" value={formData.productCategory} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium appearance-none" required>
                                            <option value="">Select your primary category</option>
                                            <option value="Luxury Sunglasses">Luxury Sunglasses</option>
                                            <option value="Computer Glasses">Computer Glasses</option>
                                            <option value="Contact Lenses">Contact Lenses</option>
                                            <option value="Reading Glasses">Reading Glasses</option>
                                            <option value="Prescription Frames">Prescription Frames</option>
                                            <option value="Sports Eyewear">Sports Eyewear</option>
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Business Address</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-3 top-4 w-4 h-4 text-slate-400" />
                                            <textarea name="address" value={formData.address} onChange={handleChange} rows="3" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium resize-none" placeholder="Full Registered Business Address" required />
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">GST Number</label>
                                            <input name="gstNumber" value={formData.gstNumber} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium uppercase" placeholder="Enter GSTIN (e.g. 22AAAAA0000A1Z5)" required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">PAN Card Number</label>
                                            <input name="panNumber" value={formData.panNumber} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium uppercase" placeholder="Enter Business PAN (e.g. AAAAA0000A)" required />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Upload Documents</p>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center hover:border-secondary/40 transition-colors cursor-pointer group">
                                                <Upload className="w-8 h-8 text-slate-300 mx-auto mb-2 group-hover:text-secondary transition-colors" />
                                                <p className="text-sm font-bold text-primary">GST Certificate</p>
                                                <p className="text-[10px] text-slate-400 font-medium">PDF or Images up to 5MB</p>
                                            </div>
                                            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center hover:border-secondary/40 transition-colors cursor-pointer group">
                                                <Upload className="w-8 h-8 text-slate-300 mx-auto mb-2 group-hover:text-secondary transition-colors" />
                                                <p className="text-sm font-bold text-primary">Trade License / ID Proof</p>
                                                <p className="text-[10px] text-slate-400 font-medium">PDF or Images up to 5MB</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3">
                                        <AlertCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                                        <p className="text-[11px] text-secondary font-medium leading-relaxed">
                                            Ensuring accurate information and clear documents leads to faster approval within 24 hours. Your data is encrypted and secure.
                                        </p>
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    key="step3"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Account Holder Name</label>
                                        <input name="accountHolderName" value={formData.accountHolderName} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium" placeholder="As per bank records" />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bank Name</label>
                                            <input name="bankName" value={formData.bankName} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium" placeholder="e.g. HDFC Bank" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">IFSC Code</label>
                                            <input name="ifscCode" value={formData.ifscCode} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium" placeholder="11 character code" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Account Number</label>
                                        <input name="accountNumber" type="password" value={formData.accountNumber} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium" placeholder="Re-enter for confirmation" />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">UPI ID (Optional)</label>
                                        <input name="upiId" value={formData.upiId} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-medium" placeholder="yourname@upi" />
                                    </div>

                                    <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 italic">
                                        <input type="checkbox" name="agreeTerms" checked={formData.agreeTerms} onChange={handleChange} className="mt-1 w-4 h-4 rounded border-slate-300 text-secondary focus:ring-secondary" />
                                        <p className="text-[11px] text-slate-500 font-medium">
                                            I agree to the EYEY Marketplace Vendor Agreement and acknowledge that settlements will be made according to the 24-hour revenue policy.
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Actions */}
                        <div className="pt-4 flex justify-between gap-4">
                            {step > 1 && (
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="flex-1 max-w-[120px] bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
                                >
                                    <ChevronLeft className="w-4 h-4" /> Back
                                </button>
                            )}
                            {step < 3 ? (
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="flex-1 btn-primary py-3 rounded-xl flex items-center justify-center gap-2 text-sm text-white font-bold"
                                >
                                    Next Step <ChevronRight className="w-4 h-4" />
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="flex-1 btn-accent py-3 rounded-xl flex items-center justify-center gap-2 text-sm text-white font-bold shadow-lg shadow-accent/20 disabled:opacity-60"
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                                        </>
                                    ) : (
                                        <>
                                            Complete Registration <CheckCircle2 className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                            )}
                        </div>
                    </form>
                </motion.div>

                {/* Footer */}
                <p className="text-center text-slate-400 text-xs font-medium">
                    Already have an account? <Link href="/vendor/login" className="text-secondary hover:underline font-bold italic">Login here</Link>
                </p>
            </div>
        </div>
    );
}
