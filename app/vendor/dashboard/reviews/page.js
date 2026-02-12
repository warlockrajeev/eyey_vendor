"use client";

import React, { useState, useEffect } from "react";
import {
    Star,
    MessageSquare,
    Search,
    Filter,
    ChevronRight,
    CheckCircle2,
    Reply,
    MoreVertical,
    ThumbsUp,
    User,
    X,
    Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";

export default function ReviewsPage() {
    const [reviewsData, setReviewsData] = useState({
        reviews: [],
        averageRating: 0,
        totalReviews: 0
    });
    const [loading, setLoading] = useState(true);
    const [showReplyModal, setShowReplyModal] = useState(false);
    const [selectedReview, setSelectedReview] = useState(null);
    const [replyText, setReplyText] = useState("");

    useEffect(() => {
        fetchReviews();
    }, []);

    const fetchReviews = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/vendor/reviews`, {
                withCredentials: true
            });
            setReviewsData(response.data);
        } catch (error) {
            console.error("Error fetching reviews:", error);
            toast.error("Failed to load reviews.");
        } finally {
            setLoading(false);
        }
    };

    const openReplyModal = (review) => {
        setSelectedReview(review);
        setReplyText(review.reply || "");
        setShowReplyModal(true);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="w-10 h-10 text-secondary animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary leading-none mb-2 italic">Customer Trust</h1>
                    <p className="text-slate-500 font-bold text-sm tracking-wide uppercase">Manage feedback and build brand reputation</p>
                </div>
                <div className="flex bg-white p-4 rounded-xl border border-slate-200 shadow-sm gap-8">
                    <div className="text-center px-4 border-r border-slate-100">
                        <p className="text-2xl font-black text-primary italic leading-none">{reviewsData.averageRating}</p>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Average Rating</p>
                    </div>
                    <div className="text-center px-4 border-r border-slate-100">
                        <p className="text-2xl font-black text-primary italic leading-none">{reviewsData.totalReviews}</p>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Total Reviews</p>
                    </div>
                    <div className="text-center px-4">
                        <p className="text-2xl font-black text-success italic leading-none">
                            {reviewsData.averageRating >= 4 ? "98%" : reviewsData.averageRating >= 3 ? "85%" : "70%"}
                        </p>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Satisfaction</p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="dashboard-card bg-white p-4 flex flex-col md:flex-row justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium"
                        placeholder="Search reviews..."
                    />
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest active:scale-95 transition-all">All Status</button>
                    <button className="px-4 py-2 border border-slate-200 rounded-xl bg-white text-slate-600 text-xs font-bold flex items-center gap-2 hover:bg-slate-50 transition-all uppercase tracking-widest">Unanswered</button>
                </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-6">
                {reviewsData.reviews.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-slate-200">
                        <MessageSquare className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                        <p className="text-slate-400 font-bold italic">No reviews found yet.</p>
                    </div>
                ) : (
                    reviewsData.reviews.map((review) => (
                        <motion.div
                            key={review._id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="dashboard-card bg-white p-8 relative overflow-hidden group hover:border-secondary/40 transition-colors"
                        >
                            <div className="flex flex-col md:flex-row gap-8">
                                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 border border-slate-100 italic font-black text-slate-300">
                                    {review.userId?.name?.charAt(0) || "U"}
                                </div>

                                <div className="flex-1 space-y-4">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                                        <div>
                                            <h4 className="text-lg font-black text-primary italic leading-none">{review.userId?.name}</h4>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2 italic">{review.productId?.name}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="flex text-warning">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? "fill-warning" : "text-slate-200"}`} />
                                                ))}
                                            </div>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase">{new Date(review.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>

                                    <p className="text-sm font-medium text-slate-600 leading-relaxed italic border-l-2 border-slate-100 pl-4 py-1">
                                        "{review.comment}"
                                    </p>

                                    {review.reply ? (
                                        <div className="bg-slate-50 p-6 rounded-2xl border border-dotted border-slate-200 space-y-2 ml-4">
                                            <div className="flex items-center gap-2 mb-1">
                                                <Reply className="w-4 h-4 text-secondary -rotate-180" />
                                                <span className="text-[10px] font-black text-secondary uppercase tracking-[0.15em]">Official Brand Response</span>
                                            </div>
                                            <p className="text-xs font-bold text-slate-500 italic leading-relaxed">
                                                {review.reply}
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="flex justify-end pt-2">
                                            <button
                                                onClick={() => openReplyModal(review)}
                                                className="flex items-center gap-2 text-[10px] font-black text-secondary hover:text-primary transition-colors uppercase tracking-[0.2em]"
                                            >
                                                <MessageSquare className="w-4 h-4" /> Reply to Customer
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <div className="hidden md:block">
                                    <button className="p-2 hover:bg-slate-50 rounded-xl text-slate-400"><MoreVertical className="w-5 h-5" /></button>
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>

            {/* Reply Modal */}
            <AnimatePresence>
                {showReplyModal && selectedReview && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowReplyModal(false)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        ></motion.div>
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl p-8 space-y-8"
                        >
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <div className="bg-secondary/10 p-3 rounded-2xl text-secondary"><MessageSquare className="w-6 h-6" /></div>
                                    <div>
                                        <h3 className="text-xl font-black text-primary italic leading-none">Response to {selectedReview.userId?.name}</h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">Building brand trust and loyalty</p>
                                    </div>
                                </div>
                                <button onClick={() => setShowReplyModal(false)} className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors"><X className="w-5 h-5" /></button>
                            </div>

                            <div className="space-y-4">
                                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Customer Said:</p>
                                    <p className="text-xs font-bold text-slate-500 italic">"{selectedReview.comment}"</p>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Your Professional Answer</label>
                                    <textarea
                                        rows="5"
                                        value={replyText}
                                        onChange={(e) => setReplyText(e.target.value)}
                                        className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-secondary/10 outline-none focus:border-secondary transition-all text-sm font-medium italic resize-none"
                                        placeholder="Type your reply here..."
                                    />
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button onClick={() => setShowReplyModal(false)} className="flex-1 px-6 py-4 bg-slate-50 hover:bg-slate-100 text-slate-400 font-black text-xs uppercase tracking-widest rounded-2xl transition-all">Cancel</button>
                                <button className="flex-1 btn-secondary py-4 rounded-2xl text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-secondary/20">Post Reply</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
