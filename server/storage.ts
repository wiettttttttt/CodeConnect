import {
  users,
  applications,
  jobs,
  events,
  eventAttendees,
  galleryImages,
  type User,
  type UpsertUser,
  type InsertApplication,
  type Application,
  type InsertJob,
  type Job,
  type InsertEvent,
  type Event,
  type EventAttendee,
  type InsertGalleryImage,
  type GalleryImage,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql, count } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  getUserStats(id: string): Promise<{
    totalDeliveries: number;
    totalEarnings: number;
    onTimeRate: number;
  }>;

  // Application operations
  createApplication(application: InsertApplication): Promise<Application>;
  getApplications(status?: string): Promise<Application[]>;
  updateApplicationStatus(id: string, status: string): Promise<void>;

  // Job operations
  createJob(job: InsertJob): Promise<Job>;
  getJobs(status?: string): Promise<Job[]>;
  assignJob(jobId: string, driverId: string): Promise<void>;
  completeJob(jobId: string): Promise<void>;
  getDriverJobs(driverId: string): Promise<Job[]>;
  getTopDrivers(limit?: number): Promise<User[]>;

  // Event operations
  createEvent(event: InsertEvent): Promise<Event>;
  getEvents(): Promise<Event[]>;
  joinEvent(eventId: string, userId: string): Promise<void>;
  getEventAttendees(eventId: string): Promise<EventAttendee[]>;

  // Gallery operations
  createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage>;
  getGalleryImages(approved?: boolean): Promise<GalleryImage[]>;
  approveGalleryImage(id: string): Promise<void>;

  // Stats operations
  getCompanyStats(): Promise<{
    totalDrivers: number;
    totalDeliveries: number;
    totalDistance: number;
    totalEvents: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getUserStats(id: string): Promise<{
    totalDeliveries: number;
    totalEarnings: number;
    onTimeRate: number;
  }> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return {
      totalDeliveries: user?.totalDeliveries || 0,
      totalEarnings: user?.totalEarnings || 0,
      onTimeRate: user?.onTimeRate || 100,
    };
  }

  // Application operations
  async createApplication(application: InsertApplication): Promise<Application> {
    const [newApplication] = await db
      .insert(applications)
      .values(application)
      .returning();
    return newApplication;
  }

  async getApplications(status?: string): Promise<Application[]> {
    if (status) {
      return db.select().from(applications).where(eq(applications.status, status));
    }
    return db.select().from(applications).orderBy(desc(applications.createdAt));
  }

  async updateApplicationStatus(id: string, status: string): Promise<void> {
    await db
      .update(applications)
      .set({ status })
      .where(eq(applications.id, id));
  }

  // Job operations
  async createJob(job: InsertJob): Promise<Job> {
    const [newJob] = await db.insert(jobs).values(job).returning();
    return newJob;
  }

  async getJobs(status?: string): Promise<Job[]> {
    if (status) {
      return db.select().from(jobs).where(eq(jobs.status, status));
    }
    return db.select().from(jobs).orderBy(desc(jobs.createdAt));
  }

  async assignJob(jobId: string, driverId: string): Promise<void> {
    await db
      .update(jobs)
      .set({ driverId, status: "assigned" })
      .where(eq(jobs.id, jobId));
  }

  async completeJob(jobId: string): Promise<void> {
    await db
      .update(jobs)
      .set({ status: "completed", completedAt: new Date() })
      .where(eq(jobs.id, jobId));
  }

  async getDriverJobs(driverId: string): Promise<Job[]> {
    return db.select().from(jobs).where(eq(jobs.driverId, driverId));
  }

  async getTopDrivers(limit: number = 10): Promise<User[]> {
    return db
      .select()
      .from(users)
      .where(eq(users.isApproved, true))
      .orderBy(desc(users.totalEarnings))
      .limit(limit);
  }

  // Event operations
  async createEvent(event: InsertEvent): Promise<Event> {
    const [newEvent] = await db.insert(events).values(event).returning();
    return newEvent;
  }

  async getEvents(): Promise<Event[]> {
    return db.select().from(events).orderBy(desc(events.eventDate));
  }

  async joinEvent(eventId: string, userId: string): Promise<void> {
    await db.insert(eventAttendees).values({ eventId, userId });
    // Update attendee count
    await db
      .update(events)
      .set({
        attendeeCount: sql`${events.attendeeCount} + 1`,
      })
      .where(eq(events.id, eventId));
  }

  async getEventAttendees(eventId: string): Promise<EventAttendee[]> {
    return db.select().from(eventAttendees).where(eq(eventAttendees.eventId, eventId));
  }

  // Gallery operations
  async createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage> {
    const [newImage] = await db.insert(galleryImages).values(image).returning();
    return newImage;
  }

  async getGalleryImages(approved?: boolean): Promise<GalleryImage[]> {
    if (approved !== undefined) {
      return db
        .select()
        .from(galleryImages)
        .where(eq(galleryImages.approved, approved))
        .orderBy(desc(galleryImages.createdAt));
    }
    return db.select().from(galleryImages).orderBy(desc(galleryImages.createdAt));
  }

  async approveGalleryImage(id: string): Promise<void> {
    await db
      .update(galleryImages)
      .set({ approved: true })
      .where(eq(galleryImages.id, id));
  }

  // Stats operations
  async getCompanyStats(): Promise<{
    totalDrivers: number;
    totalDeliveries: number;
    totalDistance: number;
    totalEvents: number;
  }> {
    const [driversCount] = await db
      .select({ count: count() })
      .from(users)
      .where(eq(users.isApproved, true));

    const [deliveriesCount] = await db
      .select({ count: count() })
      .from(jobs)
      .where(eq(jobs.status, "completed"));

    const [eventsCount] = await db.select({ count: count() }).from(events);

    return {
      totalDrivers: driversCount.count,
      totalDeliveries: deliveriesCount.count,
      totalDistance: 2400000, // Mock data for total distance
      totalEvents: eventsCount.count,
    };
  }
}

export const storage = new DatabaseStorage();
