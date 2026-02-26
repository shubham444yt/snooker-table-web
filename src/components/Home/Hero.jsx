'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Trophy, Zap, Users } from 'lucide-react';

const stats = [
    { icon: Users, value: '5,000+', label: 'Active Players' },
    { icon: Trophy, value: '124', label: 'High Break Today' },
    { icon: Zap, value: '8', label: 'Premium Tables' },
];

const Hero = () => {

    return (
        <section className="relative min-h-screen pt-24 pb-8 px-4 md:px-8 bg-background overflow-hidden font-sans">
            <div className="container mx-auto">
                <div className="relative rounded-[3rem] overflow-hidden min-h-[95vh] flex items-end shadow-2xl">

                    {/* Background */}
                    <div className="absolute inset-0 z-0">
                        <img
                            src="/images/cc.jpg"
                            // src='/images/neon.png'
                            // src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2000&auto=format&fit=crop"
                            alt="Premium Snooker Table"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Multi-layer gradient overlay */}
                    <div className="absolute inset-0 z-[1]">
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10" />
                    </div>

                    {/* Animated ambient orbs */}
                    <motion.div
                        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full z-[2] pointer-events-none"
                        style={{
                            background: 'radial-gradient(circle, rgba(163,230,53, 0.08) 0%, transparent 70%)',
                        }}
                        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
                        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <motion.div
                        className="absolute bottom-1/3 left-1/3 w-72 h-72 rounded-full z-[2] pointer-events-none"
                        style={{
                            background: 'radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)',
                        }}
                        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                    />

                    {/* Decorative top line */}
                    <motion.div
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        transition={{ delay: 1.2, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-0 left-0 w-full h-px z-[3] origin-left"
                        style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.15), transparent)' }}
                    />

                    {/* Content — pinned to bottom */}
                    <motion.div
                        className="relative z-10 w-full px-8 md:px-16 pt-18 pb-14 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 items-end"
                    >
                        {/* Left: Main copy */}
                        <div className="max-w-3xl">
                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1, duration: 0.6 }}
                                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-8"
                            >
                                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
                                <span className="text-white text-xs font-bold uppercase tracking-widest">
                                    Premium Snooker Lounge
                                </span>
                            </motion.div>

                            <div className="overflow-hidden mb-4">
                                <motion.p
                                    initial={{ y: '120%' }}
                                    animate={{ y: 0 }}
                                    transition={{ delay: 0.25, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    className="text-white/50 text-lg font-medium uppercase tracking-[0.3em] mb-4"
                                >
                                    Reserve · Play · Win
                                </motion.p>
                            </div>

                            {['Book Your', 'Perfect Table,', 'Instantly.'].map((line, i) => (
                                <div key={i} className="overflow-hidden">
                                    <motion.span
                                        initial={{ y: '120%' }}
                                        animate={{ y: 0 }}
                                        transition={{
                                            delay: 0.3 + i * 0.12,
                                            duration: 0.9,
                                            ease: [0.16, 1, 0.3, 1],
                                        }}
                                        className={`block text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.0] ${
                                            i === 1 ? 'text-primary' : 'text-white'
                                        }`}
                                    >
                                        {line}
                                    </motion.span>
                                </div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.75, duration: 0.7 }}
                                className="flex flex-wrap items-center gap-6 mt-10"
                            >
                                <Link
                                    href="/booking"
                                    className="strive-button group inline-flex items-center gap-2"
                                >
                                    Book a Table
                                    <ArrowRight
                                        size={18}
                                        className="group-hover:translate-x-1 transition-transform"
                                    />
                                </Link>

                                <div className="flex items-center gap-3">
                                    <div className="flex -space-x-3">
                                        {[1, 2, 3].map((i) => (
                                            <div
                                                key={i}
                                                className="w-9 h-9 rounded-full border-2 border-white/40 overflow-hidden"
                                            >
                                                <img
                                                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                                                    alt="Player"
                                                />
                                            </div>
                                        ))}
                                        <div className="flex items-center justify-center w-9 h-9 rounded-full border-2 border-primary/60 bg-primary text-black text-[10px] font-black">
                                            5K+
                                        </div>
                                    </div>
                                    <p className="text-white/50 text-xs leading-snug">
                                        <span className="text-white font-bold">5,000+ players</span>
                                        <br />trust us daily
                                    </p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right: Stat pills stacked vertically */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.9, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="hidden lg:flex flex-col gap-3 mb-1"
                        >
                            {stats.map(({ icon: Icon, value, label }, i) => (
                                <motion.div
                                    key={label}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1.0 + i * 0.1, duration: 0.6 }}
                                    whileHover={{ scale: 1.03, x: -4 }}
                                    className="flex items-center gap-4 bg-white/8 backdrop-blur-xl border border-white/15 rounded-2xl px-5 py-4 cursor-default group transition-all"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/30 transition-colors">
                                        <Icon size={18} className="text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-white font-black text-xl leading-none">{value}</p>
                                        <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold mt-0.5">
                                            {label}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}

                            {/* Live indicator */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.35 }}
                                className="flex items-center gap-2 px-3 py-2 justify-center"
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                                <span className="text-white/30 text-[10px] font-black uppercase tracking-widest">
                                    Live Data
                                </span>
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    {/* Bottom sweep line */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 1.5, duration: 2.5, ease: 'linear' }}
                        className="absolute bottom-0 left-0 h-[2px] w-full z-20 origin-left"
                        style={{
                            background: 'linear-gradient(to right, transparent, rgba(163,230,53,0.6), transparent)',
                        }}
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;