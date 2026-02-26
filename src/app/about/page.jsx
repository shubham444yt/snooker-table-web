'use client';

import { useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Trophy, Users, Star, ArrowRight, Target, Sparkles, Shield, X } from 'lucide-react';
import Link from 'next/link';

const AchievementCard = ({ icon: Icon, title, text, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: index * 0.15 }}
        whileHover={{ y: -15 }}
        className="relative p-12 rounded-[3.5rem] bg-white border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_rgba(133,215,1,0.1)] transition-all duration-500 group overflow-hidden"
    >
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:bg-primary/20 transition-all duration-500" />
        <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500" />

        {/* Large Background Index */}
        <div className="absolute top-8 right-12 text-8xl font-black text-gray-50 group-hover:text-primary/10 transition-colors duration-500 pointer-events-none italic">
            0{index + 1}
        </div>

        <div className="relative z-10">
            <div className="w-20 h-20 bg-[#F0F7E6] group-hover:bg-primary rounded-[1.8rem] flex items-center justify-center mb-10 transition-all duration-500 transform group-hover:rotate-6 shadow-sm">
                <Icon className="text-[#85d701] group-hover:text-white transition-colors duration-500" size={32} />
            </div>

            <h3 className="text-3xl font-black mb-6 tracking-tighter text-gray-900 group-hover:text-primary-dark transition-colors duration-500">
                {title}
            </h3>

            <p className="text-gray-500 font-medium leading-relaxed text-lg mb-8">
                {text}
            </p>

            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 group-hover:text-primary transition-all duration-500">
                Learn More <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
            </div>
        </div>
    </motion.div>
);

export default function AboutPage() {
    const [showVideo, setShowVideo] = useState(false);

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Video Modal */}
            <AnimatePresence>
                {showVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10"
                    >
                        <button
                            onClick={() => setShowVideo(false)}
                            className="absolute top-6 right-6 md:top-10 md:right-10 text-white hover:text-primary transition-colors z-[110] p-2"
                        >
                            <X size={40} />
                        </button>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-5xl aspect-video rounded-[2rem] overflow-hidden shadow-2xl"
                        >
                            <video
                                src="/videos/playing.mp4"
                                className="w-full h-full object-cover"
                                autoPlay
                                controls
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hero Section */}
            <section className="pt-30 pb-16 relative overflow-hidden">
                {/* Background Blobs */}
                <div className="absolute top-0 left-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-[20%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-8 border border-primary/20"
                            >
                                <Sparkles size={14} className="text-primary-dark" />
                                <span className="text-black text-[10px] font-black uppercase tracking-widest">Since 2018</span>
                            </motion.div>

                            <h1 className="text-5xl md:text-7xl font-black text-gray-950 mb-8 tracking-tighter leading-[1.1]">
                                Crafting the <br />
                                <span className="text-primary italic">Perfect Break</span>
                            </h1>

                            <p className="text-lg text-gray-500 mb-10 leading-relaxed font-medium max-w-xl">
                                CueMaster started with a simple vision: to create a sanctuary for snooker enthusiasts where the quality of the tables matches the passion of the players. We pride ourselves on maintaining world-class standards and an unmatched atmosphere.
                            </p>

                            <div className="flex gap-12 mb-12">
                                <div className="space-y-1">
                                    <h3 className="text-4xl font-black text-gray-900">10K+</h3>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Matches Played</p>
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-4xl font-black text-gray-900">500+</h3>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Active Members</p>
                                </div>
                            </div>

                            <Link href="/booking" className="strive-button px-10 py-5 group">
                                Start Playing
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="relative rounded-[3rem] overflow-hidden group shadow-2xl">
                                <img
                                    src="/images/arena.png"
                                    alt="Snooker Club"
                                    className="w-full aspect-[2/2] object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <motion.div
                                        whileHover={{ scale: 1.1 }}
                                        onClick={() => setShowVideo(true)}
                                        className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl text-primary cursor-pointer"
                                    >
                                        <Play fill="currentColor" size={28} className="ml-1" />
                                    </motion.div>
                                </div>

                                <div className="absolute bottom-8 left-8 right-8 strive-glass p-8 rounded-[2rem] border border-white/40 backdrop-blur-md">
                                    <p className="italic font-bold text-gray-900 leading-relaxed text-sm">
                                        "World-class facilities and a professional environment that respects the game."
                                    </p>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-red-500 mt-4">Professional Match Venue</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>


                    {/* Features/Achievement Grid */}
                    <div className="text-center mb-24">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-7xl font-black tracking-tight text-gray-950 mb-6"
                        >
                            Why Choose <span className="text-[#85d701]">CueMaster?</span>
                        </motion.h2>
                        <p className="text-gray-400 font-medium text-xl max-w-2xl mx-auto leading-relaxed">
                            We don't just provide tables; we provide a curated environment designed for peak focus and performance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { icon: Trophy, title: "Pro Standards", text: "Official size 12ft tables equipped with tournament-grade Strachan 6811 gold cloth." },
                            { icon: Target, title: "Elite Matchmaking", text: "Our smart-matching system connects you with players of identical skill and precision." },
                            { icon: Shield, title: "Member Exclusives", text: "Access to private local leaderboards, recurring clinics, and priority booking windows." }
                        ].map((item, i) => (
                            <AchievementCard key={i} {...item} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom Section - Visual Highlight */}
            <section className="py-20 bg-gray-50 overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="rounded-[4rem] overflow-hidden"
                        >
                            <img src="/images/VIP.png" alt="VIP Facilities" className="w-full h-full object-cover shadow-2xl" />
                        </motion.div>
                        <div className="space-y-10">
                            <h2 className="text-5xl font-black text-gray-950 leading-tight">Beyond The <span className="text-[#85d701]">Baize.</span></h2>
                            <p className="text-xl text-gray-500 font-medium leading-relaxed">
                                Our club is a complete lifestyle destination. Enjoy our private lounges, curated snacks, and high-performance equipment that ensures every session is exceptional.
                            </p>
                            <ul className="space-y-6">
                                {[
                                    { text: "Professional Maintenance Crew", color: "bg-primary" },
                                    { text: "Air-Conditioned VIP Private Rooms", color: "bg-blue-400" },
                                    { text: "High-Definition Recording Capabilities", color: "bg-purple-400" }
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-6 group">
                                        <div className={`w-3 h-3 rounded-full ${item.color} group-hover:scale-150 transition-transform`} />
                                        <span className="text-gray-800 font-bold text-lg">{item.text}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
