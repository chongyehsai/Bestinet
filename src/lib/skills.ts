import type { Language } from "./knowledgeBase";

// ─── Types ─────────────────────────────────────────────────────

export interface SkillResult {
  skillName: string;
  skillId: string;
  query: string;
  found: boolean;
  data: Record<string, string>;
  timestamp: string;
  apiEndpoint: string;
  responseTimeMs: number;
  auditLogId: string;
}

interface WorkerRecord {
  id: string;
  name: string;
  passport: string;
  ic: string;
  nationality: string;
  employer: string;
  employerName: string;
  sector: string;
  permitStatus: string;
  permitExpiry: string;
  fomemaStatus: string;
  fomemaExpiry: string;
  phone: string;
  address: string;
}

interface EmployerRecord {
  id: string;
  name: string;
  ssm: string;
  sector: string;
  totalWorkers: number;
  activePermits: number;
  expiringPermits: number;
  complianceScore: number;
  riskLevel: string;
  contactPerson: string;
  contactPhone: string;
  contactEmail: string;
  address: string;
  lastAudit: string;
}

// ─── Data Masking Utilities ────────────────────────────────────

function maskName(name: string): string {
  return name
    .split(" ")
    .map((word) => {
      if (word.length <= 2) return word[0] + "*";
      return word.slice(0, 2) + "*".repeat(Math.max(word.length - 2, 1));
    })
    .join(" ");
}

function maskPassport(num: string): string {
  if (num.length <= 5) return "*".repeat(num.length);
  return num[0] + "*".repeat(num.length - 5) + num.slice(-4);
}

function maskIC(num: string): string {
  // Format: 880515-14-1234 → ****-**-1234
  const digits = num.replace(/\D/g, "");
  if (digits.length >= 4) {
    return "*".repeat(digits.length - 4).replace(/(.{6})(.{2})/, "$1-$2-") + digits.slice(-4);
  }
  return "*".repeat(num.length);
}

function maskPhone(num: string): string {
  // +60123456789 → +60*****6789
  if (num.startsWith("+") && num.length > 6) {
    return num.slice(0, 3) + "*".repeat(num.length - 7) + num.slice(-4);
  }
  if (num.length > 4) {
    return "*".repeat(num.length - 4) + num.slice(-4);
  }
  return num;
}

function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!domain) return email;
  const masked = local.length <= 2 ? local + "***" : local.slice(0, 2) + "*".repeat(Math.max(local.length - 2, 3));
  return masked + "@" + domain;
}

function maskAddress(addr: string): string {
  const parts = addr.split(",").map((p) => p.trim());
  if (parts.length <= 1) return "***";
  // Mask all but the last part (city/state)
  return parts
    .map((part, i) => {
      if (i === parts.length - 1) return part; // Keep city
      const words = part.split(" ");
      return words
        .map((w) => {
          if (/^\d+$/.test(w)) return "***"; // Mask numbers
          if (w.length <= 2) return w;
          return w[0] + "*".repeat(w.length - 1);
        })
        .join(" ");
    })
    .join(", ");
}

export function maskValue(value: string, type: "name" | "passport" | "ic" | "phone" | "email" | "address" | "none"): string {
  switch (type) {
    case "name": return maskName(value);
    case "passport": return maskPassport(value);
    case "ic": return maskIC(value);
    case "phone": return maskPhone(value);
    case "email": return maskEmail(value);
    case "address": return maskAddress(value);
    case "none": return value;
  }
}

// ─── Mock Database ─────────────────────────────────────────────

const MOCK_WORKERS: Record<string, WorkerRecord> = {
  "FW-28471": {
    id: "FW-28471",
    name: "AHMAD BIN RAZAK",
    passport: "A12345678",
    ic: "880515-14-1234",
    nationality: "Indonesia",
    employer: "EMP-0394",
    employerName: "Global Construction Sdn Bhd",
    sector: "Construction",
    permitStatus: "Active",
    permitExpiry: "2026-05-12",
    fomemaStatus: "Valid",
    fomemaExpiry: "2026-08-20",
    phone: "+60123456789",
    address: "Worker Hostel B, Lot 42, Jalan Industri 3, Shah Alam",
  },
  "FW-28472": {
    id: "FW-28472",
    name: "RAJU KRISHNAN",
    passport: "B98765432",
    ic: "910322-08-5678",
    nationality: "India",
    employer: "EMP-0394",
    employerName: "Global Construction Sdn Bhd",
    sector: "Construction",
    permitStatus: "Expiring Soon",
    permitExpiry: "2026-04-22",
    fomemaStatus: "Valid",
    fomemaExpiry: "2026-07-15",
    phone: "+60198765432",
    address: "Worker Hostel B, Lot 42, Jalan Industri 3, Shah Alam",
  },
  "FW-31092": {
    id: "FW-31092",
    name: "NGUYEN VAN MINH",
    passport: "C55678901",
    ic: "950710-06-9012",
    nationality: "Vietnam",
    employer: "EMP-1120",
    employerName: "MegaPlant Manufacturing Sdn Bhd",
    sector: "Manufacturing",
    permitStatus: "Active",
    permitExpiry: "2026-11-30",
    fomemaStatus: "Pending Review",
    fomemaExpiry: "2026-04-01",
    phone: "+60176543210",
    address: "Dormitory C, No 15, Jalan Perindustrian, Penang",
  },
  "FW-29001": {
    id: "FW-29001",
    name: "MOHAMMAD HASAN ALI",
    passport: "D33445566",
    ic: "870209-12-3456",
    nationality: "Bangladesh",
    employer: "EMP-0882",
    employerName: "AgroHarvest Plantations Sdn Bhd",
    sector: "Agriculture",
    permitStatus: "Active",
    permitExpiry: "2027-02-28",
    fomemaStatus: "Valid",
    fomemaExpiry: "2026-12-10",
    phone: "+60145678901",
    address: "Estate Quarters, Lot 8, Ladang Seri Aman, Johor",
  },
  "FW-30155": {
    id: "FW-30155",
    name: "SITI AMINAH BINTI YUSOF",
    passport: "E77889900",
    ic: "960418-01-7890",
    nationality: "Indonesia",
    employer: "EMP-0567",
    employerName: "FreshMart Food Processing Sdn Bhd",
    sector: "Manufacturing",
    permitStatus: "Active",
    permitExpiry: "2026-09-15",
    fomemaStatus: "Valid",
    fomemaExpiry: "2026-06-30",
    phone: "+60167890123",
    address: "Worker Hostel A, No 3, Jalan Kilang, Klang",
  },
};

const MOCK_EMPLOYERS: Record<string, EmployerRecord> = {
  "EMP-0394": {
    id: "EMP-0394",
    name: "Global Construction Sdn Bhd",
    ssm: "201501012345",
    sector: "Construction",
    totalWorkers: 245,
    activePermits: 233,
    expiringPermits: 12,
    complianceScore: 82,
    riskLevel: "Medium",
    contactPerson: "TAN AH KOW",
    contactPhone: "+60198765432",
    contactEmail: "admin@globalconstruction.com.my",
    address: "Wisma Global, No 88, Jalan Sultan Ismail, 50250 Kuala Lumpur",
    lastAudit: "2026-03-15",
  },
  "EMP-1120": {
    id: "EMP-1120",
    name: "MegaPlant Manufacturing Sdn Bhd",
    ssm: "201801056789",
    sector: "Manufacturing",
    totalWorkers: 580,
    activePermits: 572,
    expiringPermits: 8,
    complianceScore: 94,
    riskLevel: "Low",
    contactPerson: "LEE WEI MING",
    contactPhone: "+60124567890",
    contactEmail: "hr@megaplant.com.my",
    address: "MegaPlant Tower, Lot 200, Jalan Perindustrian, 13600 Penang",
    lastAudit: "2026-02-20",
  },
  "EMP-0882": {
    id: "EMP-0882",
    name: "AgroHarvest Plantations Sdn Bhd",
    ssm: "200901034567",
    sector: "Agriculture",
    totalWorkers: 120,
    activePermits: 118,
    expiringPermits: 2,
    complianceScore: 91,
    riskLevel: "Low",
    contactPerson: "AHMAD BIN ISMAIL",
    contactPhone: "+60137654321",
    contactEmail: "ops@agroharvest.com.my",
    address: "Pejabat Ladang, KM 42, Jalan Kota Tinggi, 81900 Johor",
    lastAudit: "2026-01-10",
  },
  "EMP-2301": {
    id: "EMP-2301",
    name: "KL Services Group Sdn Bhd",
    ssm: "202001078901",
    sector: "Services",
    totalWorkers: 95,
    activePermits: 90,
    expiringPermits: 5,
    complianceScore: 76,
    riskLevel: "High",
    contactPerson: "SYED FAIZAL",
    contactPhone: "+60112345678",
    contactEmail: "admin@klservices.com.my",
    address: "Suite 12-3, Menara KL, Jalan Ampang, 50450 Kuala Lumpur",
    lastAudit: "2025-11-28",
  },
  "EMP-0567": {
    id: "EMP-0567",
    name: "FreshMart Food Processing Sdn Bhd",
    ssm: "201601023456",
    sector: "Manufacturing",
    totalWorkers: 310,
    activePermits: 305,
    expiringPermits: 5,
    complianceScore: 88,
    riskLevel: "Low",
    contactPerson: "WONG MEI LING",
    contactPhone: "+60156789012",
    contactEmail: "hr@freshmart.com.my",
    address: "FreshMart Complex, Lot 55, Jalan Kapar, 42100 Klang",
    lastAudit: "2026-03-01",
  },
};

// ─── Skill Detection ───────────────────────────────────────────

interface SkillMatch {
  skillId: "worker_lookup" | "employer_lookup" | "compliance_check" | "document_status";
  entityId: string;
}

export function detectSkill(query: string): SkillMatch | null {
  const q = query.trim();

  // Worker lookup — "check worker FW-28471", "FW-28471", "semak pekerja FW-28471"
  const workerMatch = q.match(/\bFW[- ]?(\d{3,6})\b/i);
  if (workerMatch) {
    const entityId = "FW-" + workerMatch[1];
    // Check if it's specifically a document status query
    if (/\b(document|dokumen)\b/i.test(q)) {
      return { skillId: "document_status", entityId };
    }
    return { skillId: "worker_lookup", entityId };
  }

  // Employer lookup — "check employer EMP-0394", "EMP-0394", "semak majikan EMP-0394"
  const employerMatch = q.match(/\bEMP[- ]?(\d{3,5})\b/i);
  if (employerMatch) {
    const entityId = "EMP-" + employerMatch[1];
    // Check if it's specifically a compliance check
    if (/\b(compliance|pematuhan)\b/i.test(q)) {
      return { skillId: "compliance_check", entityId };
    }
    return { skillId: "employer_lookup", entityId };
  }

  return null;
}

// ─── Skill Execution ───────────────────────────────────────────

function generateAuditId(): string {
  return "AUD-" + Math.random().toString(36).substring(2, 10).toUpperCase();
}

function simulateResponseTime(): number {
  return Math.round(80 + Math.random() * 180);
}

function executeWorkerLookup(entityId: string): SkillResult {
  const worker = MOCK_WORKERS[entityId];
  const responseTime = simulateResponseTime();
  const auditLogId = generateAuditId();

  if (!worker) {
    return {
      skillName: "Worker Lookup",
      skillId: "worker_lookup",
      query: entityId,
      found: false,
      data: {},
      timestamp: new Date().toISOString(),
      apiEndpoint: `/api/v1/workers/${entityId}`,
      responseTimeMs: responseTime,
      auditLogId,
    };
  }

  return {
    skillName: "Worker Lookup",
    skillId: "worker_lookup",
    query: entityId,
    found: true,
    data: {
      "Worker ID": worker.id,
      "Name": maskValue(worker.name, "name"),
      "Passport": maskValue(worker.passport, "passport"),
      "IC Number": maskValue(worker.ic, "ic"),
      "Nationality": worker.nationality,
      "Employer": `${worker.employerName} (${worker.employer})`,
      "Sector": worker.sector,
      "Permit Status": worker.permitStatus,
      "Permit Expiry": worker.permitExpiry,
      "FOMEMA Status": worker.fomemaStatus,
      "FOMEMA Expiry": worker.fomemaExpiry,
      "Phone": maskValue(worker.phone, "phone"),
    },
    timestamp: new Date().toISOString(),
    apiEndpoint: `/api/v1/workers/${entityId}`,
    responseTimeMs: responseTime,
    auditLogId,
  };
}

function executeEmployerLookup(entityId: string): SkillResult {
  const employer = MOCK_EMPLOYERS[entityId];
  const responseTime = simulateResponseTime();
  const auditLogId = generateAuditId();

  if (!employer) {
    return {
      skillName: "Employer Lookup",
      skillId: "employer_lookup",
      query: entityId,
      found: false,
      data: {},
      timestamp: new Date().toISOString(),
      apiEndpoint: `/api/v1/employers/${entityId}`,
      responseTimeMs: responseTime,
      auditLogId,
    };
  }

  return {
    skillName: "Employer Lookup",
    skillId: "employer_lookup",
    query: entityId,
    found: true,
    data: {
      "Employer ID": employer.id,
      "Company Name": employer.name,
      "SSM": employer.ssm,
      "Sector": employer.sector,
      "Total Workers": String(employer.totalWorkers),
      "Active Permits": String(employer.activePermits),
      "Expiring Permits": String(employer.expiringPermits),
      "Compliance Score": `${employer.complianceScore}%`,
      "Risk Level": employer.riskLevel,
      "Contact Person": maskValue(employer.contactPerson, "name"),
      "Contact Phone": maskValue(employer.contactPhone, "phone"),
      "Contact Email": maskValue(employer.contactEmail, "email"),
      "Last Audit": employer.lastAudit,
    },
    timestamp: new Date().toISOString(),
    apiEndpoint: `/api/v1/employers/${entityId}`,
    responseTimeMs: responseTime,
    auditLogId,
  };
}

function executeComplianceCheck(entityId: string): SkillResult {
  const employer = MOCK_EMPLOYERS[entityId];
  const responseTime = simulateResponseTime();
  const auditLogId = generateAuditId();

  if (!employer) {
    return {
      skillName: "Compliance Check",
      skillId: "compliance_check",
      query: entityId,
      found: false,
      data: {},
      timestamp: new Date().toISOString(),
      apiEndpoint: `/api/v1/compliance/${entityId}`,
      responseTimeMs: responseTime,
      auditLogId,
    };
  }

  return {
    skillName: "Compliance Check",
    skillId: "compliance_check",
    query: entityId,
    found: true,
    data: {
      "Employer ID": employer.id,
      "Company Name": employer.name,
      "Compliance Score": `${employer.complianceScore}%`,
      "Risk Level": employer.riskLevel,
      "Active Permits": String(employer.activePermits),
      "Expiring (7 days)": String(employer.expiringPermits),
      "Last Audit Date": employer.lastAudit,
      "FOMEMA Compliance": employer.complianceScore > 85 ? "Up to date" : "Review needed",
      "Levy Status": employer.complianceScore > 80 ? "Paid" : "Overdue",
      "Accommodation": employer.complianceScore > 75 ? "Meets standards" : "Inspection due",
    },
    timestamp: new Date().toISOString(),
    apiEndpoint: `/api/v1/compliance/${entityId}`,
    responseTimeMs: responseTime,
    auditLogId,
  };
}

function executeDocumentStatus(entityId: string): SkillResult {
  const worker = MOCK_WORKERS[entityId];
  const responseTime = simulateResponseTime();
  const auditLogId = generateAuditId();

  if (!worker) {
    return {
      skillName: "Document Status",
      skillId: "document_status",
      query: entityId,
      found: false,
      data: {},
      timestamp: new Date().toISOString(),
      apiEndpoint: `/api/v1/documents/${entityId}`,
      responseTimeMs: responseTime,
      auditLogId,
    };
  }

  return {
    skillName: "Document Status",
    skillId: "document_status",
    query: entityId,
    found: true,
    data: {
      "Worker ID": worker.id,
      "Name": maskValue(worker.name, "name"),
      "Passport": maskValue(worker.passport, "passport") + " — Verified",
      "Work Permit": worker.permitStatus === "Active" ? "Valid" : "Needs Attention",
      "Permit Expiry": worker.permitExpiry,
      "FOMEMA Certificate": worker.fomemaStatus,
      "FOMEMA Expiry": worker.fomemaExpiry,
      "Employment Contract": "On file",
      "Security Clearance": "Cleared",
      "Insurance (SOCSO)": "Active",
    },
    timestamp: new Date().toISOString(),
    apiEndpoint: `/api/v1/documents/${entityId}`,
    responseTimeMs: responseTime,
    auditLogId,
  };
}

export function executeSkill(skillId: string, entityId: string): SkillResult {
  switch (skillId) {
    case "worker_lookup": return executeWorkerLookup(entityId);
    case "employer_lookup": return executeEmployerLookup(entityId);
    case "compliance_check": return executeComplianceCheck(entityId);
    case "document_status": return executeDocumentStatus(entityId);
    default: return {
      skillName: "Unknown",
      skillId,
      query: entityId,
      found: false,
      data: {},
      timestamp: new Date().toISOString(),
      apiEndpoint: `/api/v1/unknown/${entityId}`,
      responseTimeMs: 0,
      auditLogId: generateAuditId(),
    };
  }
}

// ─── Format skill result as chat text ──────────────────────────

const SKILL_LABELS: Record<string, Record<Language, string>> = {
  worker_lookup: { en: "Worker Database", ms: "Pangkalan Data Pekerja" },
  employer_lookup: { en: "Employer Database", ms: "Pangkalan Data Majikan" },
  compliance_check: { en: "Compliance System", ms: "Sistem Pematuhan" },
  document_status: { en: "Document Management System", ms: "Sistem Pengurusan Dokumen" },
};

export function formatSkillResponse(result: SkillResult, lang: Language): string {
  const dbLabel = SKILL_LABELS[result.skillId]?.[lang] || result.skillName;

  if (!result.found) {
    if (lang === "ms") {
      return `Saya telah mencari ${dbLabel} untuk **${result.query}** tetapi tiada rekod ditemui.\n\nSila sahkan ID dan cuba lagi, atau hubungi pegawai e-Pekerja untuk bantuan.`;
    }
    return `I've queried the ${dbLabel} for **${result.query}** but no record was found.\n\nPlease verify the ID and try again, or contact an e-Pekerja officer for assistance.`;
  }

  const dataLines = Object.entries(result.data)
    .map(([key, value]) => `- **${key}:** ${value.replace(/\*/g, "\\*")}`)
    .join("\n");

  if (lang === "ms") {
    return `Saya telah mencari ${dbLabel} untuk **${result.query}**. Berikut keputusannya:\n\n${dataLines}\n\n*Maklumat peribadi telah ditutup selaras dengan polisi perlindungan data (PDPA). Untuk butiran penuh, sila akses rekod melalui portal yang dibenarkan.*`;
  }
  return `I've queried the ${dbLabel} for **${result.query}**. Here are the results:\n\n${dataLines}\n\n*Personal information has been masked in accordance with data protection policies (PDPA). For full details, please access the record through the authorized portal with proper credentials.*`;
}
