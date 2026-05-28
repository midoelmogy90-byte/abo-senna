import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  increment,
  runTransaction,
  Unsubscribe,
  QueryConstraint,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "./firebase";
import { Case, CaseStatus, Department } from "@/types";

// ─── CREATE CASE (called after AI analysis) ───────────────────────────────────
export interface CreateCasePayload {
  patient_id: string;
  complaint: string;
  department: Department;
  governorate: string;
  city: string;
  age: number;
  gender: string;
  cost: number;
  attachments: File[];
  transportation_covered: boolean;
  ai_confidence: number;
}

export async function createCase(payload: CreateCasePayload): Promise<string> {
  // Upload attachments
  const attachments_urls: string[] = [];
  for (const file of payload.attachments) {
    const fileRef = ref(
      storage,
      `case_attachments/${Date.now()}_${file.name}`
    );
    await uploadBytes(fileRef, file);
    const url = await getDownloadURL(fileRef);
    attachments_urls.push(url);
  }

  const caseData = {
    patient_id: payload.patient_id,
    complaint: payload.complaint,
    department: payload.department,
    governorate: payload.governorate,
    city: payload.city,
    age: payload.age,
    gender: payload.gender,
    cost: payload.cost,
    attachments_urls,
    transportation_covered: payload.transportation_covered,
    ai_confidence: payload.ai_confidence,
    status: "new" as CaseStatus,
    assigned_doctor_id: null,
    patient_name: null,   // hidden until unlock
    patient_phone: null,  // hidden until unlock
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
  };

  const ref2 = await addDoc(collection(db, "cases"), caseData);
  return ref2.id;
}

// ─── REAL-TIME CASES FEED (with optional filters) ────────────────────────────
export interface CaseFilters {
  governorate?: string;
  department?: Department;
  status?: CaseStatus;
}

export function subscribeToCases(
  filters: CaseFilters,
  callback: (cases: Case[]) => void
): Unsubscribe {
  const constraints: QueryConstraint[] = [orderBy("created_at", "desc")];

  if (filters.governorate && filters.governorate !== "الكل")
    constraints.push(where("governorate", "==", filters.governorate));
  if (filters.department && filters.department !== "الكل")
    constraints.push(where("department", "==", filters.department));
  if (filters.status)
    constraints.push(where("status", "==", filters.status));

  const q = query(collection(db, "cases"), ...constraints);

  return onSnapshot(q, (snapshot) => {
    const cases = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as Case[];
    callback(cases);
  });
}

// ─── UNLOCK CASE (deduct credits + reveal PII) ───────────────────────────────
export async function unlockCase(
  caseId: string,
  doctorId: string
): Promise<{ patient_name: string; patient_phone: string }> {
  const result = await runTransaction(db, async (tx) => {
    const caseRef  = doc(db, "cases", caseId);
    const userRef  = doc(db, "users", doctorId);
    const caseSnap = await tx.get(caseRef);
    const userSnap = await tx.get(userRef);

    if (!caseSnap.exists()) throw new Error("Case not found");
    if (!userSnap.exists()) throw new Error("User not found");

    const caseData = caseSnap.data() as Case;
    const userData = userSnap.data();

    if (caseData.status !== "new") throw new Error("CASE_NOT_AVAILABLE");
    if (userData.active_cases_count >= 3) throw new Error("MAX_ACTIVE_CASES");
    if (userData.wallet_balance < caseData.cost)
      throw new Error("INSUFFICIENT_CREDITS");

    // Get patient PII
    const patientRef  = doc(db, "patients", caseData.patient_id);
    const patientSnap = await tx.get(patientRef);
    if (!patientSnap.exists()) throw new Error("Patient not found");
    const patient = patientSnap.data();

    // Atomic update: deduct credits, increment active cases, claim case
    tx.update(userRef, {
      wallet_balance:     increment(-caseData.cost),
      active_cases_count: increment(1),
      updated_at:         serverTimestamp(),
    });

    tx.update(caseRef, {
      status:             "claimed",
      assigned_doctor_id: doctorId,
      patient_name:       patient.name,
      patient_phone:      patient.phone,
      updated_at:         serverTimestamp(),
    });

    return {
      patient_name:  patient.name as string,
      patient_phone: patient.phone as string,
    };
  });

  return result;
}

// ─── COMPLETE CASE ────────────────────────────────────────────────────────────
export async function completeCase(
  caseId: string,
  doctorId: string
): Promise<void> {
  await runTransaction(db, async (tx) => {
    const caseRef  = doc(db, "cases", caseId);
    const userRef  = doc(db, "users", doctorId);
    const caseSnap = await tx.get(caseRef);

    if (!caseSnap.exists()) throw new Error("Case not found");
    const caseData = caseSnap.data() as Case;

    if (caseData.assigned_doctor_id !== doctorId)
      throw new Error("NOT_AUTHORIZED");

    tx.update(caseRef, {
      status:       "completed",
      completed_at: serverTimestamp(),
      updated_at:   serverTimestamp(),
    });

    tx.update(userRef, {
      active_cases_count: increment(-1),
      updated_at:         serverTimestamp(),
    });
  });
}

// ─── REPORT NO-SHOW ───────────────────────────────────────────────────────────
export async function reportNoShow(
  caseId: string,
  doctorId: string
): Promise<void> {
  const caseRef  = doc(db, "cases", caseId);
  const caseSnap = await getDoc(caseRef);
  if (!caseSnap.exists()) throw new Error("Case not found");

  const data = caseSnap.data() as Case;
  if (data.assigned_doctor_id !== doctorId) throw new Error("NOT_AUTHORIZED");

  await updateDoc(caseRef, {
    noshow_reported: true,
    updated_at:      serverTimestamp(),
  });
}

// ─── SUBMIT PATIENT RATING ───────────────────────────────────────────────────
export async function submitPatientRating(
  caseId: string,
  rating: number,
  review: string
): Promise<void> {
  await runTransaction(db, async (tx) => {
    const caseRef  = doc(db, "cases", caseId);
    const caseSnap = await tx.get(caseRef);
    if (!caseSnap.exists()) throw new Error("Case not found");

    const caseData = caseSnap.data() as Case;
    const doctorId = caseData.assigned_doctor_id!;
    const userRef  = doc(db, "users", doctorId);
    const userSnap = await tx.get(userRef);
    if (!userSnap.exists()) throw new Error("Doctor not found");

    const u = userSnap.data();
    const newCount  = (u.rating_count || 0) + 1;
    const newRating = ((u.rating || 0) * (newCount - 1) + rating) / newCount;

    tx.update(caseRef, {
      patient_rating: rating,
      patient_review: review,
      updated_at:     serverTimestamp(),
    });

    tx.update(userRef, {
      rating:       parseFloat(newRating.toFixed(2)),
      rating_count: newCount,
      // Flag for admin if bad review
      flagged:      rating <= 2 ? true : false,
      updated_at:   serverTimestamp(),
    });
  });
}

// ─── GET SINGLE CASE ──────────────────────────────────────────────────────────
export async function getCase(caseId: string): Promise<Case | null> {
  const snap = await getDoc(doc(db, "cases", caseId));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Case;
}
