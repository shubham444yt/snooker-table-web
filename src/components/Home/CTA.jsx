'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';

const SnookerBall = ({ color, size, top, left, delay, duration }) => (
    <motion.div
        initial={{ y: 0 }}
        animate={{
            y: [-1, 20, -1],
            x: [-1, 15, -1],
            rotate: [0, 360]
        }}
        transition={{
            duration: duration || 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: delay || 0
        }}
        className="absolute hidden md:block transition-transform duration-700"
        style={{ top, left, zIndex: 1 }}
    >
        <div
            className={`rounded-full shadow-2xl relative overflow-hidden cursor-default`}
            style={{
                width: size,
                height: size,
                background: `radial-gradient(circle at 30% 30%, ${color}, #000)`,
                boxShadow: `inset -10px -10px 50px rgba(0,0,0,0.5), 0 20px 40px rgba(0,0,0,0.3)`
            }}
        >
            <div className="absolute top-[20%] left-[20%] w-[30%] h-[30%] bg-white/20 rounded-full blur-sm" />
        </div>
    </motion.div>
);

const CTA = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

    return (
        <section ref={containerRef} className="bg-white">
            <motion.div
                style={{ scale, opacity }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="relative bg-primary overflow-hidden min-h-[550px] flex flex-col items-center justify-center text-center px-8 cursor-default group "
            >
                {/* Floating Balls - Thematic version of the user image */}
                <SnookerBall color="#e11d48" size="80px" top="15%" left="8%" delay={0} duration={6} /> {/* Red */}
                <SnookerBall color="#fbbf24" size="50px" top="40%" left="15%" delay={1} duration={7} /> {/* Yellow */}
                <SnookerBall color="#16a34a" size="40px" top="70%" left="10%" delay={2} duration={5} /> {/* Green */}

                <SnookerBall color="#121415" size="100px" top="10%" left="80%" delay={0.5} duration={8} /> {/* Black */}
                <SnookerBall color="#2563eb" size="60px" top="50%" left="85%" delay={1.5} duration={6} /> {/* Blue */}
                <SnookerBall color="#ea580c" size="45px" top="75%" left="78%" delay={2.5} duration={7} /> {/* Brown */}

                {/* Animated Particles/Sparks */}
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div
                        animate={{ opacity: [0.2, 0.5, 0.2] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]"
                    />
                </div>

                {/* Content */}
                <div className="relative z-10 max-w-3xl space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/30"
                    >
                        <Sparkles size={16} className="text-black" />
                        <span className="text-black text-xs font-black uppercase tracking-widest">Get Started Today!</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-black text-black leading-[1.1] tracking-tighter"
                    >
                        Push Your Limits — <br />
                        Discover Our Pro Tips!
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-black/60 font-medium text-lg md:text-xl max-w-2xl mx-auto"
                    >
                        Book Your Premium Snooker Experience Now And Take Your <br className="hidden md:block" /> Professional Performance To The Next Level!
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="pt-4"
                    >
                        <Link href="/booking" className="inline-flex items-center gap-4 bg-white px-10 py-5 rounded-full text-black font-black uppercase tracking-widest text-sm shadow-2xl hover:bg-black hover:text-white transition-all duration-500 group/btn">
                            Book Now
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center transition-transform group-hover/btn:rotate-45 group-hover/btn:bg-white group-hover/btn:text-black">
                                <ArrowRight size={16} />
                            </div>
                        </Link>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default CTA;
