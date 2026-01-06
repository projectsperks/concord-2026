import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import SponsorshipInquiry from '@/models/SponsorshipInquiry';

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const { companyName, contactPerson, email, phone, sponsorshipTier, message } = body;

    // Validate required fields
    if (!companyName || !contactPerson || !email || !phone || !sponsorshipTier || !message) {
      return NextResponse.json(
        { message: 'All fields are required' },
        { status: 400 }
      );
    }

    // Create new sponsorship inquiry
    const inquiry = new SponsorshipInquiry({
      companyName,
      contactPerson,
      email,
      phone,
      sponsorshipTier,
      message,
    });

    await inquiry.save();

    return NextResponse.json(
      { message: 'Sponsorship inquiry created successfully', inquiry },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Sponsorship inquiry error:', error);

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors as any).map((err: any) => err.message);
      return NextResponse.json(
        { message: messages.join(', ') },
        { status: 400 }
      );
    }

    // Handle duplicate key errors
    if (error.code === 11000) {
      return NextResponse.json(
        { message: 'A sponsorship inquiry with this email already exists' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
