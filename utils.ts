// ─── REFERRAL CODE GENERATOR ─────────────────────────────────────────────────
export function generateReferralCode(name: string): string {
  const base = name
    .split(" ")[0]
    .toUpperCase()
    .replace(/[^A-Z\u0621-\u064A]/g, "")
    .slice(0, 6);
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${base}${rand}`;
}

// ─── FORMAT CREDITS ───────────────────────────────────────────────────────────
export function formatCredits(n: number): string {
  return `${n} ائتمان`;
}

// ─── FORMAT DATE (Arabic) ─────────────────────────────────────────────────────
export function formatDateAr(date: Date | { toDate: () => Date }): string {
  const d = date instanceof Date ? date : date.toDate();
  return d.toLocaleDateString("ar-EG", {
    year:  "numeric",
    month: "long",
    day:   "numeric",
  });
}

// ─── PHONE: ADD EGYPT COUNTRY CODE ───────────────────────────────────────────
export function toWhatsAppNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.startsWith("0")) return `+2${cleaned}`;
  if (cleaned.startsWith("2")) return `+${cleaned}`;
  return `+2${cleaned}`;
}

// ─── CLAMP ────────────────────────────────────────────────────────────────────
export function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

// ─── TRUNCATE TEXT ────────────────────────────────────────────────────────────
export function truncate(text: string, maxLength = 120): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

// ─── DEPARTMENT → CSS CLASS ───────────────────────────────────────────────────
export const DEPT_COLOR_MAP: Record<string, string> = {
  "جراحة الفم":    "dept-surgery",
  "تقويم الأسنان": "dept-ortho",
  "علاج الجذور":   "dept-endo",
  "التركيبات":     "dept-prosth",
  "أمراض اللثة":   "dept-perio",
  "أسنان الأطفال": "dept-pedodont",
  "التشخيص":       "dept-diagnostic",
};

// ─── GOVERNORATES LIST ────────────────────────────────────────────────────────
export const GOVERNORATES = [
  "القاهرة","الجيزة","الإسكندرية","الدقهلية","الشرقية","المنوفية",
  "الغربية","كفر الشيخ","الإسماعيلية","بورسعيد","السويس","دمياط",
  "البحيرة","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا",
  "الأقصر","أسوان","البحر الأحمر","مطروح","شمال سيناء","جنوب سيناء",
  "الوادي الجديد",
];

export const CITIES: Record<string, string[]> = {
  "القاهرة": ["مدينة نصر","المعادي","الزيتون","شبرا","حلوان","التجمع الخامس","مصر الجديدة","المطرية","عين شمس","النزهة"],
  "الجيزة":  ["الدقي","المهندسين","العجوزة","إمبابة","6 أكتوبر","الشيخ زايد","الهرم","فيصل"],
  "الإسكندرية": ["المنتزه","سيدي جابر","العجمي","الرمل","الجمرك","بحري","كرموز","المحطة"],
  "المنوفية": ["شبين الكوم","مينوف","أشمون","بركة السبع","تلا"],
  "الغربية":  ["طنطا","المحلة الكبرى","كفر الزيات","سمنود","زفتى"],
  "الدقهلية": ["المنصورة","طلخا","ميت غمر","بلقاس","منية النصر"],
  "الشرقية":  ["الزقازيق","العاشر من رمضان","أبو حماد","ههيا","بلبيس"],
};

export const DEPARTMENTS = [
  "جراحة الفم","تقويم الأسنان","علاج الجذور",
  "التركيبات","أمراض اللثة","أسنان الأطفال","التشخيص",
] as const;

export const ACADEMIC_LEVELS = [
  { value: "4th",    labelAr: "رابعة",    labelEn: "4th Year"  },
  { value: "5th",    labelAr: "خامسة",    labelEn: "5th Year"  },
  { value: "intern", labelAr: "امتياز",   labelEn: "Intern"    },
  { value: "master", labelAr: "ماجستير",  labelEn: "Master's"  },
] as const;

export const UNIVERSITIES = [
  "جامعة القاهرة","جامعة عين شمس","جامعة الإسكندرية","جامعة المنصورة",
  "جامعة أسيوط","جامعة طنطا","جامعة الزقازيق","جامعة بني سويف",
  "جامعة المنيا","جامعة سوهاج","جامعة قناة السويس","جامعة حلوان",
  "جامعة بدر","جامعة مصر للعلوم والتكنولوجيا","المستشفيات التعليمية",
];
