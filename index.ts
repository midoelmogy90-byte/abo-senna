// ─── USER / DOCTOR ───────────────────────────────────────────────────────────
export type UserRole = "doctor" | "admin";
export type UserStatus = "pending" | "approved" | "rejected" | "suspended";
export type AcademicLevel = "4th" | "5th" | "intern" | "master";

export interface User {
  uid: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  academic_level?: AcademicLevel;
  university?: string;
  id_image_url?: string;
  wallet_balance: number;
  active_cases_count: number;
  is_vip: boolean;
  referral_code: string;
  referred_by?: string;
  rating: number;
  rating_count: number;
  transportation_pledge: boolean;
  created_at: Date;
  updated_at: Date;
}

// ─── PATIENT ──────────────────────────────────────────────────────────────────
export interface Patient {
  id: string;
  national_id: string; // unique
  name: string;
  phone: string;
  age: number;
  gender: "ذكر" | "أنثى";
  governorate: string;
  city: string;
  created_at: Date;
}

// ─── CASE ─────────────────────────────────────────────────────────────────────
export type CaseStatus = "new" | "claimed" | "completed" | "disputed" | "cancelled";
export type Department =
  | "جراحة الفم"
  | "تقويم الأسنان"
  | "علاج الجذور"
  | "التركيبات"
  | "أمراض اللثة"
  | "أسنان الأطفال"
  | "التشخيص";

export interface Case {
  id: string;
  patient_id: string;
  // Masked fields (visible to all approved doctors)
  complaint: string;
  department: Department;
  governorate: string;
  city: string;
  age: number;
  gender: string;
  cost: number; // credits
  attachments_urls: string[];
  transportation_covered: boolean;
  ai_confidence: number;
  status: CaseStatus;
  // Revealed fields (only after unlock)
  assigned_doctor_id?: string;
  patient_name?: string; // revealed after unlock
  patient_phone?: string; // revealed after unlock
  patient_national_id?: string; // revealed after unlock
  // Completion
  patient_rating?: number;
  patient_review?: string;
  completed_at?: Date;
  // Dispute
  noshow_reported?: boolean;
  noshow_approved?: boolean;
  created_at: Date;
  updated_at: Date;
}

// ─── RECHARGE REQUEST ─────────────────────────────────────────────────────────
export type RechargeStatus = "pending" | "approved" | "rejected";

export interface RechargeRequest {
  id: string;
  doctor_id: string;
  doctor_name: string;
  sender_phone: string;
  receipt_image_url: string;
  requested_credits: number;
  amount_egp: number;
  status: RechargeStatus;
  admin_note?: string;
  created_at: Date;
  updated_at: Date;
}

// ─── SETTINGS ─────────────────────────────────────────────────────────────────
export interface AppSettings {
  vodafone_cash_number: string;
  instapay_address: string;
  credit_price_egp: number; // price per 1 credit in EGP
  department_prices: Record<Department, number>; // credits per dept
  max_active_cases: number;
  referral_bonus_credits: number;
}

// ─── AI RESULT ────────────────────────────────────────────────────────────────
export interface AIAnalysisResult {
  department: Department;
  confidence: number;
  reasoning: string;
}

// ─── WHATSAPP ─────────────────────────────────────────────────────────────────
export interface WhatsAppPayload {
  to: string; // phone number with country code
  type: "rating" | "approval" | "case_claimed" | "noshow";
  data: Record<string, string>;
}
