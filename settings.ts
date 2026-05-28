import {
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  serverTimestamp,
  Unsubscribe,
} from "firebase/firestore";
import { db } from "./firebase";
import { AppSettings, Department } from "@/types";

const SETTINGS_DOC = "settings/app";

// ─── DEFAULT SETTINGS ─────────────────────────────────────────────────────────
export const DEFAULT_SETTINGS: AppSettings = {
  vodafone_cash_number:  "01098765432",
  instapay_address:      "abosenna@instapay",
  credit_price_egp:      5,
  department_prices: {
    "جراحة الفم":    3,
    "تقويم الأسنان": 5,
    "علاج الجذور":   4,
    "التركيبات":     6,
    "أمراض اللثة":   3,
    "أسنان الأطفال": 2,
    "التشخيص":       2,
  },
  max_active_cases:       3,
  referral_bonus_credits: 5,
};

// ─── GET SETTINGS (one-time) ──────────────────────────────────────────────────
export async function getSettings(): Promise<AppSettings> {
  const snap = await getDoc(doc(db, "settings", "app"));
  if (!snap.exists()) {
    // Initialize with defaults on first run
    await setDoc(doc(db, "settings", "app"), {
      ...DEFAULT_SETTINGS,
      updated_at: serverTimestamp(),
    });
    return DEFAULT_SETTINGS;
  }
  return snap.data() as AppSettings;
}

// ─── REAL-TIME SETTINGS ───────────────────────────────────────────────────────
export function subscribeToSettings(
  callback: (settings: AppSettings) => void
): Unsubscribe {
  return onSnapshot(doc(db, "settings", "app"), (snap) => {
    if (snap.exists()) callback(snap.data() as AppSettings);
  });
}

// ─── UPDATE SETTINGS (admin only) ────────────────────────────────────────────
export async function updateSettings(
  partial: Partial<AppSettings>
): Promise<void> {
  await setDoc(
    doc(db, "settings", "app"),
    { ...partial, updated_at: serverTimestamp() },
    { merge: true }
  );
}

// ─── GET DEPARTMENT PRICE ─────────────────────────────────────────────────────
export async function getDepartmentPrice(
  department: Department
): Promise<number> {
  const settings = await getSettings();
  return settings.department_prices[department] ?? 3;
}
