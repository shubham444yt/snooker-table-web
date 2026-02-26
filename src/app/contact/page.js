'use client';

import { useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Loader2, Info } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function ContactPage() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            if (data.success) {
                toast.success('Message sent successfully!');
                setFormData({ name: '', email: '', message: '' });
            } else {
                toast.error('Failed to send message.');
            }
        } catch (err) {
            toast.error('An error occurred.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#F0F7E6]">
            <Navbar />

            <section className="pt-40 pb-20 px-4 md:px-10">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="bg-white rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.05)] overflow-hidden grid grid-cols-1 lg:grid-cols-[1.2fr_1fr]"
                    >
                        {/* Illustration Mockup - Order 1 on Mobile */}
                        <div className="order-1 lg:order-2 bg-gray-50/50 p-8 md:p-16 lg:pb-0 flex flex-col items-center justify-center lg:border-l border-gray-100">
                            <div className="relative w-full max-w-[340px] aspect-square flex items-center justify-center">
                                <motion.div
                                    animate={{
                                        y: [0, -15, 0],
                                    }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="relative z-10 w-full h-full rounded-[3rem] flex items-center justify-center overflow-hidden"
                                >
                                    <img
                                        src="/images/girl.gif"
                                        alt="Support Representative"
                                        className="w-full h-full object-contain scale-125"
                                    />
                                </motion.div>
                                <div className="absolute inset-0 bg-[#85d701]/10 blur-[80px] rounded-full" />
                            </div>
                        </div>

                        {/* Form Section - Order 2 on Mobile */}
                        <div className="order-2 lg:order-1 lg:row-span-2 p-8 md:p-16 border-t lg:border-t-0 border-gray-100 lg:border-r border-gray-100">
                            <div className="mb-12">
                                <motion.h1
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-[#85d701] text-3xl md:text-4xl font-black mb-3"
                                >
                                    Get In Touch
                                </motion.h1>
                                <p className="text-gray-500 font-medium">We are here to help you! How can we help?</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-gray-800 ml-1">Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-white border border-gray-200 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-[#85d701] focus:ring-1 focus:ring-[#85d701] transition-all placeholder:text-gray-300"
                                        placeholder="Enter your name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-gray-800 ml-1">Email</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-white border border-gray-200 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-[#85d701] focus:ring-1 focus:ring-[#85d701] transition-all placeholder:text-gray-300"
                                        placeholder="Enter your email"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-gray-800 ml-1">Message</label>
                                    <textarea
                                        required
                                        rows={4}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full bg-white border border-gray-200 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-[#85d701] focus:ring-1 focus:ring-[#85d701] transition-all resize-none placeholder:text-gray-300"
                                        placeholder="Enter your message"
                                    />
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-[#85d701] text-white font-black py-5 rounded-xl text-lg uppercase tracking-widest shadow-[0_10px_20px_rgba(133,215,1,0.2)] hover:shadow-[0_15px_30px_rgba(133,215,1,0.3)] transition-all flex items-center justify-center gap-3"
                                >
                                    {isSubmitting ? <Loader2 className="animate-spin" /> : 'SUBMIT'}
                                </motion.button>
                            </form>
                        </div>

                        {/* Contact Details - Order 3 on Mobile */}
                        <div className="order-3 lg:order-3 bg-gray-50/50 p-8 md:p-16 lg:pt-0 lg:border-l border-gray-100 flex flex-col items-center justify-between gap-12">
                            {/* Contact Details */}
                            <div className="w-full space-y-6">
                                {[
                                    { icon: MapPin, text: "Manpada Thane, Maharashtra" },
                                    { icon: Phone, text: "+91-9594253525 / +91-9372930041" },
                                    { icon: Mail, text: "aszadk786@gmail.com / arshiyank64@gmail.com" }
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.4 + (i * 0.1) }}
                                        whileHover={{ x: 10 }}
                                        className="flex items-center gap-6 group cursor-pointer"
                                    >
                                        <div className="w-14 h-14 bg-[#e1f5d1] rounded-full flex items-center justify-center group-hover:bg-[#85d701] transition-colors duration-300">
                                            <item.icon size={22} className="text-[#85d701] group-hover:text-white transition-colors" />
                                        </div>
                                        <span className="text-gray-600 font-bold group-hover:text-[#85d701] transition-colors">{item.text}</span>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Optional: Small Map Section placeholder or spacing */}
                            <div className="w-full pt-4 border-t border-gray-100 mt-auto">
                                <div className="flex items-center gap-2 px-2">
                                    <Info size={12} className="text-[#85d701]" />
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Connect with us and start your break</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
