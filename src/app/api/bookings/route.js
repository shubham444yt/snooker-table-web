import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/mongodb';
import Booking from '../../../../models/Booking';

export async function GET(request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(request.url);
        const date = searchParams.get('date');

        const query = date ? { date } : {};
        const bookings = await Booking.find(query).sort({ createdAt: -1 });

        return NextResponse.json({ success: true, data: bookings });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}

export async function POST(request) {
    try {
        await dbConnect();
        const body = await request.json();

        // Check if table is already booked for this time
        const existing = await Booking.findOne({
            tableNumber: body.tableNumber,
            date: body.date,
            timeSlot: body.timeSlot,
            status: 'Confirmed'
        });

        if (existing) {
            // If already booked, place in Waiting queue
            const booking = await Booking.create({ ...body, status: 'Waiting' });
            return NextResponse.json({ success: true, data: booking, type: 'waiting' });
        }

        const booking = await Booking.create({ ...body, status: 'Confirmed' });
        return NextResponse.json({ success: true, data: booking, type: 'confirmed' });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}
