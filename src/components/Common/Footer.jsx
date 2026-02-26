import Link from 'next/link';
import { Disc, Facebook, Instagram, Twitter, Mail, Phone, MapPin, Send, ChevronUp } from 'lucide-react';
import { useState, useEffect } from 'react';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [activeSection, setActiveSection] = useState(null);
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        setMounted(true);
        
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 500);
        };
        
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setIsSubmitted(true);
            setEmail('');
            setTimeout(() => setIsSubmitted(false), 3000);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const toggleSection = (section) => {
        setActiveSection(activeSection === section ? null : section);
    };

    if (!mounted) return null;

    return (
        <footer className="relative bg-gradient-to-b from-white to-gray-50 pt-16 sm:pt-20 lg:pt-32 pb-8 lg:pb-12 overflow-hidden">
            {/* Scroll to Top Button - Mobile Optimized */}
            {showScrollTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-50 bg-primary text-white p-3 sm:p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 active:scale-95 transition-all duration-300 animate-bounce sm:animate-none"
                    aria-label="Scroll to top"
                >
                    <ChevronUp size={20} className="sm:w-5 sm:h-5" />
                </button>
            )}

            {/* Animated Background Elements - Optimized for mobile */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-48 sm:w-64 lg:w-96 h-48 sm:h-64 lg:h-96 bg-primary/5 rounded-full blur-2xl lg:blur-3xl animate-pulse" />
                <div className="absolute bottom-0 right-1/4 w-48 sm:w-64 lg:w-96 h-48 sm:h-64 lg:h-96 bg-primary/10 rounded-full blur-2xl lg:blur-3xl animate-pulse delay-1000" />
            </div>

            {/* Floating Elements - Responsive sizing */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(3)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1.5 sm:w-2 h-1.5 sm:h-2 bg-primary/20 rounded-full"
                        style={{
                            top: `${20 + i * 30}%`,
                            left: `${10 + i * 20}%`,
                            animation: `float ${3 + i}s ease-in-out infinite`,
                            animationDelay: `${i * 0.5}s`
                        }}
                    />
                ))}
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Main Footer Grid - Mobile First Approach */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-16 mb-12 sm:mb-16 lg:mb-24">
                    {/* Brand Section - Mobile optimized */}
                    <div className="space-y-4 sm:space-y-6 animate-fadeInUp text-center sm:text-left">
                        <Link href="/" className="flex items-center justify-center sm:justify-start gap-2 group">
                            <span className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tighter bg-gradient-to-r from-gray-900 to-primary bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                                Cue<span className="text-primary">Master</span>
                            </span>
                        </Link>
                        <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs mx-auto sm:mx-0">
                            Elevate your game with professional-grade snooker tables and premium ambiance.
                            The ultimate destination for cue sports enthusiasts.
                        </p>
                        
                        {/* Social Icons - Touch friendly for mobile */}
                        <div className="flex gap-2 sm:gap-3 justify-center sm:justify-start">
                            {[
                                { Icon: Facebook, color: 'hover:bg-blue-600', href: '#' },
                                { Icon: Instagram, color: 'hover:bg-pink-600', href: '#' },
                                { Icon: Twitter, color: 'hover:bg-blue-400', href: '#' }
                            ].map(({ Icon, color, href }, i) => (
                                <a
                                    key={i}
                                    href={href}
                                    className="group relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-100 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 overflow-hidden touch-manipulation"
                                    style={{ animationDelay: `${i * 0.1}s` }}
                                    onClick={(e) => e.preventDefault()}
                                >
                                    <div className={`absolute inset-0 ${color} opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300`} />
                                    <Icon size={16} className="text-gray-700 group-hover:text-white group-active:text-white group-hover:rotate-12 transition-all duration-300 relative z-10 sm:w-5 sm:h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Section - Mobile accordion style */}
                    <div className="animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
                        <button
                            onClick={() => toggleSection('nav')}
                            className="w-full flex items-center justify-between sm:cursor-default lg:hidden"
                        >
                            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400 mb-2 sm:mb-6 lg:mb-8">
                                Navigation
                            </h4>
                            <span className="text-primary sm:hidden">
                                {activeSection === 'nav' ? '−' : '+'}
                            </span>
                        </button>
                        <h4 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400 mb-4 sm:mb-6 lg:mb-8 hidden sm:block">
                            Navigation
                        </h4>
                        <ul className={`space-y-2 sm:space-y-3 lg:space-y-4 ${activeSection === 'nav' ? 'block' : 'hidden sm:block'}`}>
                            {['Home', 'About', 'Booking', 'Contact'].map((item, index) => (
                                <li key={item}>
                                    <Link
                                        href={`/${item.toLowerCase().replace(' ', '')}`}
                                        className="group inline-flex items-center text-gray-500 hover:text-primary font-bold transition-all duration-300 text-sm sm:text-base"
                                        onClick={() => setActiveSection(null)}
                                    >
                                        <span className="relative">
                                            {item}
                                            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                                        </span>
                                        <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300 hidden sm:inline">→</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info Section - Mobile optimized */}
                    <div className="animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                        <button
                            onClick={() => toggleSection('contact')}
                            className="w-full flex items-center justify-between sm:cursor-default lg:hidden"
                        >
                            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400 mb-2 sm:mb-6 lg:mb-8">
                                Contact Info
                            </h4>
                            <span className="text-primary sm:hidden">
                                {activeSection === 'contact' ? '−' : '+'}
                            </span>
                        </button>
                        <h4 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400 mb-4 sm:mb-6 lg:mb-8 hidden sm:block">
                            Contact Info
                        </h4>
                        <ul className={`space-y-3 sm:space-y-4 lg:space-y-6 ${activeSection === 'contact' ? 'block' : 'hidden sm:block'}`}>
                            {[
                                { Icon: MapPin, text: "Manpada Thane, Maharashtra", delay: '0.2s' },
                                { Icon: Phone, text: "+91-9594253525 / +91-9372930041", delay: '0.25s' },
                                { Icon: Mail, text: "aszadk786@gmail.com / arshiyank64@gmail.com", delay: '0.3s' }
                            ].map(({ Icon, text, delay }, i) => (
                                <li
                                    key={i}
                                    className="flex items-center sm:items-start gap-3 sm:gap-4 group hover:translate-x-2 transition-transform duration-300"
                                    style={{ animationDelay: delay }}
                                >
                                    <div className="bg-primary/10 p-2 sm:p-3 rounded-xl group-hover:bg-primary group-hover:scale-110 transition-all duration-300 flex-shrink-0">
                                        <Icon size={16} className="text-primary group-hover:text-white transition-colors duration-300 sm:w-[18px] sm:h-[18px]" />
                                    </div>
                                    <span className="text-xs sm:text-sm font-bold text-gray-500 group-hover:text-gray-700 transition-colors duration-300 break-words">
                                        {text}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter Section - Mobile optimized */}
                    <div className="animate-fadeInUp col-span-1 sm:col-span-2 lg:col-span-1" style={{ animationDelay: '0.3s' }}>
                        <div className="bg-gradient-to-br from-white to-gray-50 p-5 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-500 border border-gray-100">
                            <h4 className="text-base sm:text-lg font-black mb-2 sm:mb-3 bg-gradient-to-r from-gray-900 to-primary bg-clip-text text-transparent">
                                Join Our Club
                            </h4>
                            <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
                                Get exclusive access to tournaments and pro tips.
                            </p>
                            
                            <form onSubmit={handleSubmit} className="relative">
                                <div className="relative group">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Your email"
                                        className="w-full bg-white border-2 border-gray-200 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-xs sm:text-sm focus:outline-none focus:border-primary group-hover:border-primary/50 transition-all duration-300 pr-20 sm:pr-24"
                                        required
                                    />
                                    <button
                                        type="submit"
                                        className="absolute right-1.5 sm:right-2 top-1.5 sm:top-2 bottom-1.5 sm:bottom-2 bg-primary text-white px-3 sm:px-5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-bold hover:bg-primary-dark hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-1 sm:gap-2 group touch-manipulation"
                                    >
                                        <span className="hidden min-[400px]:inline">Join</span>
                                        <Send size={12} className="group-hover:translate-x-1 transition-transform duration-300 sm:w-3.5 sm:h-3.5" />
                                    </button>
                                </div>
                                
                                {/* Success Message */}
                                {isSubmitted && (
                                    <div className="absolute -bottom-6 sm:-bottom-8 left-0 right-0 text-center">
                                        <span className="text-[10px] sm:text-xs text-green-600 font-bold animate-slideUp">
                                            ✓ Thanks for subscribing!
                                        </span>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar - Mobile optimized */}
                <div className="pt-6 sm:pt-8 border-t border-gray-200 flex flex-col-reverse sm:flex-row justify-between items-center gap-3 sm:gap-4 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
                    <p className="text-[10px] sm:text-xs text-gray-400 font-bold text-center sm:text-left">
                        &copy; {new Date().getFullYear()} CUEMASTER CLUB. ALL RIGHTS RESERVED.
                    </p>
                    
                    <div className="flex gap-4 sm:gap-6 md:gap-8">
                        {['Privacy', 'Terms', 'Cookies'].map((item, index) => (
                            <a
                                key={item}
                                href="#"
                                className="text-[10px] sm:text-xs text-gray-400 hover:text-primary font-bold relative group touch-manipulation"
                                onClick={(e) => e.preventDefault()}
                            >
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full group-active:w-full transition-all duration-300" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Add Animation Styles */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                }
                
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                
                .animate-fadeInUp {
                    animation: fadeInUp 0.6s ease-out forwards;
                    opacity: 0;
                }
                
                .animate-fadeIn {
                    animation: fadeInUp 0.8s ease-out forwards;
                    opacity: 0;
                }
                
                .animate-slideUp {
                    animation: slideUp 0.3s ease-out forwards;
                }
                
                .animate-bounce {
                    animation: bounce 2s ease-in-out infinite;
                }
                
                @media (max-width: 640px) {
                    .animate-bounce {
                        animation: bounce 2s ease-in-out 2;
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer;