// Realistic relational mock dataset for the telemedicine + IoT RPM platform.
// Generated with a seeded PRNG so relationships stay consistent across reloads.

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const rand = seeded(20260924);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const between = (min, max) => Math.round(min + rand() * (max - min));
const pad = (n) => String(n).padStart(2, "0");

// ---- Doctors ----
export const doctors = [
  { id: "DOC-001", firstName: "Chinomso", lastName: "Okafor", title: "Dr.", specialty: "Cardiology", email: "doctor@demo.com", phone: "+234 803 555 0142", avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop", status: "online", patientsMonitored: 12 },
  { id: "DOC-002", firstName: "Amara", lastName: "Eze", title: "Dr.", specialty: "Internal Medicine", email: "amara.eze@medhub.io", phone: "+234 805 555 0199", avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop", status: "online", patientsMonitored: 9 },
  { id: "DOC-003", firstName: "Tunde", lastName: "Bello", title: "Dr.", specialty: "Pulmonology", email: "tunde.bello@medhub.io", phone: "+234 802 555 0177", avatar: "https://images.unsplash.com/photo-1537368910022-03eb5b3f1a11?w=200&h=200&fit=crop", status: "away", patientsMonitored: 7 },
  { id: "DOC-004", firstName: "Grace", lastName: "Adeniyi", title: "Dr.", specialty: "Geriatrics", email: "grace.adeniyi@medhub.io", phone: "+234 807 555 0123", avatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop", status: "online", patientsMonitored: 11 },
  { id: "DOC-005", firstName: "Ibrahim", lastName: "Sani", title: "Dr.", specialty: "Nephrology", email: "ibrahim.sani@medhub.io", phone: "+234 809 555 0150", avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031b?w=200&h=200&fit=crop", status: "offline", patientsMonitored: 6 },
];

// ---- Patients ----
const patientSeeds = [
  ["Sarah", "Johnson", "F", "1989-03-12", "Cardiology"],
  ["Michael", "Okoro", "M", "1976-07-21", "Pulmonology"],
  ["Fatima", "Yusuf", "F", "1992-11-04", "Internal Medicine"],
  ["David", "Okafor", "M", "1965-02-18", "Geriatrics"],
  ["Aisha", "Mohammed", "F", "1981-09-30", "Nephrology"],
  ["Emmanuel", "Nwosu", "M", "1990-05-15", "Cardiology"],
  ["Linda", "Adeyemi", "F", "1973-12-08", "Geriatrics"],
  ["Kwame", "Mensah", "M", "1985-06-25", "Pulmonology"],
  ["Zainab", "Aliyu", "F", "1995-01-19", "Internal Medicine"],
  ["Daniel", "Eze", "M", "1968-08-14", "Cardiology"],
  ["Blessing", "Olawale", "F", "1987-04-03", "Nephrology"],
  ["Peter", "Onyeka", "M", "1959-10-27", "Geriatrics"],
  ["Maryam", "Bashir", "F", "1993-07-11", "Pulmonology"],
  ["Samuel", "Obi", "M", "1983-03-22", "Internal Medicine"],
  ["Rita", "Eze", "F", "1970-11-16", "Cardiology"],
];

const statuses = ["stable", "stable", "stable", "attention", "critical"];
const cities = ["Lagos", "Abuja", "Port Harcourt", "Kano", "Ibadan", "Enugu"];

export const patients = patientSeeds.map((p, i) => {
  const [firstName, lastName, gender, dob, dept] = p;
  const doctor = doctors.find((d) => d.specialty === dept) || doctors[i % doctors.length];
  const status = statuses[i % statuses.length];
  const age = 2026 - new Date(dob).getFullYear();
  return {
    id: `PT-${10000 + i + 1}`,
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}`,
    dateOfBirth: dob,
    age,
    gender,
    phone: `+234 80${between(1, 9)} ${between(100, 999)} ${between(1000, 9999)}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@mail.com`,
    city: pick(cities),
    address: `${between(10, 200)} ${pick(["Adeola", "Marina", "Wuse", "Garki", "Independence"])} ${pick(["St", "Ave", "Crescent"])}`,
    status,
    riskLevel: status === "critical" ? "high" : status === "attention" ? "medium" : "low",
    doctorId: doctor.id,
    doctorName: `${doctor.title} ${doctor.firstName} ${doctor.lastName}`,
    deviceId: `ESP32-PT-${200 + i}`,
    avatar: gender === "F"
      ? `https://images.unsplash.com/photo-${pick(["1494790108377-be9c1b916e91", "1438761681033-6461ffad8d80", "1507009895077-2040b1a1f1e1"])}?w=200&h=200&fit=crop`
      : `https://images.unsplash.com/photo-${pick(["1500648767791-00dcc994a43e", "1472099640035-9f4b9e3b3f3e", "1519085360753-af0119f7b378"])}?w=200&h=200&fit=crop`,
    createdAt: `2026-0${(i % 9) + 1}-${pad(between(1, 28))}T08:00:00Z`,
    conditions: pick([["Hypertension"], ["Asthma", "Hypertension"], ["Diabetes Type 2"], ["Arrhythmia"], ["COPD"], ["Chronic Kidney Disease"], ["Post-operative recovery"]]),
  };
});

// ---- Devices ----
const deviceTypes = ["Remote Vital Monitor", "Wearable ECG Patch", "Pulse Oximeter", "Smart Blood Pressure Cuff", "Continuous Glucose Monitor"];
export const devices = patients.map((p, i) => {
  const connected = rand() > 0.12;
  return {
    id: p.deviceId,
    patientId: p.id,
    patientName: p.fullName,
    type: deviceTypes[i % deviceTypes.length],
    model: `VitalSense ${["V2", "Pro", "Lite", "Mini"][i % 4]}`,
    firmware: `v3.${between(1, 9)}.${between(0, 9)}`,
    connection: connected ? "Connected" : pick(["Disconnected", "Syncing"]),
    battery: between(8, 100),
    lastSync: connected ? "Just now" : `${between(2, 40)} min ago`,
    status: between(8, 100) < 15 ? "Low battery" : connected ? "Healthy" : "Offline",
    sensors: ["Heart rate", "SpO₂", "Temperature", "Blood pressure"].slice(0, between(2, 4)),
  };
});

// ---- Vitals (100+ readings, relational) ----
function genVitals() {
  const out = [];
  patients.forEach((p) => {
    const baseHR = p.status === "critical" ? between(95, 120) : p.status === "attention" ? between(80, 95) : between(65, 80);
    const baseSpO2 = p.status === "critical" ? between(90, 93) : between(96, 99);
    const baseTemp = p.status === "critical" ? between(37.8, 39.2) : between(36.4, 37.1);
    const baseSys = p.status === "critical" ? between(145, 165) : p.status === "attention" ? between(130, 145) : between(110, 125);
    const baseDia = p.status === "critical" ? between(92, 105) : p.status === "attention" ? between(85, 92) : between(70, 82);
    const count = between(6, 10);
    for (let k = 0; k < count; k++) {
      const hoursAgo = k * between(1, 4);
      const d = new Date("2026-09-24T12:00:00Z");
      d.setHours(d.getHours() - hoursAgo);
      out.push({
        id: `V-${p.id}-${k}`,
        patientId: p.id,
        heartRate: Math.max(45, baseHR + between(-6, 6) + (p.status === "critical" && k === 0 ? between(20, 35) : 0)),
        spo2: Math.min(100, Math.max(85, baseSpO2 + between(-2, 2))),
        temperature: +(baseTemp + (rand() - 0.5) * 0.6).toFixed(1),
        systolic: baseSys + between(-5, 5),
        diastolic: baseDia + between(-3, 3),
        recordedAt: d.toISOString(),
      });
    }
  });
  return out;
}
export const vitals = genVitals();

// ---- Alerts (20+) ----
const alertTemplates = [
  { category: "Heart Rate", message: "Heart rate reached {v} BPM", field: "heartRate", threshold: 110, severity: "critical" },
  { category: "SpO₂", message: "SpO₂ dropped to {v}%", field: "spo2", threshold: 92, severity: "critical" },
  { category: "Temperature", message: "Elevated temperature {v}°C", field: "temperature", threshold: 37.8, severity: "warning" },
  { category: "Blood Pressure", message: "High blood pressure {v} mmHg", field: "systolic", threshold: 140, severity: "warning" },
  { category: "Device", message: "Device disconnected unexpectedly", field: null, threshold: null, severity: "info" },
  { category: "Heart Rate", message: "Low heart rate detected at {v} BPM", field: "heartRate", threshold: 55, severity: "warning" },
];
export const alerts = [];
for (let i = 0; i < 24; i++) {
  const p = patients[i % patients.length];
  const t = alertTemplates[i % alertTemplates.length];
  const minsAgo = between(1, 600);
  const d = new Date("2026-09-24T12:44:00Z");
  d.setMinutes(d.getMinutes() - minsAgo);
  let value = null;
  if (t.field) {
    const pv = vitals.filter((v) => v.patientId === p.id);
    const latest = pv[0];
    value = latest ? latest[t.field] : null;
  }
  alerts.push({
    id: `AL-${1000 + i}`,
    patientId: p.id,
    patientName: p.fullName,
    doctorId: p.doctorId,
    type: t.severity,
    category: t.category,
    message: t.message.replace("{v}", value ?? ""),
    value,
    threshold: t.threshold,
    createdAt: d.toISOString(),
    status: i < 6 ? "active" : i < 14 ? "acknowledged" : "resolved",
  });
}

// ---- Appointments (15+) ----
const apptTypes = ["Video consultation", "Follow-up", "Remote monitoring review", "General consultation"];
export const appointments = [];
for (let i = 0; i < 18; i++) {
  const p = patients[i % patients.length];
  const d = doctors.find((x) => x.id === p.doctorId);
  const day = i < 5 ? 0 : i < 10 ? between(1, 6) : -between(1, 10);
  const dt = new Date("2026-09-24T09:00:00Z");
  dt.setDate(dt.getDate() + day);
  dt.setHours(9 + (i % 8), (i % 2) * 30);
  const status = day < 0 ? "completed" : day === 0 ? pick(["today", "completed"]) : pick(["upcoming", "cancelled"]);
  appointments.push({
    id: `AP-${2000 + i}`,
    patientId: p.id,
    patientName: p.fullName,
    doctorId: d.id,
    doctorName: `${d.title} ${d.firstName} ${d.lastName}`,
    date: dt.toISOString(),
    type: apptTypes[i % apptTypes.length],
    status,
    reason: pick(["Routine monitoring review", "Abnormal vitals follow-up", "Medication adjustment", "Post-discharge check-in"]),
  });
}

// ---- Medical records ----
const diagnoses = ["Essential hypertension", "Atrial fibrillation", "Type 2 diabetes mellitus", "COPD exacerbation", "Chronic kidney disease stage 3", "Post-MI recovery"];
export const medicalRecords = [];
patients.forEach((p, i) => {
  for (let k = 0; k < between(2, 4); k++) {
    const d = new Date("2026-09-24T12:00:00Z");
    d.setDate(d.getDate() - between(1, 120));
    medicalRecords.push({
      id: `MR-${3000 + i * 10 + k}`,
      patientId: p.id,
      patientName: p.fullName,
      doctorId: p.doctorId,
      doctorName: p.doctorName,
      type: pick(["Diagnosis", "Medical note", "Prescription", "Test result", "Consultation"]),
      title: pick(diagnoses),
      content: "Patient reviewed via remote consultation. Vitals within acceptable range with minor fluctuations. Continue current care plan and monitor closely over the next 72 hours.",
      prescription: k % 3 === 0 ? `${pick(["Amlodipine 5mg", "Metformin 500mg", "Salbutamol inhaler", "Lisinopril 10mg"])} — ${pick(["once daily", "twice daily", "as needed"])}` : null,
      createdAt: d.toISOString(),
    });
  }
});

// ---- Messages ----
export const messages = patients.slice(0, 8).map((p, i) => ({
  id: `MSG-${i}`,
  patientId: p.id,
  patientName: p.fullName,
  patientAvatar: p.avatar,
  online: i % 3 !== 2,
  lastMessage: pick(["Thank you doctor, I feel better today.", "My reading was high this morning.", "Should I continue the medication?", "The device is working fine now."]),
  lastTime: `${between(1, 50)} min ago`,
  unread: i < 3 ? between(1, 4) : 0,
  thread: [
    { from: "patient", text: "Good morning doctor, I have a question about my readings.", time: "09:12" },
    { from: "doctor", text: "Good morning. I see your heart rate was elevated last night. How are you feeling now?", time: "09:18" },
    { from: "patient", text: "I feel fine now, just a little tired.", time: "09:21" },
    { from: "doctor", text: "Understood. Keep monitoring and rest. I'll review your trends this afternoon.", time: "09:23" },
  ],
}));

// ---- Audit logs ----
const auditActions = ["User login", "Patient record accessed", "Vital reading reviewed", "Alert acknowledged", "Medical note added", "Device status checked", "Appointment scheduled", "Profile updated"];
export const auditLogs = Array.from({ length: 20 }, (_, i) => {
  const d = new Date("2026-09-24T12:44:00Z");
  d.setMinutes(d.getMinutes() - i * between(3, 20));
  const doc = pick(doctors);
  return {
    id: `AUD-${i}`,
    actor: `${doc.title} ${doc.firstName} ${doc.lastName}`,
    action: pick(auditActions),
    target: pick(patients).fullName,
    ip: `102.89.${between(10, 200)}.${between(1, 254)}`,
    createdAt: d.toISOString(),
  };
});

// ---- Demo users for mock auth ----
export const demoUsers = [
  { email: "doctor@demo.com", password: "password123", role: "doctor", name: "Dr. Chinomso Okafor", id: "DOC-001" },
  { email: "patient@demo.com", password: "password123", role: "patient", name: "Sarah Johnson", id: "PT-10001" },
  { email: "admin@demo.com", password: "password123", role: "admin", name: "System Administrator", id: "ADM-001" },
];