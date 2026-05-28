import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  serverTimestamp,
  increment,
  runTransaction,
  Unsubscribe,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "./firebase";
import { RechargeRequest, RechargeStatus } from "@/types";

// ─── SUBMIT RECHARGE REQUEST ──────────────────────────────────────────────────
export async function submitRechargeRequest(payload: {
  doctorId: string;
  doctorName: string;
  senderPhone: string;
  receiptImage: File;
  requestedCredits: number;
  creditPriceEgp: number;
}): Promise<string> {
  // Upload receipt image
  const receiptRef = ref(
    storage,
    `recharge_receipts/${payload.doctorId}/${Date.now()}_receipt.jpg`
  );
  await uploadBytes(receiptRef, payload.receiptImage);
  const receipt_image_url = await getDownloadURL(receiptRef);

  const requestData = {
    doctor_id:         payload.doctorId,
    doctor_name:       payload.doctorName,
    sender_phone:      payload.senderPhone,
    receipt_image_url,
    requested_credits: payload.requestedCredits,
    amount_egp:        payload.requestedCredits * payload.creditPriceEgp,
    status:            "pending" as RechargeStatus,
    created_at:        serverTimestamp(),
    updated_at:        serverTimestamp(),
  };

  const docRef = await addDoc(
    collection(db, "recharge_requests"),
    requestData
  );
  return docRef.id;
}

// ─── APPROVE RECHARGE (Admin only — called via API route) ────────────────────
// This is done server-side in the API route for security
// lib function is a helper for the API route
export async function approveRechargeServerSide(
  requestId: string
): Promise<void> {
  await runTransaction(db, async (tx) => {
    const reqRef  = doc(db, "recharge_requests", requestId);
    const reqSnap = await tx.get(reqRef);
    if (!reqSnap.exists()) throw new Error("Request not found");

    const reqData = reqSnap.data() as RechargeRequest;
    if (reqData.status !== "pending") throw new Error("Already processed");

    const userRef = doc(db, "users", reqData.doctor_id);

    // Add credits to doctor wallet
    tx.update(userRef, {
      wallet_balance: increment(reqData.requested_credits),
      updated_at:     serverTimestamp(),
    });

    // Mark request approved
    tx.update(reqRef, {
      status:     "approved",
      updated_at: serverTimestamp(),
    });
  });
}

// ─── REJECT RECHARGE ──────────────────────────────────────────────────────────
export async function rejectRecharge(
  requestId: string,
  adminNote: string
): Promise<void> {
  await updateDoc(doc(db, "recharge_requests", requestId), {
    status:     "rejected",
    admin_note: adminNote,
    updated_at: serverTimestamp(),
  });
}

// ─── REAL-TIME RECHARGE REQUESTS (admin feed) ────────────────────────────────
export function subscribeToRechargeRequests(
  statusFilter: RechargeStatus | "all",
  callback: (requests: RechargeRequest[]) => void
): Unsubscribe {
  const constraints =
    statusFilter === "all"
      ? [orderBy("created_at", "desc")]
      : [where("status", "==", statusFilter), orderBy("created_at", "desc")];

  const q = query(collection(db, "recharge_requests"), ...constraints);

  return onSnapshot(q, (snap) => {
    const requests = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as RechargeRequest[];
    callback(requests);
  });
}

// ─── DOCTOR'S OWN RECHARGE HISTORY ───────────────────────────────────────────
export function subscribeToDoctorRechargeHistory(
  doctorId: string,
  callback: (requests: RechargeRequest[]) => void
): Unsubscribe {
  const q = query(
    collection(db, "recharge_requests"),
    where("doctor_id", "==", doctorId),
    orderBy("created_at", "desc")
  );

  return onSnapshot(q, (snap) => {
    callback(
      snap.docs.map((d) => ({ id: d.id, ...d.data() })) as RechargeRequest[]
    );
  });
}
