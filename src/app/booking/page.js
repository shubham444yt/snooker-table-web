'use client';

import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import BookingSystem from '../../components/Booking/BookingSystem';
import { motion } from 'framer-motion';

export default function BookingPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <section className="pt-40 pb-20 relative">
                <div className="absolute inset-0 bg-primary/2 -z-10" />
                <div className="container mx-auto px-4 text-center mb-12">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-black uppercase mb-4"
                    >
                        Reserve Your <span className="text-primary neon-glow">Table</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-foreground/60 max-w-2xl mx-auto"
                    >
                        Select your preferred time, check availability in real-time, and secure your spot at CueMaster.
                    </motion.p>
                </div>

                <BookingSystem />
            </section>

            <Footer />
        </main>
    );
}
