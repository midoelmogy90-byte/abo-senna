import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
  updateProfile,
} from "firebase/auth";
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { auth, db, storage } from "./firebase";
import { User, AcademicLevel } from "@/types";
import { generateReferralCode } from "./utils";

// ─── DOCTOR REGISTRATION ─────────────────────────────────────────────────────
export interface RegisterDoctorPayload {
  email: string;
  password: string;
  name: string;
  phone: string;
  university: string;
  academic_level: AcademicLevel;
  id_image: File;
  referral_code?: string;
}

export async function registerDoctor(
  payload: RegisterDoctorPayload
): Promise<{ uid: string }> {
  // 1. Create Firebase Auth user
  const credential = await createUserWithEmailAndPassword(
    auth,
    payload.email,
    payload.password
  );
  const { uid } = credential.user;

  await updateProfile(credential.user, { displayName: payload.name });

  // 2. Upload ID image to Firebase Storage
  const idImageRef = ref(storage, `id_images/${uid}/${payload.id_image.name}`);
  await uploadBytes(idImageRef, payload.id_image);
  const id_image_url = await getDownloadURL(idImageRef);

  // 3. Build referral code
  const referral_code = generateReferralCode(payload.name);

  // 4. Save user document to Firestore
  const userDoc: Omit<User, "uid"> = {
    email: payload.email,
    name: payload.name,
    phone: payload.phone,
    role: "doctor",
    status: "pending", // must be approved by admin first
    academic_level: payload.academic_level,
    university: payload.university,
    id_image_url,
    wallet_balance: 0,
    active_cases_count: 0,
    is_vip: false,
    referral_code,
    referred_by: payload.referral_code || undefined,
    rating: 0,
    rating_count: 0,
    transportation_pledge: false,
    created_at: serverTimestamp() as unknown as Date,
    updated_at: serverTimestamp() as unknown as Date,
  };

  await setDoc(doc(db, "users", uid), userDoc);

  // 5. Notify admin via API (fire-and-forget)
  fetch("/api/whatsapp-notify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "new_doctor_registration",
      data: { name: payload.name, university: payload.university },
    }),
  }).catch(() => {});

  return { uid };
}

// ─── LOGIN ────────────────────────────────────────────────────────────────────
export async function loginDoctor(
  email: string,
  password: string
): Promise<User> {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const userSnap = await getDoc(doc(db, "users", credential.user.uid));

  if (!userSnap.exists()) throw new Error("User record not found");

  const userData = { uid: credential.user.uid, ...userSnap.data() } as User;

  if (userData.status === "pending") {
    await signOut(auth);
    throw new Error("PENDING_APPROVAL");
  }
  if (userData.status === "rejected") {
    await signOut(auth);
    throw new Error("ACCOUNT_REJECTED");
  }
  if (userData.status === "suspended") {
    await signOut(auth);
    throw new Error("ACCOUNT_SUSPENDED");
  }

  return userData;
}

// ─── LOGOUT ───────────────────────────────────────────────────────────────────
export async function logout(): Promise<void> {
  await signOut(auth);
}

// ─── GET CURRENT USER DATA ───────────────────────────────────────────────────
export async function getCurrentUserData(
  firebaseUser: FirebaseUser
): Promise<User | null> {
  const snap = await getDoc(doc(db, "users", firebaseUser.uid));
  if (!snap.exists()) return null;
  return { uid: firebaseUser.uid, ...snap.data() } as User;
}

// ─── AUTH STATE OBSERVER ─────────────────────────────────────────────────────
export function onAuthChange(
  callback: (user: FirebaseUser | null) => void
): () => void {
  return onAuthStateChanged(auth, callback);
}
