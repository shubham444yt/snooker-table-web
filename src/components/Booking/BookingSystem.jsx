'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { Calendar as CalendarIcon, Clock, User, Phone, CheckCircle2, AlertCircle, Loader2, Disc, ArrowRight, Mail } from 'lucide-react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const tables = Array.from({ length: 8 }, (_, i) => i + 1);
const timeSlots = [
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '12:00 PM - 01:00 PM',
    '01:00 PM - 02:00 PM',
    '02:00 PM - 03:00 PM',
    '03:00 PM - 04:00 PM',
    '04:00 PM - 05:00 PM',
    '05:00 PM - 06:00 PM',
    '06:00 PM - 07:00 PM',
    '07:00 PM - 08:00 PM',
    '08:00 PM - 09:00 PM',
    '09:00 PM - 10:00 PM',
];

const BookingSystem = () => {
    const [selectedTable, setSelectedTable] = useState(null);
    const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [selectedSlot, setSelectedSlot] = useState('');
    const [formData, setFormData] = useState({ name: '', contact: '', email: '' });
    const [loading, setLoading] = useState(false);
    const [showCalendar, setShowCalendar] = useState(false);
    const [calendarDate, setCalendarDate] = useState(new Date());
    const calendarRef = useRef(null);
    const [bookings, setBookings] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchBookings();
        const interval = setInterval(fetchBookings, 10000); // Polling every 10s
        return () => clearInterval(interval);
    }, [selectedDate]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (calendarRef.current && !calendarRef.current.contains(event.target)) {
                setShowCalendar(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const fetchBookings = async () => {
        try {
            const res = await fetch(`/api/bookings?date=${selectedDate}`);
            const data = await res.json();
            if (data.success) {
                setBookings(data.data);
            }
        } catch (err) {
            console.error('Failed to fetch bookings');
        }
    };

    const getTableStatus = (tableNum) => {
        const booking = bookings.find(
            (b) => b.tableNumber === tableNum && b.timeSlot === selectedSlot
        );
        if (!booking) return 'Free';
        return booking.status;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedTable || !selectedSlot || !formData.name || !formData.contact || !formData.email) {
            toast.error('Please fill all fields');
            return;
        }

        setIsSubmitting(true);
        try {
            const res = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    tableNumber: selectedTable,
                    date: selectedDate,
                    timeSlot: selectedSlot,
                    name: formData.name,
                    contactNumber: formData.contact,
                    email: formData.email,
                }),
            });
            const data = await res.json();
            if (data.success) {
                if (data.type === 'waiting') {
                    toast.success('Successfully added to the waiting list');
                } else {
                    toast.success('Table booked successfully!');
                }
                fetchBookings();
                setFormData({ name: '', contact: '', email: '' });
                setSelectedTable(null);
                setSelectedSlot('');
            } else {
                toast.error(data.error || 'Booking failed');
            }
        } catch (err) {
            toast.error('Connection error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto py-12 px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Step 1 & 2: Selection */}
                <div className="lg:col-span-2 space-y-12">
                    {/* Date Picker */}
                    <section className="strive-card p-10">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h3 className="text-3xl font-black text-foreground">Select Date</h3>
                                <p className="text-foreground/40 text-sm">Choose when you'd like to play</p>
                            </div>
                            <div className="relative" ref={calendarRef}>
                                <button
                                    onClick={() => setShowCalendar(!showCalendar)}
                                    className="bg-primary/20 p-4 rounded-3xl hover:bg-primary/30 transition-all cursor-pointer group"
                                    title="Open Calendar"
                                >
                                    <CalendarIcon className="text-primary-dark group-hover:scale-110 transition-transform" size={28} />
                                </button>

                                <AnimatePresence>
                                    {showCalendar && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                            className="absolute right-0 top-full mt-4 w-[320px] strive-card p-6 z-[100] shadow-2xl bg-white"
                                        >
                                            <div className="flex justify-between items-center mb-6">
                                                <button
                                                    onClick={() => setCalendarDate(subMonths(calendarDate, 1))}
                                                    className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                                                >
                                                    <ChevronLeft size={20} />
                                                </button>
                                                <h4 className="font-black tracking-tight">
                                                    {format(calendarDate, 'MMMM yyyy')}
                                                </h4>
                                                <button
                                                    onClick={() => setCalendarDate(addMonths(calendarDate, 1))}
                                                    className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                                                >
                                                    <ChevronRight size={20} />
                                                </button>
                                            </div>

                                            <div className="grid grid-cols-7 gap-1 mb-2">
                                                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                                                    <div key={day} className="text-[10px] font-black uppercase tracking-widest text-center opacity-40">
                                                        {day}
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="grid grid-cols-7 gap-1">
                                                {(() => {
                                                    const start = startOfWeek(startOfMonth(calendarDate));
                                                    const end = endOfWeek(endOfMonth(calendarDate));
                                                    const days = eachDayOfInterval({ start, end });

                                                    return days.map((day, i) => {
                                                        const isSelected = isSameDay(day, new Date(selectedDate));
                                                        const isCurrentMonth = isSameMonth(day, calendarDate);
                                                        const isPast = day < new Date(new Date().setHours(0, 0, 0, 0));

                                                        return (
                                                            <button
                                                                key={i}
                                                                disabled={isPast}
                                                                onClick={() => {
                                                                    setSelectedDate(format(day, 'yyyy-MM-dd'));
                                                                    setShowCalendar(false);
                                                                }}
                                                                className={`
                                                                    aspect-square text-xs font-bold rounded-xl flex items-center justify-center transition-all
                                                                    ${!isCurrentMonth ? 'opacity-20' : ''}
                                                                    ${isSelected ? 'bg-primary text-black shadow-lg scale-110' : 'hover:bg-gray-100'}
                                                                    ${isPast ? 'cursor-not-allowed opacity-10' : 'cursor-pointer'}
                                                                `}
                                                            >
                                                                {format(day, 'd')}
                                                            </button>
                                                        );
                                                    });
                                                })()}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide">
                            {Array.from({ length: 7 }, (_, i) => {
                                const date = new Date();
                                date.setDate(date.getDate() + i);
                                const formatted = format(date, 'yyyy-MM-dd');
                                const isSelected = selectedDate === formatted;
                                return (
                                    <button
                                        key={formatted}
                                        onClick={() => setSelectedDate(formatted)}
                                        className={`flex-shrink-0 w-28 h-28 rounded-[2.5rem] flex flex-col items-center justify-center transition-all relative ${isSelected ? 'bg-primary text-black scale-105 shadow-xl shadow-primary/20' : 'bg-gray-50 text-foreground/20 hover:bg-gray-100 hover:scale-105'
                                            }`}
                                    >
                                        {isSelected && (
                                            <motion.div
                                                layoutId="selected-dot"
                                                className="absolute top-4 w-1.5 h-1.5 bg-black rounded-full"
                                            />
                                        )}
                                        <span className={`text-[10px] font-black uppercase tracking-widest mb-1 ${isSelected ? 'opacity-40' : 'opacity-100'}`}>{format(date, 'EEE')}</span>
                                        <span className="text-4xl font-black">{format(date, 'd')}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    {/* Time Slots */}
                    <section className="strive-card p-10">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h3 className="text-3xl font-black text-foreground">Time Slot</h3>
                                <p className="text-foreground/40 text-sm">Choose your preferred duration</p>
                            </div>
                            <div className="bg-primary/20 p-4 rounded-3xl">
                                <Clock className="text-primary-dark" size={28} />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {timeSlots.map((slot) => {
                                const isSelected = selectedSlot === slot;
                                return (
                                    <button
                                        key={slot}
                                        onClick={() => setSelectedSlot(slot)}
                                        className={`p-6 rounded-2xl border transition-all text-left flex items-center justify-between group ${isSelected
                                            ? 'border-primary bg-primary/5 ring-2 ring-primary/20 shadow-lg'
                                            : 'border-black/5 bg-gray-50 hover:border-primary/50 hover:bg-white'
                                            }`}
                                    >
                                        <span className={`font-black tracking-tight transition-colors ${isSelected ? 'text-foreground' : 'text-foreground/60'}`}>
                                            {slot}
                                        </span>
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'border-primary bg-primary' : 'border-black/10'}`}>
                                            {isSelected && <div className="w-2 h-2 rounded-full bg-black" />}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    {/* Table Grid */}
                    <section className="strive-card p-10">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h3 className="text-3xl font-black text-foreground">Available Tables</h3>
                                <p className="text-foreground/40 text-sm">Choose your favorite table</p>
                            </div>
                            <div className="bg-primary/20 p-4 rounded-3xl">
                                <Disc className="text-primary-dark" size={28} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {tables.map((num) => {
                                const status = selectedSlot ? getTableStatus(num) : 'Free';
                                const isSelected = selectedTable === num;
                                return (
                                    <motion.button
                                        key={num}
                                        whileHover={{ scale: (status !== 'Occupied' && status !== 'Confirmed') ? 1.05 : 1 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => (status !== 'Occupied' && status !== 'Confirmed') && setSelectedTable(num)}
                                        disabled={status === 'Occupied' || status === 'Confirmed'}
                                        className={`aspect-square rounded-[2rem] border-2 flex flex-col items-center justify-center p-6 transition-all relative ${isSelected
                                            ? 'border-primary bg-primary/10 ring-4 ring-primary/5'
                                            : (status === 'Occupied' || status === 'Confirmed')
                                                ? 'border-gray-200 bg-gray-100 cursor-not-allowed opacity-50'
                                                : status === 'Waiting'
                                                    ? 'border-orange-200 bg-orange-50'
                                                    : 'border-black/5 bg-gray-50 hover:bg-white hover:border-primary/20'
                                            }`}
                                    >
                                        <div className="text-5xl font-black mb-3 text-foreground">{num}</div>
                                        <div className={`text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter ${(status === 'Occupied' || status === 'Confirmed') ? 'bg-gray-200 text-gray-500' :
                                            status === 'Waiting' ? 'bg-orange-200 text-orange-600' :
                                                'bg-primary text-black'
                                            }`}>
                                            {(status === 'Occupied' || status === 'Confirmed') ? 'Occupied' : status}
                                        </div>
                                        {isSelected && (
                                            <div className="absolute -top-3 -right-3 bg-black text-white p-2 rounded-full shadow-lg">
                                                <CheckCircle2 size={16} />
                                            </div>
                                        )}
                                    </motion.button>
                                );
                            })}
                        </div>
                    </section>
                </div>

                {/* Sidebar: Form & Summary */}
                <div className="space-y-8">
                    <section className="strive-card p-10 sticky top-32">
                        <h3 className="text-2xl font-black mb-10 uppercase tracking-tighter text-foreground">Review Booking</h3>

                        <div className="space-y-4 mb-10">
                            {[
                                { label: 'Selected Table', value: selectedTable ? `Table ${selectedTable}` : 'Not selected', icon: Disc },
                                { label: 'Date', value: selectedDate, icon: CalendarIcon },
                                { label: 'Time', value: selectedSlot || 'Not selected', icon: Clock },
                                { label: 'Email', value: formData.email || 'Not provided', icon: Mail }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-black/5">
                                    <div className="bg-white p-2 rounded-xl shadow-sm">
                                        <item.icon size={18} className="text-primary-dark" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40">{item.label}</p>
                                        <p className="font-bold text-foreground">{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-[12px] font-black text-foreground/40 uppercase tracking-widest pl-2">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-gray-50 border border-black/5 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[12px] font-black text-foreground/40 uppercase tracking-widest pl-2">Contact Number</label>
                                    <input
                                        type="tel"
                                        required
                                        placeholder="Enter your phone"
                                        value={formData.contact}
                                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                                        className="w-full bg-gray-50 border border-black/5 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[12px] font-black text-foreground/40 uppercase tracking-widest pl-2">Email ID</label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-gray-50 border border-black/5 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting || !selectedTable || !selectedSlot}
                                className="w-full strive-button text-lg py-5 shadow-2xl disabled:opacity-30 disabled:grayscale transition-all"
                            >
                                {isSubmitting ? <Loader2 className="animate-spin" /> : (
                                    <>
                                        Confirm Booking
                                        <ArrowRight size={20} />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="mt-8 flex items-start gap-3 text-xs bg-orange-50 p-6 rounded-3xl border border-orange-100 text-orange-800">
                            <AlertCircle size={18} className="flex-shrink-0" />
                            <p className="font-medium leading-relaxed">Waitlist: If the table is already occupied, you will be placed in a queue and notified if it becomes available.</p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default BookingSystem;
