// scripts/seed-peer-supporters.ts
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding peer supporters...')

  // Create sample peer supporters
  const supporters = [
    {
      name: 'Priya Sharma',
      email: 'priya.sharma@college.edu',
      bio: 'Psychology major with training in active listening and crisis intervention.',
      specialties: ['Academic Stress', 'Anxiety', 'Time Management'],
      languages: ['English', 'Hindi'],
      isOnline: true,
      isAvailable: true,
      rating: 4.8,
      reviewCount: 23
    },
    {
      name: 'Rahul Kumar',
      email: 'rahul.kumar@college.edu', 
      bio: 'Engineering student who understands technical course pressure.',
      specialties: ['Career Concerns', 'Academic Stress', 'Relationship Issues'],
      languages: ['English', 'Hindi'],
      isOnline: true,
      isAvailable: true,
      rating: 4.9,
      reviewCount: 31
    },
    {
      name: 'Ananya Patel',
      email: 'ananya.patel@college.edu',
      bio: 'Medical student with mental health first aid certification.',
      specialties: ['Depression', 'Anxiety', 'Sleep Issues'],
      languages: ['English', 'Hindi', 'Gujarati'],
      isOnline: false,
      isAvailable: true,
      rating: 4.7,
      reviewCount: 18
    }
  ]

  for (const supporterData of supporters) {
    // Check if user already exists
    let user = await prisma.user.findUnique({
      where: { email: supporterData.email }
    })

    if (!user) {
      user = await prisma.user.create({
        data: {
          email: supporterData.email,
          name: supporterData.name,
          role: 'PEER_SUPPORTER'
        }
      })
      console.log(`✅ Created user: ${supporterData.name}`)
    }

    // Create or update peer supporter profile
    const supporter = await prisma.peerSupporter.upsert({
      where: { userId: user.id },
      update: {
        bio: supporterData.bio,
        isOnline: supporterData.isOnline,
        isAvailable: supporterData.isAvailable,
        rating: supporterData.rating,
        reviewCount: supporterData.reviewCount,
        isCertified: true,
        trainingCompleted: true,
        certificationDate: new Date()
      },
      create: {
        userId: user.id,
        bio: supporterData.bio,
        isOnline: supporterData.isOnline,
        isAvailable: supporterData.isAvailable,
        rating: supporterData.rating,
        reviewCount: supporterData.reviewCount,
        isCertified: true,
        trainingCompleted: true,
        certificationDate: new Date(),
        completedSessions: Math.floor(Math.random() * 50) + 10,
        totalHours: Math.floor(Math.random() * 100) + 20
      }
    })

    // Add specialties
    for (const specialty of supporterData.specialties) {
      await prisma.peerSupporterSpecialty.upsert({
        where: {
          supporterId_name: {
            supporterId: supporter.id,
            name: specialty
          }
        },
        update: { name: specialty },
        create: {
          name: specialty,
          supporterId: supporter.id
        }
      })
    }

    // Add languages
    for (const language of supporterData.languages) {
      await prisma.peerSupporterLanguage.upsert({
        where: {
          supporterId_name: {
            supporterId: supporter.id,
            name: language
          }
        },
        update: { name: language },
        create: {
          name: language,
          supporterId: supporter.id
        }
      })
    }

    console.log(`✅ Created supporter profile for: ${supporterData.name}`)
  }

  console.log('🎉 Seeding completed!')
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })