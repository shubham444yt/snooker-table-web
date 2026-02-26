import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema({
    tableNumber: {
        type: Number,
        required: [true, 'Table number is required'],
    },
    date: {
        type: String,
        required: [true, 'Date is required'],
    },
    timeSlot: {
        type: String,
        required: [true, 'Time slot is required'],
    },
    name: {
        type: String,
        required: [true, 'Name is required'],
    },
    contactNumber: {
        type: String,
        required: [true, 'Contact number is required'],
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
    },
    status: {
        type: String,
        enum: ['Free', 'Occupied', 'Waiting', 'Confirmed'],
        default: 'Confirmed',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.Booking || mongoose.model('Booking', BookingSchema);
