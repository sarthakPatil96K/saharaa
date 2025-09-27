import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Define types for the response data
interface SupporterSpecialty {
  name: string;
}

interface SupporterLanguage {
  name: string;
}

interface SupporterUser {
  name: string;
  email: string;
}

interface DatabaseSupporter {
  id: string;
  user: SupporterUser;
  bio: string | null;
  rating: number;
  reviewCount: number;
  isOnline: boolean;
  isAvailable: boolean;
  completedSessions: number;
  specialties: SupporterSpecialty[];
  languages: SupporterLanguage[];
}

interface TransformedSupporter {
  id: string;
  user: SupporterUser;
  bio: string;
  specialties: string[];
  languages: string[];
  rating: number;
  reviewCount: number;
  isOnline: boolean;
  isAvailable: boolean;
  completedSessions: number;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const topic = searchParams.get('topic');

    // Build where clause for topic filtering
    const whereClause: any = {
      isCertified: true,
      isAvailable: true
    };

    if (topic) {
      whereClause.specialties = {
        some: {
          name: {
            contains: topic,
            mode: 'insensitive'
          }
        }
      };
    }

    // Get available supporters with their specialties and languages
    const supporters = await prisma.peerSupporter.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        },
        specialties: {
          select: {
            name: true
          }
        },
        languages: {
          select: {
            name: true
          }
        }
      },
      orderBy: [
        { isOnline: 'desc' },
        { rating: 'desc' }
      ]
    });

    // Transform the data for the frontend with proper typing
    const transformedSupporters: TransformedSupporter[] = supporters.map((supporter: DatabaseSupporter) => ({
      id: supporter.id,
      user: supporter.user,
      bio: supporter.bio || 'Certified peer supporter',
      specialties: supporter.specialties.map((s: SupporterSpecialty) => s.name),
      languages: supporter.languages.map((l: SupporterLanguage) => l.name),
      rating: supporter.rating,
      reviewCount: supporter.reviewCount,
      isOnline: supporter.isOnline,
      isAvailable: supporter.isAvailable,
      completedSessions: supporter.completedSessions
    }));

    return NextResponse.json({ supporters: transformedSupporters });
  } catch (error) {
    console.error('Error fetching supporters:', error);
    return NextResponse.json(
      { error: 'Failed to fetch supporters' },
      { status: 500 }
    );
  }
}