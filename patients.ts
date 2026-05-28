import {
  collection,
  doc,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import { Patient } from "@/types";

// ─── CREATE OR GET PATIENT ────────────────────────────────────────────────────
// Returns existing patient ID if national_id already registered
export async function createOrGetPatient(payload: {
  national_id: string;
  name: string;
  phone: string;
  age: number;
  gender: "ذكر" | "أنثى";
  governorate: string;
  city: string;
}): Promise<string> {
  // Check if patient already exists by national ID
  const q = query(
    collection(db, "patients"),
    where("national_id", "==", payload.national_id)
  );
  const existing = await getDocs(q);

  if (!existing.empty) {
    return existing.docs[0].id;
  }

  // Create new patient
  const patientRef = await addDoc(collection(db, "patients"), {
    ...payload,
    created_at: serverTimestamp(),
  });

  return patientRef.id;
}

// ─── GET PATIENT (for doctors after unlock) ───────────────────────────────────
// Note: Firestore security rules enforce that only the assigned doctor can read
export async function getPatientById(
  patientId: string
): Promise<Patient | null> {
  const { getDoc } = await import("firebase/firestore");
  const snap = await getDoc(doc(db, "patients", patientId));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Patient;
}
