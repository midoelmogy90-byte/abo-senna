import {
  doc,
  getDoc,
  getDocs,
  updateDoc,
  collection,
  query,
  where,
  onSnapshot,
  serverTimestamp,
  increment,
  Unsubscribe,
  orderBy,
} from "firebase/firestore";
import { db } from "./firebase";
import { User, UserStatus } from "@/types";

// ─── GET USER ─────────────────────────────────────────────────────────────────
export async function getUser(uid: string): Promise<User | null> {
  const snap = await getDoc(doc(db, "users", uid));
  if (!snap.exists()) return null;
  return { uid, ...snap.data() } as User;
}

// ─── REAL-TIME USER LISTENER (for wallet balance changes) ────────────────────
export function subscribeToUser(
  uid: string,
  callback: (user: User) => void
): Unsubscribe {
  return onSnapshot(doc(db, "users", uid), (snap) => {
    if (snap.exists()) callback({ uid, ...snap.data() } as User);
  });
}

// ─── TOGGLE TRANSPORTATION PLEDGE ────────────────────────────────────────────
export async function updateTransportationPledge(
  uid: string,
  pledge: boolean
): Promise<void> {
  await updateDoc(doc(db, "users", uid), {
    transportation_pledge: pledge,
    updated_at:            serverTimestamp(),
  });
}

// ─── ADMIN: GET ALL DOCTORS ───────────────────────────────────────────────────
export function subscribeToAllDoctors(
  statusFilter: UserStatus | "all",
  callback: (doctors: User[]) => void
): Unsubscribe {
  const constraints =
    statusFilter === "all"
      ? [where("role", "==", "doctor"), orderBy("created_at", "desc")]
      : [
          where("role", "==", "doctor"),
          where("status", "==", statusFilter),
          orderBy("created_at", "desc"),
        ];

  const q = query(collection(db, "users"), ...constraints);

  return onSnapshot(q, (snap) => {
    callback(
      snap.docs.map((d) => ({ uid: d.id, ...d.data() })) as User[]
    );
  });
}

// ─── ADMIN: APPROVE DOCTOR ────────────────────────────────────────────────────
// Done via API route for security (verifies caller is admin)
export async function approveDoctorClientSide(uid: string): Promise<void> {
  const res = await fetch("/api/approve-doctor", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ doctorId: uid }),
  });
  if (!res.ok) throw new Error(await res.text());
}

// ─── ADMIN: REJECT DOCTOR ─────────────────────────────────────────────────────
export async function rejectDoctorClientSide(
  uid: string,
  reason: string
): Promise<void> {
  const res = await fetch("/api/approve-doctor", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ doctorId: uid, action: "reject", reason }),
  });
  if (!res.ok) throw new Error(await res.text());
}

// ─── ADMIN: APPROVE NO-SHOW (refund credits) ─────────────────────────────────
export async function approveNoShow(
  caseId: string,
  doctorId: string,
  credits: number
): Promise<void> {
  await updateDoc(doc(db, "users", doctorId), {
    wallet_balance:     increment(credits),
    active_cases_count: increment(-1),
    updated_at:         serverTimestamp(),
  });
  await updateDoc(doc(db, "cases", caseId), {
    noshow_approved: true,
    status:          "cancelled",
    updated_at:      serverTimestamp(),
  });
}

// ─── CHECK & AWARD VIP BADGE ──────────────────────────────────────────────────
export async function checkAndAwardVip(uid: string): Promise<void> {
  const user = await getUser(uid);
  if (!user) return;

  const shouldBeVip =
    user.transportation_pledge &&
    user.rating >= 4.5 &&
    user.rating_count >= 5;

  if (shouldBeVip && !user.is_vip) {
    await updateDoc(doc(db, "users", uid), {
      is_vip:     true,
      updated_at: serverTimestamp(),
    });
  }
}

// ─── REFERRAL: REWARD BOTH DOCTORS ON APPROVAL ───────────────────────────────
export async function processReferralReward(
  newDoctorId: string,
  referrerCode: string,
  bonusCredits: number
): Promise<void> {
  // Find referrer by code
  const q = query(
    collection(db, "users"),
    where("referral_code", "==", referrerCode)
  );
  const snap = await getDocs(q);
  if (snap.empty) return;

  const referrerId = snap.docs[0].id;

  // Credit both wallets
  await updateDoc(doc(db, "users", referrerId), {
    wallet_balance: increment(bonusCredits),
    updated_at:     serverTimestamp(),
  });
  await updateDoc(doc(db, "users", newDoctorId), {
    wallet_balance: increment(bonusCredits),
    updated_at:     serverTimestamp(),
  });
}
