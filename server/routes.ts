// Referencing integration: blueprint:javascript_log_in_with_replit
// Referencing integration: blueprint:javascript_websocket
import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import {
  insertAppointmentSchema,
  insertMedicalRecordSchema,
  insertChatMessageSchema,
  insertDoctorAvailabilitySchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication
  await setupAuth(app);

  // Auth routes
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Update user role (for onboarding)
  app.post("/api/users/role", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { role, specialization } = req.body;
      const user = await storage.updateUserRole(userId, role, specialization);
      res.json(user);
    } catch (error) {
      console.error("Error updating user role:", error);
      res.status(500).json({ message: "Failed to update user role" });
    }
  });

  // Get users by role (admin only - simplified for MVP)
  app.get("/api/users/role/:role", isAuthenticated, async (req, res) => {
    try {
      const { role } = req.params;
      const users = await storage.getUsersByRole(role);
      res.json(users);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  // Appointment routes
  app.post("/api/appointments", isAuthenticated, async (req: any, res) => {
    try {
      const data = insertAppointmentSchema.parse(req.body);
      const appointment = await storage.createAppointment(data);
      res.json(appointment);
    } catch (error: any) {
      console.error("Error creating appointment:", error);
      res.status(400).json({ message: error.message || "Failed to create appointment" });
    }
  });

  app.get("/api/appointments", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const appointments = await storage.getUserAppointments(userId, user!.role);
      
      // Fetch related user data
      const appointmentsWithUsers = await Promise.all(
        appointments.map(async (apt) => {
          const patient = await storage.getUser(apt.patientId);
          const doctor = await storage.getUser(apt.doctorId);
          return { ...apt, patient, doctor };
        })
      );
      
      res.json(appointmentsWithUsers);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      res.status(500).json({ message: "Failed to fetch appointments" });
    }
  });

  app.get("/api/appointments/upcoming", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const appointments = await storage.getUpcomingAppointments(userId, user!.role);
      
      const appointmentsWithUsers = await Promise.all(
        appointments.map(async (apt) => {
          const patient = await storage.getUser(apt.patientId);
          const doctor = await storage.getUser(apt.doctorId);
          return { ...apt, patient, doctor };
        })
      );
      
      res.json(appointmentsWithUsers);
    } catch (error) {
      console.error("Error fetching upcoming appointments:", error);
      res.status(500).json({ message: "Failed to fetch upcoming appointments" });
    }
  });

  app.patch("/api/appointments/:id/status", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const appointment = await storage.updateAppointmentStatus(id, status);
      res.json(appointment);
    } catch (error) {
      console.error("Error updating appointment status:", error);
      res.status(500).json({ message: "Failed to update appointment status" });
    }
  });

  // Medical records routes
  app.post("/api/medical-records", isAuthenticated, async (req, res) => {
    try {
      const data = insertMedicalRecordSchema.parse(req.body);
      const record = await storage.createMedicalRecord(data);
      res.json(record);
    } catch (error: any) {
      console.error("Error creating medical record:", error);
      res.status(400).json({ message: error.message || "Failed to create medical record" });
    }
  });

  app.get("/api/medical-records/patient/:patientId", isAuthenticated, async (req, res) => {
    try {
      const { patientId } = req.params;
      const records = await storage.getPatientRecords(patientId);
      
      const recordsWithDoctors = await Promise.all(
        records.map(async (record) => {
          const doctor = await storage.getUser(record.doctorId);
          return { ...record, doctor };
        })
      );
      
      res.json(recordsWithDoctors);
    } catch (error) {
      console.error("Error fetching patient records:", error);
      res.status(500).json({ message: "Failed to fetch patient records" });
    }
  });

  // Chat conversation routes
  app.post("/api/conversations", isAuthenticated, async (req, res) => {
    try {
      const { patientId, doctorId } = req.body;
      const conversation = await storage.getOrCreateConversation(patientId, doctorId);
      res.json(conversation);
    } catch (error) {
      console.error("Error creating conversation:", error);
      res.status(500).json({ message: "Failed to create conversation" });
    }
  });

  app.get("/api/conversations", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const conversations = await storage.getUserConversations(userId, user!.role);
      
      const conversationsWithUsers = await Promise.all(
        conversations.map(async (conv) => {
          const patient = await storage.getUser(conv.patientId);
          const doctor = await storage.getUser(conv.doctorId);
          return { ...conv, patient, doctor };
        })
      );
      
      res.json(conversationsWithUsers);
    } catch (error) {
      console.error("Error fetching conversations:", error);
      res.status(500).json({ message: "Failed to fetch conversations" });
    }
  });

  app.get("/api/conversations/:id/messages", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const messages = await storage.getConversationMessages(id);
      
      const messagesWithSenders = await Promise.all(
        messages.map(async (msg) => {
          const sender = await storage.getUser(msg.senderId);
          return { ...msg, sender };
        })
      );
      
      res.json(messagesWithSenders);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  app.post("/api/conversations/:id/read", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user.claims.sub;
      await storage.markMessagesAsRead(id, userId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error marking messages as read:", error);
      res.status(500).json({ message: "Failed to mark messages as read" });
    }
  });

  // Doctor availability routes
  app.post("/api/doctor-availability", isAuthenticated, async (req, res) => {
    try {
      const data = insertDoctorAvailabilitySchema.parse(req.body);
      const availability = await storage.setDoctorAvailability(data);
      res.json(availability);
    } catch (error: any) {
      console.error("Error setting availability:", error);
      res.status(400).json({ message: error.message || "Failed to set availability" });
    }
  });

  app.get("/api/doctor-availability/:doctorId", isAuthenticated, async (req, res) => {
    try {
      const { doctorId } = req.params;
      const availability = await storage.getDoctorAvailability(doctorId);
      res.json(availability);
    } catch (error) {
      console.error("Error fetching availability:", error);
      res.status(500).json({ message: "Failed to fetch availability" });
    }
  });

  // Admin statistics route
  app.get("/api/admin/stats", isAuthenticated, async (req, res) => {
    try {
      const stats = await storage.getAdminStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching admin stats:", error);
      res.status(500).json({ message: "Failed to fetch statistics" });
    }
  });

  const httpServer = createServer(app);

  // WebSocket server for real-time chat
  const wss = new WebSocketServer({ server: httpServer, path: "/ws" });

  // Store active connections
  const connections = new Map<string, WebSocket>();

  wss.on("connection", (ws: WebSocket) => {
    let userId: string | null = null;

    ws.on("message", async (data: Buffer) => {
      try {
        const message = JSON.parse(data.toString());

        if (message.type === "auth") {
          // Store connection with user ID
          userId = message.userId;
          if (userId) {
            connections.set(userId, ws);
          }
          ws.send(JSON.stringify({ type: "auth_success" }));
        } else if (message.type === "chat_message") {
          // Save message to database
          const messageData = insertChatMessageSchema.parse({
            conversationId: message.conversationId,
            senderId: message.senderId,
            message: message.message,
            read: false,
          });

          const savedMessage = await storage.createMessage(messageData);
          const sender = await storage.getUser(savedMessage.senderId);

          // Send to both parties in the conversation
          const conversation = await storage.getOrCreateConversation(
            message.patientId,
            message.doctorId
          );

          const messageWithSender = { ...savedMessage, sender };

          // Send to both users if they're connected
          [conversation.patientId, conversation.doctorId].forEach((id) => {
            const conn = connections.get(id);
            if (conn && conn.readyState === WebSocket.OPEN) {
              conn.send(
                JSON.stringify({
                  type: "new_message",
                  data: messageWithSender,
                })
              );
            }
          });
        }
      } catch (error) {
        console.error("WebSocket error:", error);
        ws.send(JSON.stringify({ type: "error", message: "Failed to process message" }));
      }
    });

    ws.on("close", () => {
      if (userId) {
        connections.delete(userId);
      }
    });
  });

  return httpServer;
}
