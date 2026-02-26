'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const FacilityCard = ({ image, category, title, index }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="relative group rounded-[3rem] overflow-hidden aspect-[3/4] shadow-2xl"
    >
        <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute top-8 left-8">
            <div className="bg-primary px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-black">
                {category}
            </div>
        </div>

        <div className="absolute bottom-10 left-8 right-8 flex justify-between items-end">
            <div>
                <h3 className="text-3xl font-black text-white leading-tight mb-2 tracking-tighter">{title}</h3>
                <p className="text-white/60 text-sm font-medium">Professional Equipment</p>
            </div>
            
        </div>
    </motion.div>
);

const Facilities = () => {
    const facilities = [
        {
            image: '/images/x1.png',
            category: 'Main Hall',
            title: 'Championship Range Tables'
        },
        {
            image: '/images/x2.png',
            category: 'Private VIP',
            title: 'The Platinum Lounge'
        },
        {
            image: 'https://images.unsplash.com/photo-1611516491426-03025e6043c8?q=80&w=800&auto=format&fit=crop',
            category: 'Academy',
            title: 'Pro-Grade Practice Zones'
        },
        {
            image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=800&auto=format&fit=crop',
            category: 'Lounge',
            title: 'Elite Player Connection'
        }
    ];

    return (
        <section className="py-20 bg-[#F4F5F0]">
            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 bg-primary/20 px-4 py-2 rounded-full mb-8"
                        >
                            <span className="flex h-2 w-2 rounded-full bg-primary" />
                            <span className="text-black text-[10px] font-black uppercase tracking-widest">Our Facilities</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-7xl font-black tracking-tighter"
                        >
                            Experience the Best <br /> at <span className="text-primary-dark">CueMaster</span>
                        </motion.h2>
                    </div>
                    <button className="strive-button mb-4">
                        View All Facilities
                        <ArrowUpRight size={20} />
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {facilities.map((fac, i) => (
                        <FacilityCard key={i} {...fac} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Facilities;
