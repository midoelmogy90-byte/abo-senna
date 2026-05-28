# أبو سِنة 🦷 — Egypt Dental Care Network

A nationwide SaaS marketplace connecting dental patients with dental students and
postgraduates across all Egyptian universities.

---

## Stack

| Layer      | Technology |
|------------|-----------|
| Frontend   | Next.js 14 (App Router), React 18, Tailwind CSS |
| Animations | Framer Motion + Custom CSS Keyframes |
| Database   | Firebase Firestore |
| Auth       | Firebase Authentication |
| Storage    | Firebase Storage |
| AI         | Google Gemini 1.5 Flash |
| Hosting    | Vercel |
| Notifications | WhatsApp Business API (simulated) |

---

## Project Structure

```
abo-senna/
├── app/
│   ├── layout.tsx                    # Root layout + AuthProvider
│   ├── globals.css                   # Design system CSS
│   ├── page.tsx                      # → Patient landing page
│   ├── (auth)/
│   │   ├── register/page.tsx         # Doctor registration
│   │   └── login/page.tsx            # Doctor login
│   ├── dashboard/
│   │   ├── doctor/page.tsx           # Doctor dashboard
│   │   └── admin/page.tsx            # Admin dashboard
│   └── api/
│       ├── analyze-complaint/        # Gemini AI classification
│       ├── approve-doctor/           # Admin: approve/reject doctor
│       ├── approve-recharge/         # Admin: approve wallet recharge
│       ├── unlock-case/              # Doctor: pay credits + reveal PII
│       ├── complete-case/            # Doctor: mark case done + WhatsApp
│       └── whatsapp-notify/          # General WhatsApp webhook
├── lib/
│   ├── firebase.ts                   # Client SDK init
│   ├── firebase-admin.ts             # Admin SDK init (server only)
│   ├── auth.ts                       # Registration, login, logout
│   ├── cases.ts                      # Cases CRUD + real-time
│   ├── patients.ts                   # Patients CRUD
│   ├── wallet.ts                     # Recharge requests
│   ├── users.ts                      # Users/Doctors CRUD
│   ├── settings.ts                   # App settings
│   └── utils.ts                      # Helpers, constants
├── hooks/
│   ├── useAuth.tsx                   # Auth context + hook
│   ├── useCases.ts                   # Real-time cases + unlock/complete
│   └── useWallet.ts                  # Real-time wallet + recharge
├── types/
│   └── index.ts                      # All TypeScript interfaces
├── firestore.rules                   # Firestore security rules
├── storage.rules                     # Storage security rules
└── .env.local.example                # Required env variables
```

---

## Setup (Step by Step)

### 1. Prerequisites
```bash
node --version   # needs v18+
npm --version    # needs v9+
```

### 2. Clone & Install
```bash
git clone <your-repo>
cd abo-senna
npm install
```

### 3. Firebase Setup

1. Go to https://console.firebase.google.com
2. Create project → name it `abo-senna`
3. Enable these services:
   - **Authentication** → Email/Password provider
   - **Firestore Database** → Production mode
   - **Storage** → Default settings
4. Register a Web App → copy the config
5. Go to **Project Settings → Service Accounts → Generate new private key**
   - Download the JSON file (this is your Admin SDK key)

### 4. Deploy Security Rules
```bash
npm install -g firebase-tools
firebase login
firebase init   # select Firestore + Storage, use existing project
firebase deploy --only firestore:rules,storage
```

### 5. Environment Variables
```bash
cp .env.local.example .env.local
```

Fill in `.env.local`:
- `NEXT_PUBLIC_FIREBASE_*` → from Firebase Web App config
- `FIREBASE_SERVICE_ACCOUNT_KEY` → paste the entire service account JSON as one line
- `GEMINI_API_KEY` → from https://aistudio.google.com/app/apikey

### 6. Create Admin Account

After first run, create an admin user manually in Firestore:
1. Register a user via the app
2. In Firebase Console → Firestore → `users` collection
3. Find the new user document → edit `role` to `"admin"` and `status` to `"approved"`

### 7. Initialize Settings

In Firestore, create `settings/app` document:
```json
{
  "vodafone_cash_number": "01098765432",
  "instapay_address": "abosenna@instapay",
  "credit_price_egp": 5,
  "department_prices": {
    "جراحة الفم": 3,
    "تقويم الأسنان": 5,
    "علاج الجذور": 4,
    "التركيبات": 6,
    "أمراض اللثة": 3,
    "أسنان الأطفال": 2,
    "التشخيص": 2
  },
  "max_active_cases": 3,
  "referral_bonus_credits": 5
}
```

### 8. Run Locally
```bash
npm run dev
# → http://localhost:3000
```

### 9. Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add all .env.local variables to Vercel dashboard:
# Project Settings → Environment Variables
```

---

## Key Business Logic

| Rule | Implementation |
|------|---------------|
| Doctors need approval before dashboard access | `status: "pending"` check in `loginDoctor()` |
| Max 3 active cases per doctor | Enforced in `unlock-case` API route transaction |
| Credits deducted atomically | `runTransaction` in `unlock-case` route |
| PII revealed only after unlock | Server writes `patient_name/phone` to case doc via Admin SDK |
| Referral bonus on approval | `processReferralReward()` called in `approve-doctor` route |
| VIP badge auto-awarded | Checked after every case completion in `complete-case` route |
| No-show refund requires admin | `noshow_reported` flag → admin reviews → calls `approveNoShow()` |

---

## WhatsApp Integration

Currently **simulated** — messages are logged to console.

To go live, set `WHATSAPP_WEBHOOK_URL` to your provider endpoint:
- **Twilio**: `https://api.twilio.com/2010-04-01/Accounts/{SID}/Messages.json`
- **360dialog**: `https://waba.360dialog.io/v1/messages`  
- **Meta Cloud API**: `https://graph.facebook.com/v19.0/{PHONE_ID}/messages`

---

## Security Notes

- PII fields (`patient_phone`, `patient_national_id`) are **never readable by client** — only written server-side via Admin SDK
- All credit operations use Firestore **transactions** (atomic, no race conditions)
- Admin API routes verify Firebase ID token on every request
- Storage rules enforce file size limits and image-only uploads
