import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Registration from '@/models/Registration';

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const { name, age, email, phone, category, experience, expectations } = body;

    // Validate required fields
    if (!name || !age || !email || !phone || !category || !experience || !expectations) {
      return NextResponse.json(
        { message: 'All fields are required' },
        { status: 400 }
      );
    }

    // Create new registration
    const registration = new Registration({
      name,
      age: parseInt(age),
      email,
      phone,
      category,
      experience,
      expectations,
    });

    await registration.save();

    return NextResponse.json(
      { message: 'Registration created successfully', registration },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Registration error:', error);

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
        { message: 'A registration with this email already exists' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
