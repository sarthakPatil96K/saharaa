import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { topic, urgency, description, languagePreference } = await request.json();

    // Create a demo user for testing
    let demoUser = await prisma.user.findUnique({
      where: { email: 'demo-student@college.edu' }
    });

    if (!demoUser) {
      demoUser = await prisma.user.create({
        data: {
          email: 'demo-student@college.edu',
          name: 'Demo Student',
          role: 'STUDENT'
        }
      });
    }

    // Create support request
    const supportRequest = await prisma.supportRequest.create({
      data: {
        userId: demoUser.id,
        status: 'PENDING'
      }
    });

    return NextResponse.json({
      success: true,
      requestId: supportRequest.id,
      message: 'Support request submitted successfully. A volunteer will contact you soon.'
    });
  } catch (error) {
    console.error('Error creating support request:', error);
    return NextResponse.json(
      { error: 'Failed to create support request' },
      { status: 500 }
    );
  }
}