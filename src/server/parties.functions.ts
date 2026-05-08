import { createServerFn } from '@tanstack/react-start';
import { db } from '../../db/index.js';
import { parties, bookings, experiences } from '../../db/schema.js';
import { desc, eq } from 'drizzle-orm';
import { z } from 'zod';

// We'll run a quick check here to seed 4 initial parties if none exist
const seedInitialParties = async () => {
  const existing = await db.select().from(parties).limit(1);
  if (existing.length === 0) {
    await db.insert(parties).values([
      {
        title: 'Summer Neon Bash',
        description: 'Get ready to glow! The ultimate neon party experience with top DJs.',
        date: new Date('2026-06-15T22:00:00Z'),
        price: 45,
        imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2874&auto=format&fit=crop',
      },
      {
        title: 'Miami Nights Vibe',
        description: 'Exclusive VIP experience with champagne showers and tropical beats.',
        date: new Date('2026-07-04T20:00:00Z'),
        price: 75,
        imageUrl: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=2940&auto=format&fit=crop',
      },
      {
        title: 'Underground Techno Fest',
        description: 'Deep bass and lasers. An industrial rave experience you won\'t forget.',
        date: new Date('2026-07-20T23:00:00Z'),
        price: 30,
        imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2940&auto=format&fit=crop',
      },
      {
        title: 'JR\'s Official Birthday Bash',
        description: 'The CEO JR\'s exclusive birthday event. Star-studded guest list and premium open bar.',
        date: new Date('2026-08-10T21:00:00Z'),
        price: 100,
        imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2940&auto=format&fit=crop',
      }
    ]);
  }
};

export const getParties = createServerFn().handler(async () => {
  await seedInitialParties();
  return db.select().from(parties).orderBy(parties.date);
});

export const getParty = createServerFn({ method: 'GET' })
  .inputValidator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    const p = await db.select().from(parties).where(eq(parties.id, data.id));
    return p[0] || null;
  });

export const bookParty = createServerFn({ method: 'POST' })
  .inputValidator(z.object({ partyId: z.number(), name: z.string(), email: z.string().email() }))
  .handler(async ({ data }) => {
    const booking = await db.insert(bookings).values({
      partyId: data.partyId,
      name: data.name,
      email: data.email,
    }).returning();
    return booking[0];
  });

export const getExperiences = createServerFn({ method: 'GET' })
  .inputValidator((data: { partyId: number }) => data)
  .handler(async ({ data }) => {
    return db.select().from(experiences).where(eq(experiences.partyId, data.partyId)).orderBy(desc(experiences.createdAt));
  });

export const addExperience = createServerFn({ method: 'POST' })
  .inputValidator(z.object({
    partyId: z.number(),
    userName: z.string(),
    content: z.string(),
    mediaUrl: z.string().optional(),
    mediaType: z.string().optional(),
  }))
  .handler(async ({ data }) => {
    const exp = await db.insert(experiences).values({
      partyId: data.partyId,
      userName: data.userName,
      content: data.content,
      mediaUrl: data.mediaUrl,
      mediaType: data.mediaType,
    }).returning();
    return exp[0];
  });
