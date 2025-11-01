// Referencing integration: blueprint:javascript_log_in_with_replit
import {
  users,
  appointments,
  medicalRecords,
  chatConversations,
  chatMessages,
  doctorAvailability,
  type User,
  type UpsertUser,
  type Appointment,
  type InsertAppointment,
  type MedicalRecord,
  type InsertMedicalRecord,
  type ChatConversation,
  type InsertChatConversation,
  type ChatMessage,
  type InsertChatMessage,
  type DoctorAvailability,
  type InsertDoctorAvailability,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, or, desc, gte, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserRole(id: string, role: string, specialization?: string): Promise<User>;
  getUsersByRole(role: string): Promise<User[]>;
  
  // Appointment operations
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  getAppointment(id: string): Promise<Appointment | undefined>;
  getUserAppointments(userId: string, userRole: string): Promise<Appointment[]>;
  getUpcomingAppointments(userId: string, userRole: string): Promise<Appointment[]>;
  updateAppointmentStatus(id: string, status: string): Promise<Appointment>;
  
  // Medical records operations
  createMedicalRecord(record: InsertMedicalRecord): Promise<MedicalRecord>;
  getPatientRecords(patientId: string): Promise<MedicalRecord[]>;
  getMedicalRecord(id: string): Promise<MedicalRecord | undefined>;
  
  // Chat operations
  getOrCreateConversation(patientId: string, doctorId: string): Promise<ChatConversation>;
  getConversationMessages(conversationId: string): Promise<ChatMessage[]>;
  createMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getUserConversations(userId: string, userRole: string): Promise<ChatConversation[]>;
  markMessagesAsRead(conversationId: string, userId: string): Promise<void>;
  
  // Doctor availability operations
  setDoctorAvailability(availability: InsertDoctorAvailability): Promise<DoctorAvailability>;
  getDoctorAvailability(doctorId: string): Promise<DoctorAvailability[]>;
  
  // Statistics
  getAdminStats(): Promise<any>;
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

  async updateUserRole(id: string, role: string, specialization?: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ role, specialization, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async getUsersByRole(role: string): Promise<User[]> {
    return await db.select().from(users).where(eq(users.role, role));
  }

  // Appointment operations
  async createAppointment(appointmentData: InsertAppointment): Promise<Appointment> {
    const [appointment] = await db
      .insert(appointments)
      .values(appointmentData)
      .returning();
    return appointment;
  }

  async getAppointment(id: string): Promise<Appointment | undefined> {
    const [appointment] = await db
      .select()
      .from(appointments)
      .where(eq(appointments.id, id));
    return appointment;
  }

  async getUserAppointments(userId: string, userRole: string): Promise<Appointment[]> {
    const condition = userRole === "doctor"
      ? eq(appointments.doctorId, userId)
      : eq(appointments.patientId, userId);

    return await db
      .select()
      .from(appointments)
      .where(condition)
      .orderBy(desc(appointments.dateTime));
  }

  async getUpcomingAppointments(userId: string, userRole: string): Promise<Appointment[]> {
    const now = new Date();
    const condition = userRole === "doctor"
      ? and(eq(appointments.doctorId, userId), gte(appointments.dateTime, now))
      : and(eq(appointments.patientId, userId), gte(appointments.dateTime, now));

    return await db
      .select()
      .from(appointments)
      .where(condition)
      .orderBy(appointments.dateTime);
  }

  async updateAppointmentStatus(id: string, status: string): Promise<Appointment> {
    const [appointment] = await db
      .update(appointments)
      .set({ status, updatedAt: new Date() })
      .where(eq(appointments.id, id))
      .returning();
    return appointment;
  }

  // Medical records operations
  async createMedicalRecord(recordData: InsertMedicalRecord): Promise<MedicalRecord> {
    const [record] = await db
      .insert(medicalRecords)
      .values(recordData)
      .returning();
    return record;
  }

  async getPatientRecords(patientId: string): Promise<MedicalRecord[]> {
    return await db
      .select()
      .from(medicalRecords)
      .where(eq(medicalRecords.patientId, patientId))
      .orderBy(desc(medicalRecords.createdAt));
  }

  async getMedicalRecord(id: string): Promise<MedicalRecord | undefined> {
    const [record] = await db
      .select()
      .from(medicalRecords)
      .where(eq(medicalRecords.id, id));
    return record;
  }

  // Chat operations
  async getOrCreateConversation(patientId: string, doctorId: string): Promise<ChatConversation> {
    const [existing] = await db
      .select()
      .from(chatConversations)
      .where(
        and(
          eq(chatConversations.patientId, patientId),
          eq(chatConversations.doctorId, doctorId)
        )
      );

    if (existing) {
      return existing;
    }

    const [conversation] = await db
      .insert(chatConversations)
      .values({ patientId, doctorId })
      .returning();
    return conversation;
  }

  async getConversationMessages(conversationId: string): Promise<ChatMessage[]> {
    return await db
      .select()
      .from(chatMessages)
      .where(eq(chatMessages.conversationId, conversationId))
      .orderBy(chatMessages.createdAt);
  }

  async createMessage(messageData: InsertChatMessage): Promise<ChatMessage> {
    const [message] = await db
      .insert(chatMessages)
      .values(messageData)
      .returning();

    // Update conversation last message timestamp
    await db
      .update(chatConversations)
      .set({ lastMessageAt: new Date() })
      .where(eq(chatConversations.id, messageData.conversationId));

    return message;
  }

  async getUserConversations(userId: string, userRole: string): Promise<ChatConversation[]> {
    const condition = userRole === "doctor"
      ? eq(chatConversations.doctorId, userId)
      : eq(chatConversations.patientId, userId);

    return await db
      .select()
      .from(chatConversations)
      .where(condition)
      .orderBy(desc(chatConversations.lastMessageAt));
  }

  async markMessagesAsRead(conversationId: string, userId: string): Promise<void> {
    await db
      .update(chatMessages)
      .set({ read: true })
      .where(
        and(
          eq(chatMessages.conversationId, conversationId),
          sql`${chatMessages.senderId} != ${userId}`
        )
      );
  }

  // Doctor availability operations
  async setDoctorAvailability(availabilityData: InsertDoctorAvailability): Promise<DoctorAvailability> {
    const [availability] = await db
      .insert(doctorAvailability)
      .values(availabilityData)
      .returning();
    return availability;
  }

  async getDoctorAvailability(doctorId: string): Promise<DoctorAvailability[]> {
    return await db
      .select()
      .from(doctorAvailability)
      .where(eq(doctorAvailability.doctorId, doctorId))
      .orderBy(doctorAvailability.dayOfWeek);
  }

  // Statistics for admin
  async getAdminStats(): Promise<any> {
    const [userStats] = await db
      .select({
        totalUsers: sql<number>`count(*)::int`,
        totalDoctors: sql<number>`count(*) filter (where role = 'doctor')::int`,
        totalPatients: sql<number>`count(*) filter (where role = 'patient')::int`,
      })
      .from(users);

    const [appointmentStats] = await db
      .select({
        totalAppointments: sql<number>`count(*)::int`,
        pendingAppointments: sql<number>`count(*) filter (where status = 'pending')::int`,
        confirmedAppointments: sql<number>`count(*) filter (where status = 'confirmed')::int`,
        completedAppointments: sql<number>`count(*) filter (where status = 'completed')::int`,
      })
      .from(appointments);

    return {
      ...userStats,
      ...appointmentStats,
    };
  }
}

export const storage = new DatabaseStorage();
