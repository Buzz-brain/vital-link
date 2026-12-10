// Service layer. Components consume these — swap mock returns for real API
// calls later without touching the UI.
import {
  doctors, patients, devices, vitals, alerts, appointments,
  medicalRecords, messages, auditLogs, demoUsers,
} from "./mockData";

const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));

// Simulated async getters (mimic network latency for loading states)
export const patientService = {
  async getPatients(filters = {}) {
    await delay();
    let list = [...patients];
    if (filters.status) list = list.filter((p) => p.status === filters.status);
    if (filters.risk) list = list.filter((p) => p.riskLevel === filters.risk);
    if (filters.doctorId) list = list.filter((p) => p.doctorId === filters.doctorId);
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter((p) => p.fullName.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
    }
    return list;
  },
  async getPatient(id) {
    await delay(200);
    return patients.find((p) => p.id === id) || null;
  },
  async getPatientVitals(id) {
    await delay(300);
    return vitals.filter((v) => v.patientId === id).sort((a, b) => new Date(a.recordedAt) - new Date(b.recordedAt));
  },
  async getPatientAlerts(id) {
    await delay(200);
    return alerts.filter((a) => a.patientId === id);
  },
  async getPatientDevice(id) {
    await delay(200);
    return devices.find((d) => d.patientId === id) || null;
  },
  async getPatientRecords(id) {
    await delay(200);
    return medicalRecords.filter((r) => r.patientId === id);
  },
  async getPatientAppointments(id) {
    await delay(200);
    return appointments.filter((a) => a.patientId === id);
  },
  async getPatientTimeline(id) {
    await delay(300);
    const v = vitals.filter((x) => x.patientId === id).slice(0, 6).map((x) => ({
      time: x.recordedAt, type: "vital", label: "Vitals recorded",
      detail: `HR ${x.heartRate} · SpO₂ ${x.spo2}% · ${x.temperature}°C`,
    }));
    const r = medicalRecords.filter((x) => x.patientId === id).slice(0, 3).map((x) => ({
      time: x.createdAt, type: "record", label: x.type, detail: x.title,
    }));
    return [...v, ...r].sort((a, b) => new Date(b.time) - new Date(a.time));
  },
};

export const doctorService = {
  async getDoctors() { await delay(); return doctors; },
  async getDoctor(id) { await delay(200); return doctors.find((d) => d.id === id) || null; },
};

export const alertService = {
  async getAlerts(filters = {}) {
    await delay();
    let list = [...alerts];
    if (filters.type) list = list.filter((a) => a.type === filters.type);
    if (filters.status) list = list.filter((a) => a.status === filters.status);
    return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },
  async getActiveAlerts() { await delay(200); return alerts.filter((a) => a.status === "active"); },
};

export const deviceService = {
  async getDevices() { await delay(); return devices; },
  async getDevice(id) { await delay(200); return devices.find((d) => d.id === id) || null; },
};

export const appointmentService = {
  async getAppointments(filters = {}) {
    await delay();
    let list = [...appointments];
    if (filters.status) list = list.filter((a) => a.status === filters.status);
    return list.sort((a, b) => new Date(b.date) - new Date(a.date));
  },
};

export const medicalRecordService = {
  async getRecords(filters = {}) {
    await delay();
    let list = [...medicalRecords];
    if (filters.patientId) list = list.filter((r) => r.patientId === filters.patientId);
    return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },
  async addRecord(record) { await delay(300); return { ...record, id: `MR-${Date.now()}`, createdAt: new Date().toISOString() }; },
};

export const messageService = {
  async getConversations() { await delay(); return messages; },
  async getConversation(id) { await delay(200); return messages.find((m) => m.patientId === id) || null; },
};

export const auditService = {
  async getLogs() { await delay(); return auditLogs; },
};

export const authService = {
  async login(email, password) {
    await delay(500);
    const user = demoUsers.find((u) => u.email === email && u.password === password);
    if (!user) throw new Error("Invalid credentials");
    return user;
  },
};