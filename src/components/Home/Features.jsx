'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';

const Features = () => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6 md:px-12">
                {/* Header Row */}
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-16 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Link href="/about" className="inline-flex items-center px-6 py-3 rounded-full border border-black/20 text-md font-medium hover:bg-gray-50 transition-colors">
                            About Our Club
                        </Link>
                    </motion.div>

                    <div className="flex items-center gap-4">
                        <button className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center hover:bg-gray-50 transition-colors">
                            <ArrowLeft size={20} />
                        </button>
                        <button className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center hover:bg-gray-50 transition-colors">
                            <ArrowRight size={20} />
                        </button>
                    </div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl  lg:text-5xl font-black text-foreground max-w-2xl leading-[1.1] tracking-tighter"
                    >
                        Premium Snooker Facilities for All Skill Levels
                    </motion.h2>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">
                    {/* Large Image Card (Left) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="lg:col-span-5 relative group"
                    >
                        <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden">
                            <img
                                src="/images/arena.png"
                                alt="Main Match Arena"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                        </div>
                        <div className="absolute bottom-10 left-10">
                            <span className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest">
                                Match Arena
                            </span>
                        </div>
                    </motion.div>

                    {/* Text Content (Center) */}
                    <div className="lg:col-span-3 flex flex-col items-start gap-8 px-4 lg:px-0 lg:pt-20">
                        <div className="space-y-4">
                            <h3 className="text-3xl font-black text-foreground leading-tight tracking-tight">Pro-Grade Tournament Zones</h3>
                            <p className="text-foreground/50 font-medium leading-relaxed">
                                Designed with professional felt and advanced arena lighting, our match zones are perfect for both casual practice and intense championship matches.
                            </p>
                        </div>

                        <Link href="/contact" className="strive-button flex items-center gap-4 group">
                            Get In Touch
                            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center transition-transform group-hover:rotate-45">
                                <ArrowRight size={14} className="text-white" />
                            </div>
                        </Link>
                    </div>

                    {/* Smaller Image Card (Right) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-4 relative group lg:pt-40"
                    >
                        <div className="aspect-[16/16] rounded-[2.5rem] overflow-hidden shadow-2xl">
                            <img
                                src="/images/VIP.png"
                                alt="VIP Lounge"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-black/5 bg-transparent transition-colors" />
                        </div>
                        <div className="absolute bottom-8 left-8">
                            <span className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest">
                                Private Lounge
                            </span>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default Features;
