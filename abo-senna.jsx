import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const C = {
  navy: "#0B1C3A",
  navyMid: "#132847",
  navyLight: "#1E3A5F",
  emerald: "#1A6B4A",
  emeraldMid: "#22875E",
  emeraldLight: "#2EAD78",
  emeraldGlow: "#3DD68C",
  cream: "#F5F0E8",
  creamDark: "#EDE7D9",
  creamDeep: "#E0D9CC",
  gold: "#C9A84C",
  goldLight: "#F0C96B",
  red: "#E03434",
  redGlow: "#FF4444",
  white: "#FDFAF5",
  textDark: "#0B1C3A",
  textMid: "#2C4A6E",
  textLight: "#5E7A96",
};

const style = document.createElement("style");
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&family=Playfair+Display:wght@700;900&family=JetBrains+Mono:wght@400;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  
  body {
    font-family: 'Tajawal', sans-serif;
    background: ${C.cream};
    color: ${C.textDark};
    overflow-x: hidden;
  }

  :root {
    --navy: ${C.navy};
    --emerald: ${C.emerald};
    --emeraldMid: ${C.emeraldMid};
    --emeraldLight: ${C.emeraldLight};
    --cream: ${C.cream};
    --gold: ${C.gold};
    --red: ${C.red};
  }

  /* ── BEACON ANIMATION ── */
  @keyframes beacon-pulse {
    0%   { transform: scale(1);   opacity: 0.9; }
    50%  { transform: scale(1.3); opacity: 0.6; }
    100% { transform: scale(1);   opacity: 0.9; }
  }
  @keyframes ripple-1 {
    0%   { transform: scale(1);   opacity: 0.7; }
    100% { transform: scale(3.5); opacity: 0; }
  }
  @keyframes ripple-2 {
    0%   { transform: scale(1);   opacity: 0.5; }
    100% { transform: scale(5);   opacity: 0; }
  }
  @keyframes ripple-3 {
    0%   { transform: scale(1);   opacity: 0.3; }
    100% { transform: scale(7);   opacity: 0; }
  }
  .beacon-dot { animation: beacon-pulse 1.4s ease-in-out infinite; }
  .ripple-1 { animation: ripple-1 2s ease-out infinite; }
  .ripple-2 { animation: ripple-2 2s ease-out infinite 0.6s; }
  .ripple-3 { animation: ripple-3 2s ease-out infinite 1.2s; }

  /* ── FLOAT IN ── */
  @keyframes floatIn {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideRight {
    from { opacity: 0; transform: translateX(-20px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeScale {
    from { opacity: 0; transform: scale(0.95); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes gradientShift {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes countUp {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes borderGlow {
    0%, 100% { box-shadow: 0 0 0 0 rgba(62, 214, 140, 0.4); }
    50%       { box-shadow: 0 0 0 8px rgba(62, 214, 140, 0); }
  }
  @keyframes walletPulse {
    0%, 100% { transform: scale(1); }
    50%       { transform: scale(1.04); }
  }

  .float-in { animation: floatIn 0.5s ease forwards; }
  .slide-right { animation: slideRight 0.4s ease forwards; }
  .fade-scale { animation: fadeScale 0.35s ease forwards; }

  /* ── SCROLLBAR ── */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: ${C.creamDark}; }
  ::-webkit-scrollbar-thumb { background: ${C.emeraldMid}; border-radius: 3px; }

  /* ── GLASS CARD ── */
  .glass {
    background: rgba(255,255,255,0.55);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(255,255,255,0.7);
  }

  /* ── GRADIENT TEXT ── */
  .gradient-text {
    background: linear-gradient(135deg, ${C.emeraldLight} 0%, ${C.emeraldGlow} 50%, ${C.gold} 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ── NAV ACTIVE ── */
  .nav-active {
    background: linear-gradient(135deg, ${C.emeraldMid}, ${C.emeraldLight});
    color: white !important;
    box-shadow: 0 4px 14px rgba(34,135,94,0.35);
  }

  /* ── CHIP ── */
  .chip {
    padding: 6px 14px;
    border-radius: 50px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    border: 1.5px solid transparent;
    transition: all 0.2s ease;
    white-space: nowrap;
  }
  .chip-active {
    background: linear-gradient(135deg, ${C.emeraldMid}, ${C.emeraldLight});
    color: white;
    border-color: transparent;
    box-shadow: 0 3px 10px rgba(34,135,94,0.3);
  }
  .chip-inactive {
    background: white;
    color: ${C.textMid};
    border-color: ${C.creamDeep};
  }
  .chip-inactive:hover {
    border-color: ${C.emeraldLight};
    color: ${C.emerald};
  }

  /* ── BTN PRIMARY ── */
  .btn-primary {
    background: linear-gradient(135deg, ${C.emerald} 0%, ${C.emeraldLight} 100%);
    color: white;
    border: none;
    border-radius: 12px;
    padding: 14px 28px;
    font-family: 'Tajawal', sans-serif;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.25s ease;
    box-shadow: 0 4px 15px rgba(26,107,74,0.3);
    position: relative;
    overflow: hidden;
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(26,107,74,0.45);
  }
  .btn-primary:active { transform: translateY(0); }

  .btn-navy {
    background: linear-gradient(135deg, ${C.navyMid} 0%, ${C.navyLight} 100%);
    color: white;
    border: none;
    border-radius: 12px;
    padding: 12px 22px;
    font-family: 'Tajawal', sans-serif;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.25s ease;
    box-shadow: 0 4px 14px rgba(11,28,58,0.25);
  }
  .btn-navy:hover { transform: translateY(-2px); box-shadow: 0 8px 22px rgba(11,28,58,0.35); }

  .btn-gold {
    background: linear-gradient(135deg, ${C.gold}, ${C.goldLight});
    color: ${C.navy};
    border: none;
    border-radius: 10px;
    padding: 10px 20px;
    font-family: 'Tajawal', sans-serif;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-gold:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(201,168,76,0.4); }

  .btn-outline {
    background: transparent;
    color: ${C.emerald};
    border: 2px solid ${C.emerald};
    border-radius: 10px;
    padding: 10px 20px;
    font-family: 'Tajawal', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-outline:hover { background: ${C.emerald}; color: white; }

  /* ── INPUT ── */
  .field {
    width: 100%;
    padding: 14px 16px;
    border: 2px solid ${C.creamDeep};
    border-radius: 12px;
    font-family: 'Tajawal', sans-serif;
    font-size: 15px;
    background: white;
    color: ${C.textDark};
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
  }
  .field:focus {
    border-color: ${C.emeraldLight};
    box-shadow: 0 0 0 4px rgba(46,173,120,0.12);
  }
  .field-rtl { text-align: right; direction: rtl; }

  /* ── CASE CARD ── */
  .case-card {
    background: white;
    border-radius: 16px;
    border: 1.5px solid ${C.creamDeep};
    padding: 20px;
    transition: all 0.25s ease;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  .case-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 4px; height: 100%;
    background: linear-gradient(180deg, ${C.emeraldLight}, ${C.emeraldMid});
    border-radius: 4px 0 0 4px;
  }
  .case-card:hover {
    border-color: ${C.emeraldLight};
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(26,107,74,0.12);
  }

  /* ── STATUS BADGE ── */
  .badge {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 4px 10px;
    border-radius: 50px;
    font-size: 12px;
    font-weight: 700;
  }
  .badge-pending  { background: #FFF3CD; color: #856404; }
  .badge-active   { background: #D1FAE5; color: #065F46; }
  .badge-complete { background: #DBEAFE; color: #1E40AF; }
  .badge-rejected { background: #FEE2E2; color: #991B1B; }
  .badge-vip      { background: linear-gradient(135deg, ${C.gold}, ${C.goldLight}); color: ${C.navy}; }

  /* ── STAT CARD ── */
  .stat-card {
    background: white;
    border-radius: 16px;
    padding: 20px;
    border: 1.5px solid ${C.creamDeep};
    display: flex; align-items: center; gap: 14px;
    animation: countUp 0.5s ease both;
    transition: all 0.2s;
  }
  .stat-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.07); }
  .stat-icon {
    width: 48px; height: 48px;
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px;
    flex-shrink: 0;
  }

  /* ── WALLET CARD ── */
  .wallet-card {
    background: linear-gradient(135deg, ${C.navy} 0%, ${C.navyLight} 60%, ${C.emerald} 100%);
    border-radius: 20px;
    padding: 24px;
    color: white;
    position: relative;
    overflow: hidden;
    animation: walletPulse 3s ease-in-out infinite;
  }
  .wallet-card::after {
    content: '';
    position: absolute;
    top: -40px; right: -40px;
    width: 130px; height: 130px;
    background: rgba(255,255,255,0.06);
    border-radius: 50%;
  }
  .wallet-card::before {
    content: '';
    position: absolute;
    bottom: -20px; left: 30px;
    width: 80px; height: 80px;
    background: rgba(255,255,255,0.04);
    border-radius: 50%;
  }

  /* ── SIDEBAR ── */
  .sidebar {
    width: 260px; min-height: 100vh;
    background: linear-gradient(180deg, ${C.navy} 0%, ${C.navyMid} 60%, ${C.navyLight} 100%);
    padding: 24px 16px;
    position: fixed; top: 0; left: 0;
    display: flex; flex-direction: column; gap: 6px;
    z-index: 100;
    overflow-y: auto;
  }

  /* ── TOPBAR ── */
  .topbar {
    background: rgba(245,240,232,0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid ${C.creamDeep};
    padding: 12px 24px;
    position: sticky; top: 0;
    z-index: 50;
    display: flex; align-items: center; justify-content: space-between;
  }

  /* ── MOBILE NAV ── */
  .mobile-nav {
    position: fixed; bottom: 0; left: 0; right: 0;
    background: white;
    border-top: 1px solid ${C.creamDeep};
    display: flex;
    z-index: 100;
    box-shadow: 0 -4px 20px rgba(0,0,0,0.08);
  }
  .mobile-nav-item {
    flex: 1; padding: 10px 4px;
    display: flex; flex-direction: column; align-items: center; gap: 3px;
    font-size: 10px; font-weight: 600; color: ${C.textLight};
    cursor: pointer; transition: color 0.2s;
    border: none; background: none; font-family: 'Tajawal', sans-serif;
  }
  .mobile-nav-item.active { color: ${C.emerald}; }
  .mobile-nav-item svg { width: 22px; height: 22px; }

  /* ── UPLOAD ZONE ── */
  .upload-zone {
    border: 2px dashed ${C.creamDeep};
    border-radius: 14px;
    padding: 28px;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s;
    background: ${C.cream};
  }
  .upload-zone:hover {
    border-color: ${C.emeraldLight};
    background: rgba(46,173,120,0.04);
  }

  /* ── RATING STARS ── */
  .star { cursor: pointer; transition: transform 0.15s; font-size: 22px; }
  .star:hover { transform: scale(1.2); }

  /* ── HEATMAP ── */
  .heatmap-cell {
    border-radius: 8px;
    transition: all 0.3s;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 700; color: white;
  }
  .heatmap-cell:hover { transform: scale(1.05); }

  /* ── TOAST ── */
  .toast {
    position: fixed; bottom: 90px; left: 50%; transform: translateX(-50%);
    background: ${C.navy};
    color: white;
    padding: 12px 24px;
    border-radius: 50px;
    font-size: 14px; font-weight: 600;
    z-index: 999;
    animation: floatIn 0.3s ease, fadeOut 0.3s ease 2.5s forwards;
    box-shadow: 0 8px 30px rgba(0,0,0,0.25);
    border-left: 3px solid ${C.emeraldLight};
    white-space: nowrap;
  }
  @keyframes fadeOut {
    to { opacity: 0; transform: translateX(-50%) translateY(10px); }
  }

  /* ── MODAL OVERLAY ── */
  .modal-overlay {
    position: fixed; inset: 0;
    background: rgba(11,28,58,0.65);
    backdrop-filter: blur(4px);
    z-index: 200;
    display: flex; align-items: flex-end; justify-content: center;
    padding: 0;
  }
  .modal-sheet {
    background: white;
    border-radius: 24px 24px 0 0;
    width: 100%; max-width: 640px;
    max-height: 88vh;
    overflow-y: auto;
    padding: 28px 24px 40px;
    animation: slideUp 0.35s cubic-bezier(0.34,1.56,0.64,1);
  }
  @keyframes slideUp {
    from { transform: translateY(100%); }
    to   { transform: translateY(0); }
  }

  /* ── HERO BG ── */
  .hero-bg {
    background: linear-gradient(160deg, ${C.navy} 0%, ${C.navyMid} 35%, ${C.emerald} 100%);
    background-size: 200% 200%;
    animation: gradientShift 8s ease infinite;
    position: relative;
    overflow: hidden;
  }
  .hero-bg::before {
    content: '';
    position: absolute; inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  }

  /* ── SHIMMER LOADING ── */
  .shimmer {
    background: linear-gradient(90deg, ${C.creamDark} 25%, ${C.cream} 50%, ${C.creamDark} 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 8px;
  }

  /* ── DEPARTMENT COLORS ── */
  .dept-surgery    { background: #FEE2E2; color: #991B1B; }
  .dept-ortho      { background: #EDE9FE; color: #5B21B6; }
  .dept-endo       { background: #D1FAE5; color: #065F46; }
  .dept-prosth     { background: #DBEAFE; color: #1E40AF; }
  .dept-perio      { background: #FEF3C7; color: #92400E; }
  .dept-pedodont   { background: #FCE7F3; color: #9D174D; }
  .dept-diagnostic { background: #F0FDF4; color: #14532D; }

  /* ── PROGRESS BAR ── */
  .progress-bar {
    height: 6px; border-radius: 3px;
    background: ${C.creamDeep};
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, ${C.emeraldMid}, ${C.emeraldGlow});
    border-radius: 3px;
    transition: width 0.8s cubic-bezier(0.34,1.56,0.64,1);
  }

  /* ── VIP BADGE ── */
  .vip-badge {
    background: linear-gradient(135deg, ${C.gold}, ${C.goldLight});
    color: ${C.navy};
    font-size: 11px;
    font-weight: 800;
    padding: 3px 9px;
    border-radius: 50px;
    letter-spacing: 0.5px;
  }

  /* ── TABLE ── */
  .admin-table { width: 100%; border-collapse: collapse; }
  .admin-table th {
    text-align: left;
    padding: 12px 16px;
    font-size: 12px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.5px;
    color: ${C.textLight};
    background: ${C.creamDark};
    border-bottom: 1px solid ${C.creamDeep};
  }
  .admin-table td {
    padding: 14px 16px;
    font-size: 14px;
    border-bottom: 1px solid ${C.creamDeep};
    vertical-align: middle;
  }
  .admin-table tr:hover td { background: ${C.cream}; }

  /* Responsive */
  @media (max-width: 768px) {
    .sidebar { display: none; }
    .main-content { margin-left: 0 !important; }
  }
  @media (min-width: 769px) {
    .mobile-nav { display: none; }
    .main-content { margin-left: 260px; }
  }
`;
document.head.appendChild(style);

// ─── DATA ────────────────────────────────────────────────────────────────────
const GOVERNORATES = ["القاهرة","الجيزة","الإسكندرية","الدقهلية","الشرقية","المنوفية","الغربية","كفر الشيخ","الإسماعيلية","بورسعيد","السويس","دمياط","البحيرة","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","مطروح","شمال سيناء","جنوب سيناء","الوادي الجديد"];
const CITIES = {
  "القاهرة": ["مدينة نصر","المعادي","الزيتون","شبرا","حلوان","التجمع الخامس","مصر الجديدة","المطرية"],
  "الجيزة": ["الدقي","المهندسين","العجوزة","إمبابة","6 أكتوبر","الشيخ زايد"],
  "الإسكندرية": ["المنتزه","سيدي جابر","العجمي","الرمل","الجمرك","بحري"],
};
const DEPARTMENTS = ["جراحة الفم","تقويم الأسنان","علاج الجذور","التركيبات","أمراض اللثة","أسنان الأطفال","التشخيص"];
const DEPT_EN = { "جراحة الفم":"Surgery","تقويم الأسنان":"Ortho","علاج الجذور":"Endo","التركيبات":"Prosth","أمراض اللثة":"Perio","أسنان الأطفال":"Pedodont","التشخيص":"Diagnostic" };
const DEPT_COLORS = { "جراحة الفم":"dept-surgery","تقويم الأسنان":"dept-ortho","علاج الجذور":"dept-endo","التركيبات":"dept-prosth","أمراض اللثة":"dept-perio","أسنان الأطفال":"dept-pedodont","التشخيص":"dept-diagnostic" };

const MOCK_CASES = [
  { id: "c1", complaint: "ألم شديد في ضرس العقل مع تورم في اللثة المحيطة به منذ أسبوع", department: "جراحة الفم", governorate: "القاهرة", city: "مدينة نصر", age: 24, gender: "ذكر", credits: 3, status: "new", attachments: 2, aiConfidence: 94 },
  { id: "c2", complaint: "أسنان أمامية غير منتظمة وبروز في الفك العلوي مع صعوبة في العض", department: "تقويم الأسنان", governorate: "الجيزة", city: "الدقي", age: 19, gender: "أنثى", credits: 5, status: "new", attachments: 3, aiConfidence: 88 },
  { id: "c3", complaint: "حساسية مؤلمة جداً عند تناول أي شيء بارد أو حار في الضرس الخلفي", department: "علاج الجذور", governorate: "الإسكندرية", city: "المنتزه", age: 35, gender: "أنثى", credits: 4, status: "claimed", assignedTo: "د. أحمد محمود", attachments: 1, aiConfidence: 91 },
  { id: "c4", complaint: "فقدان ضرس علوي أمامي منذ سنة وأحتاج تركيب بديل عاجل", department: "التركيبات", governorate: "القاهرة", city: "المعادي", age: 45, gender: "ذكر", credits: 6, status: "new", attachments: 0, aiConfidence: 97 },
  { id: "c5", complaint: "نزيف مستمر في اللثة عند التفريش مع رائحة كريهة ورغم العناية اليومية", department: "أمراض اللثة", governorate: "الشرقية", city: "الزقازيق", age: 38, gender: "ذكر", credits: 3, status: "new", attachments: 1, aiConfidence: 85 },
  { id: "c6", complaint: "طفل 7 سنوات لديه سن لبنية متحركة منذ أسابيع ولا تسقط", department: "أسنان الأطفال", governorate: "المنوفية", city: "شبين الكوم", age: 7, gender: "ذكر", credits: 2, status: "completed", attachments: 0, aiConfidence: 99 },
];

const MOCK_DOCTORS = [
  { id: "d1", name: "د. أحمد محمود رضا", university: "جامعة القاهرة", level: "5th Year", status: "approved", wallet: 12, rating: 4.8, activeCases: 2, isVip: true, referralCode: "AHMED2024" },
  { id: "d2", name: "د. منى سعد إبراهيم", university: "جامعة عين شمس", level: "Intern", status: "pending", wallet: 0, rating: 0, activeCases: 0, isVip: false, referralCode: "MONA2024" },
  { id: "d3", name: "د. خالد عمر فاروق", university: "جامعة الإسكندرية", level: "Master's", status: "approved", wallet: 28, rating: 4.5, activeCases: 1, isVip: false, referralCode: "KHALED2024" },
];

const MOCK_RECHARGE_REQUESTS = [
  { id: "r1", doctor: "د. محمد علي حسن", amount: "50 جنيه", credits: 10, phone: "01012345678", status: "pending", date: "2024-01-15" },
  { id: "r2", doctor: "د. سارة أحمد نور", amount: "100 جنيه", credits: 20, phone: "01123456789", status: "pending", date: "2024-01-16" },
  { id: "r3", doctor: "د. عمر محمود طه", amount: "25 جنيه", credits: 5, phone: "01234567890", status: "approved", date: "2024-01-14" },
];

const HEATMAP_DATA = [
  { gov: "القاهرة", demand: 89, supply: 72 }, { gov: "الجيزة", demand: 65, supply: 48 },
  { gov: "الإسكندرية", demand: 71, supply: 55 }, { gov: "الدقهلية", demand: 32, supply: 18 },
  { gov: "الشرقية", demand: 28, supply: 12 }, { gov: "المنوفية", demand: 22, supply: 8 },
  { gov: "الغربية", demand: 19, supply: 15 }, { gov: "أسيوط", demand: 15, supply: 6 },
  { gov: "سوهاج", demand: 12, supply: 4 }, { gov: "قنا", demand: 9, supply: 3 },
];

// ─── BEACON LOGO COMPONENT ────────────────────────────────────────────────────
const BeaconLogo = ({ size = 44, showName = true }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <svg width={size} height={size * 1.1} viewBox="0 0 44 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Tooth body */}
      <path d="M8 20 C8 10, 16 4, 22 4 C28 4, 36 10, 36 20 C36 26, 33 30, 31 34 C29 38, 28 44, 26 44 C24 44, 23 40, 22 36 C21 40, 20 44, 18 44 C16 44, 15 38, 13 34 C11 30, 8 26, 8 20Z"
        fill={`url(#toothGrad)`} stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
      {/* Tooth roots detail */}
      <path d="M17 38 C17 40, 18 43, 19 44" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M25 38 C25 40, 24 43, 23 44" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round"/>
      {/* Location pin overlay */}
      <g transform="translate(14, 8)">
        <path d="M8 0 C3.6 0 0 3.6 0 8 C0 14 8 22 8 22 C8 22 16 14 16 8 C16 3.6 12.4 0 8 0Z"
          fill={C.navy} fillOpacity="0.85" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/>
        {/* Ripple circles */}
        <circle className="ripple-3" cx="8" cy="8" r="3" fill="none" stroke={C.redGlow} strokeWidth="1" opacity="0.3"/>
        <circle className="ripple-2" cx="8" cy="8" r="2.5" fill="none" stroke={C.redGlow} strokeWidth="1.2" opacity="0.5"/>
        <circle className="ripple-1" cx="8" cy="8" r="2" fill="none" stroke={C.red} strokeWidth="1.5" opacity="0.7"/>
        {/* Red dot */}
        <circle className="beacon-dot" cx="8" cy="8" r="3" fill={C.red}/>
        <circle cx="8" cy="8" r="1.5" fill="white" opacity="0.9"/>
      </g>
      <defs>
        <linearGradient id="toothGrad" x1="8" y1="4" x2="36" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={C.emeraldLight}/>
          <stop offset="100%" stopColor={C.emeraldMid}/>
        </linearGradient>
      </defs>
    </svg>
    {showName && (
      <div>
        <div style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 20, fontWeight: 900, color: "white", lineHeight: 1.1, direction: "rtl" }}>
          أبو <span style={{ color: C.emeraldGlow }}>سِنة</span>
        </div>
        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.55)", letterSpacing: "1.5px", textTransform: "uppercase", fontFamily: "JetBrains Mono, monospace" }}>
          Dental Network
        </div>
      </div>
    )}
  </div>
);

// ─── TOAST ────────────────────────────────────────────────────────────────────
const Toast = ({ msg, onDone }) => {
  useEffect(() => { const t = setTimeout(onDone, 2900); return () => clearTimeout(t); }, []);
  return <div className="toast">{msg}</div>;
};

// ─── STEP INDICATOR ──────────────────────────────────────────────────────────
const StepIndicator = ({ steps, current }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 28 }}>
    {steps.map((s, i) => (
      <div key={i} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : 0 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{
            width: 32, height: 32, borderRadius: "50%",
            background: i <= current ? `linear-gradient(135deg, ${C.emeraldMid}, ${C.emeraldLight})` : C.creamDeep,
            color: i <= current ? "white" : C.textLight,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 700,
            boxShadow: i === current ? `0 0 0 4px rgba(46,173,120,0.2)` : "none",
            transition: "all 0.3s"
          }}>{i < current ? "✓" : i + 1}</div>
          <span style={{ fontSize: 10, color: i <= current ? C.emerald : C.textLight, fontWeight: 600, whiteSpace: "nowrap" }}>{s}</span>
        </div>
        {i < steps.length - 1 && (
          <div style={{ flex: 1, height: 2, background: i < current ? C.emeraldLight : C.creamDeep, margin: "0 4px", marginBottom: 16, transition: "background 0.3s" }}/>
        )}
      </div>
    ))}
  </div>
);

// ─── PATIENT LANDING PAGE ─────────────────────────────────────────────────────
const PatientPage = ({ onToast }) => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", nationalId: "", age: "", gender: "", governorate: "", city: "", complaint: "", transportation: false });
  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const cities = CITIES[form.governorate] || [];
  const upd = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const analyzeComplaint = async () => {
    if (!form.complaint.trim()) return;
    setAnalyzing(true);
    await new Promise(r => setTimeout(r, 1800));
    const deptIdx = Math.floor(Math.random() * DEPARTMENTS.length);
    setAiResult({ department: DEPARTMENTS[deptIdx], confidence: 85 + Math.floor(Math.random() * 14) });
    setAnalyzing(false);
    setStep(2);
  };

  if (submitted) return (
    <div style={{ minHeight: "100vh", background: C.cream, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ textAlign: "center", maxWidth: 420, animation: "fadeScale 0.5s ease" }} className="fade-scale">
        <div style={{ fontSize: 72, marginBottom: 16 }}>🦷</div>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: `linear-gradient(135deg, ${C.emeraldMid}, ${C.emeraldLight})`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 36, boxShadow: `0 10px 30px rgba(34,135,94,0.35)` }}>✓</div>
        <h2 style={{ fontFamily: "'Tajawal'", fontSize: 26, fontWeight: 900, color: C.navy, marginBottom: 8, direction: "rtl" }}>تم استلام حالتك بنجاح!</h2>
        <p style={{ color: C.textMid, direction: "rtl", lineHeight: 1.7, marginBottom: 24 }}>سيتواصل معك طبيب متخصص قريباً عبر الواتساب. ستصلك رسالة تأكيد خلال دقائق.</p>
        <div style={{ background: white, border: `1px solid ${C.creamDeep}`, borderRadius: 14, padding: 16, marginBottom: 24, direction: "rtl" }}>
          <div style={{ fontSize: 13, color: C.textLight, marginBottom: 4 }}>القسم المقترح</div>
          <div style={{ fontWeight: 800, color: C.emerald, fontSize: 18 }}>🤖 {aiResult?.department}</div>
          <div style={{ fontSize: 12, color: C.textLight, marginTop: 4 }}>دقة التحليل: {aiResult?.confidence}%</div>
        </div>
        <button className="btn-primary" style={{ width: "100%", direction: "rtl" }} onClick={() => { setSubmitted(false); setStep(0); setForm({ name:"",phone:"",nationalId:"",age:"",gender:"",governorate:"",city:"",complaint:"",transportation:false }); setAiResult(null); }}>تسجيل حالة جديدة</button>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: C.cream }}>
      {/* HERO */}
      <div className="hero-bg" style={{ padding: "28px 20px 40px" }}>
        <div style={{ maxWidth: 480, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <BeaconLogo size={52} showName={true} />
          </div>
          <h1 style={{ fontFamily: "'Tajawal'", fontSize: 26, fontWeight: 900, color: "white", textAlign: "center", marginBottom: 8, direction: "rtl", lineHeight: 1.3 }}>
            رعاية أسنان مجانية <span style={{ color: C.emeraldGlow }}>في كل مصر</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", textAlign: "center", direction: "rtl", fontSize: 14, lineHeight: 1.7 }}>
            تواصل مع طلاب وأطباء أسنان متخصصين من جميع الجامعات المصرية مجاناً
          </p>
          {/* Stats */}
          <div style={{ display: "flex", gap: 12, marginTop: 20, justifyContent: "center" }}>
            {[["١٢٠٠+", "حالة مكتملة"], ["٤٨٠+", "طبيب معتمد"], ["٢٦", "محافظة"]].map(([n, l]) => (
              <div key={l} style={{ flex: 1, maxWidth: 110, background: "rgba(255,255,255,0.1)", borderRadius: 12, padding: "12px 8px", textAlign: "center", border: "1px solid rgba(255,255,255,0.15)" }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: C.emeraldGlow, fontFamily: "'Tajawal'" }}>{n}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", direction: "rtl" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FORM */}
      <div style={{ maxWidth: 480, margin: "0 auto", padding: "24px 16px 120px" }}>
        <StepIndicator steps={["بياناتك","شكواك","التأكيد"]} current={step} />

        {step === 0 && (
          <div className="float-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ background: "white", borderRadius: 18, padding: 20, border: `1px solid ${C.creamDeep}` }}>
              <h3 style={{ fontFamily: "'Tajawal'", fontWeight: 800, fontSize: 17, color: C.navy, marginBottom: 16, direction: "rtl" }}>البيانات الشخصية</h3>
              {[["الاسم الرباعي","name","text"],["رقم الهاتف","phone","tel"],["الرقم القومي","nationalId","text"],["السن","age","number"]].map(([label, key, type]) => (
                <div key={key} style={{ marginBottom: 12 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.textMid, marginBottom: 6, direction: "rtl", textAlign: "right" }}>{label}</label>
                  <input className="field field-rtl" type={type} value={form[key]} onChange={e => upd(key, e.target.value)} placeholder={label} />
                </div>
              ))}
              <div style={{ marginBottom: 12 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.textMid, marginBottom: 6, direction: "rtl", textAlign: "right" }}>الجنس</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {["ذكر","أنثى"].map(g => (
                    <button key={g} onClick={() => upd("gender", g)} style={{ flex: 1, padding: "12px", border: `2px solid ${form.gender === g ? C.emeraldLight : C.creamDeep}`, borderRadius: 10, background: form.gender === g ? `rgba(46,173,120,0.1)` : "white", color: form.gender === g ? C.emerald : C.textMid, fontFamily: "'Tajawal'", fontSize: 15, fontWeight: 700, cursor: "pointer", transition: "all 0.2s", direction: "rtl" }}>{g}</button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ background: "white", borderRadius: 18, padding: 20, border: `1px solid ${C.creamDeep}` }}>
              <h3 style={{ fontFamily: "'Tajawal'", fontWeight: 800, fontSize: 17, color: C.navy, marginBottom: 16, direction: "rtl" }}>الموقع الجغرافي</h3>
              <div style={{ marginBottom: 12 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.textMid, marginBottom: 6, direction: "rtl", textAlign: "right" }}>المحافظة</label>
                <select className="field field-rtl" value={form.governorate} onChange={e => { upd("governorate", e.target.value); upd("city", ""); }}>
                  <option value="">اختر المحافظة</option>
                  {GOVERNORATES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              {form.governorate && (
                <div className="float-in">
                  <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.textMid, marginBottom: 6, direction: "rtl", textAlign: "right" }}>المدينة / المنطقة</label>
                  <select className="field field-rtl" value={form.city} onChange={e => upd("city", e.target.value)}>
                    <option value="">اختر المدينة</option>
                    {(CITIES[form.governorate] || ["المركز الرئيسي","منطقة أخرى"]).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              )}
            </div>

            <button className="btn-primary" style={{ width: "100%", fontSize: 17, padding: "16px", direction: "rtl" }} onClick={() => form.name && form.phone && form.governorate ? setStep(1) : onToast("⚠️ يرجى إكمال البيانات المطلوبة")}>
              التالي ← وصف الشكوى
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="float-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ background: "white", borderRadius: 18, padding: 20, border: `1px solid ${C.creamDeep}` }}>
              <h3 style={{ fontFamily: "'Tajawal'", fontWeight: 800, fontSize: 17, color: C.navy, marginBottom: 6, direction: "rtl" }}>وصف الشكوى</h3>
              <p style={{ fontSize: 13, color: C.textLight, direction: "rtl", marginBottom: 14 }}>اكتب شكواك بالتفصيل — سيقوم الذكاء الاصطناعي بتصنيفها تلقائياً</p>
              <textarea className="field field-rtl" rows={5} value={form.complaint} onChange={e => upd("complaint", e.target.value)} placeholder="مثال: أعاني من ألم شديد في الضرس الخلفي العلوي، ويزداد عند شرب الماء البارد أو الساخن منذ أسبوع..." style={{ resize: "vertical" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                <span style={{ fontSize: 12, color: C.textLight }}>{form.complaint.length} / 500 حرف</span>
                {analyzing && <span style={{ fontSize: 12, color: C.emerald }}>🤖 جاري التحليل...</span>}
              </div>
            </div>

            <div style={{ background: "white", borderRadius: 18, padding: 20, border: `1px solid ${C.creamDeep}` }}>
              <h3 style={{ fontFamily: "'Tajawal'", fontWeight: 800, fontSize: 16, color: C.navy, marginBottom: 6, direction: "rtl" }}>صور وأشعة (اختياري)</h3>
              <div className="upload-zone" onClick={() => onToast("📸 يمكنك رفع الصور بعد إنشاء الحساب")}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>📷</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.textMid, direction: "rtl" }}>ارفع صور الأشعة أو الأسنان</div>
                <div style={{ fontSize: 12, color: C.textLight, direction: "rtl", marginTop: 4 }}>PNG, JPG حتى 10MB</div>
              </div>
            </div>

            <div style={{ background: `rgba(46,173,120,0.06)`, borderRadius: 14, padding: 16, border: `1.5px solid rgba(46,173,120,0.2)` }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", direction: "rtl" }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14, color: C.navy, direction: "rtl" }}>🚗 تغطية مصاريف المواصلات</div>
                  <div style={{ fontSize: 12, color: C.textLight, direction: "rtl", marginTop: 3 }}>يزيد فرص استقبال حالتك بسرعة</div>
                </div>
                <div onClick={() => upd("transportation", !form.transportation)} style={{ width: 46, height: 26, borderRadius: 13, background: form.transportation ? C.emeraldLight : C.creamDeep, cursor: "pointer", transition: "all 0.25s", position: "relative", flexShrink: 0 }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: form.transportation ? 23 : 3, transition: "left 0.25s", boxShadow: "0 2px 6px rgba(0,0,0,0.2)" }}/>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-outline" style={{ flex: 1 }} onClick={() => setStep(0)}>← السابق</button>
              <button className="btn-primary" style={{ flex: 2 }} onClick={analyzeComplaint} disabled={!form.complaint.trim() || analyzing}>
                {analyzing ? "🤖 جاري التحليل..." : "تحليل بالذكاء الاصطناعي →"}
              </button>
            </div>
          </div>
        )}

        {step === 2 && aiResult && (
          <div className="float-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ background: `linear-gradient(135deg, ${C.emerald}, ${C.emeraldLight})`, borderRadius: 18, padding: 20, color: "white" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, direction: "rtl" }}>
                <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🤖</div>
                <div>
                  <div style={{ fontSize: 12, opacity: 0.8, direction: "rtl" }}>القسم المقترح بالذكاء الاصطناعي</div>
                  <div style={{ fontSize: 22, fontWeight: 900, fontFamily: "'Tajawal'" }}>{aiResult.department}</div>
                </div>
              </div>
              <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8, direction: "rtl" }}>
                <div style={{ flex: 1, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.2)", overflow: "hidden" }}>
                  <div style={{ width: `${aiResult.confidence}%`, height: "100%", background: "white", borderRadius: 3 }}/>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700 }}>دقة {aiResult.confidence}%</span>
              </div>
            </div>

            <div style={{ background: "white", borderRadius: 18, padding: 20, border: `1px solid ${C.creamDeep}` }}>
              <h3 style={{ fontFamily: "'Tajawal'", fontWeight: 800, fontSize: 16, color: C.navy, marginBottom: 16, direction: "rtl" }}>مراجعة البيانات</h3>
              {[["الاسم", form.name],["الهاتف", form.phone],["المحافظة", form.governorate],["المدينة", form.city || "—"],["السن", form.age],["المواصلات", form.transportation ? "✅ متوفرة" : "❌ غير متوفرة"]].map(([k,v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${C.creamDeep}`, direction: "rtl" }}>
                  <span style={{ fontSize: 13, color: C.textLight }}>{k}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: C.textDark }}>{v}</span>
                </div>
              ))}
            </div>

            <div style={{ background: `rgba(254,243,199,0.6)`, border: `1px solid rgba(234,179,8,0.3)`, borderRadius: 12, padding: 14, direction: "rtl" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#92400E" }}>📋 الموافقة على الشروط</div>
              <div style={{ fontSize: 12, color: "#78350F", marginTop: 4, lineHeight: 1.6 }}>بتسجيل حالتك، توافق على استخدام بياناتك للأغراض الطبية والتعليمية فقط.</div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-outline" style={{ flex: 1 }} onClick={() => setStep(1)}>← تعديل</button>
              <button className="btn-primary" style={{ flex: 2, fontSize: 16 }} onClick={() => { setSubmitted(true); onToast("✅ تم إرسال الحالة بنجاح!"); }}>إرسال الحالة 🚀</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── CASE CARD COMPONENT ──────────────────────────────────────────────────────
const CaseCard = ({ c, onUnlock, onComplete, myCredits }) => {
  const [expanded, setExpanded] = useState(false);
  const deptColor = DEPT_COLORS[c.department] || "dept-diagnostic";
  const statusColors = { new: "badge-active", claimed: "badge-pending", completed: "badge-complete" };
  const statusLabels = { new: "متاحة", claimed: "محجوزة", completed: "مكتملة" };

  return (
    <div className="case-card" onClick={() => setExpanded(!expanded)}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <span className={`badge ${deptColor}`}>{c.department}</span>
          <span className={`badge ${statusColors[c.status]}`}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor", display: "inline-block" }}/>
            {statusLabels[c.status]}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`, borderRadius: 8, padding: "4px 10px" }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: C.navy }}>💳 {c.credits}</span>
        </div>
      </div>
      <p style={{ fontSize: 14, color: C.textMid, lineHeight: 1.6, marginBottom: 12, direction: "rtl", textAlign: "right" }}>
        {c.complaint}
      </p>
      <div style={{ display: "flex", gap: 16, fontSize: 12, color: C.textLight, direction: "rtl" }}>
        <span>📍 {c.governorate}، {c.city}</span>
        <span>👤 {c.age} سنة — {c.gender}</span>
        {c.attachments > 0 && <span>📎 {c.attachments} مرفقات</span>}
      </div>
      {c.aiConfidence && (
        <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 11, color: C.textLight }}>🤖 دقة AI: {c.aiConfidence}%</span>
          <div style={{ flex: 1, height: 4, borderRadius: 2, background: C.creamDeep }}>
            <div style={{ width: `${c.aiConfidence}%`, height: "100%", background: `linear-gradient(90deg, ${C.emeraldMid}, ${C.emeraldGlow})`, borderRadius: 2 }}/>
          </div>
        </div>
      )}
      {expanded && c.status === "new" && (
        <div className="float-in" style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${C.creamDeep}` }}>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn-primary" style={{ flex: 1, fontSize: 13, padding: "10px 16px", direction: "rtl" }} onClick={e => { e.stopPropagation(); onUnlock(c); }}>
              🔓 فتح البيانات ({c.credits} ائتمان)
            </button>
            {c.attachments > 0 && (
              <button className="btn-outline" style={{ padding: "10px 14px", fontSize: 13 }} onClick={e => { e.stopPropagation(); }}>
                📎
              </button>
            )}
          </div>
        </div>
      )}
      {expanded && c.status === "claimed" && c.assignedTo && (
        <div className="float-in" style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${C.creamDeep}` }}>
          <div style={{ fontSize: 13, color: C.textMid, direction: "rtl", marginBottom: 10 }}>محجوزة بواسطة: <strong>{c.assignedTo}</strong></div>
          <button className="btn-navy" style={{ width: "100%", fontSize: 13, direction: "rtl" }} onClick={e => { e.stopPropagation(); onComplete(c); }}>
            ✅ تحديد كمكتملة
          </button>
        </div>
      )}
    </div>
  );
};

// ─── DOCTOR DASHBOARD ─────────────────────────────────────────────────────────
const DoctorDashboard = ({ onToast }) => {
  const [tab, setTab] = useState("feed");
  const [govFilter, setGovFilter] = useState("الكل");
  const [deptFilter, setDeptFilter] = useState("الكل");
  const [cases, setCases] = useState(MOCK_CASES);
  const [wallet, setWallet] = useState(12);
  const [activeCases, setActiveCases] = useState(2);
  const [rechargeModal, setRechargeModal] = useState(false);
  const [credits, setCredits] = useState(10);
  const [senderPhone, setSenderPhone] = useState("");
  const [ratingModal, setRatingModal] = useState(null);
  const [rating, setRating] = useState(0);

  const govs = ["الكل", ...new Set(cases.map(c => c.governorate))];
  const depts = ["الكل", ...DEPARTMENTS];

  const filtered = cases.filter(c =>
    (govFilter === "الكل" || c.governorate === govFilter) &&
    (deptFilter === "الكل" || c.department === deptFilter)
  );

  const handleUnlock = (c) => {
    if (activeCases >= 3) { onToast("⚠️ وصلت الحد الأقصى (3 حالات نشطة)"); return; }
    if (wallet < c.credits) { onToast("⚠️ رصيدك غير كافٍ — يرجى الشحن"); return; }
    setWallet(w => w - c.credits);
    setActiveCases(a => a + 1);
    setCases(prev => prev.map(x => x.id === c.id ? { ...x, status: "claimed", assignedTo: "د. أحمد محمود" } : x));
    onToast(`🔓 تم فتح بيانات المريض! خصم ${c.credits} ائتمان`);
  };

  const handleComplete = (c) => {
    setCases(prev => prev.map(x => x.id === c.id ? { ...x, status: "completed" } : x));
    setActiveCases(a => Math.max(0, a - 1));
    setRatingModal(c);
  };

  const SidebarContent = () => (
    <>
      <div style={{ marginBottom: 24 }}><BeaconLogo size={40} showName={true} /></div>
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 16, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${C.emeraldMid}, ${C.emeraldLight})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>👨‍⚕️</div>
          <div>
            <div style={{ color: "white", fontWeight: 700, fontSize: 14 }}>د. أحمد محمود</div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}>خامسة — جامعة القاهرة</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <span className="badge badge-active" style={{ fontSize: 11 }}>✅ معتمد</span>
          <span className="vip-badge">⭐ VIP</span>
        </div>
      </div>
      {[["feed","🏥","سوق الحالات"],["wallet","💳","المحفظة"],["profile","👤","الملف الشخصي"]].map(([id, icon, label]) => (
        <button key={id} onClick={() => setTab(id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: "'Tajawal'", fontSize: 14, fontWeight: 600, width: "100%", transition: "all 0.2s", textAlign: "right", direction: "rtl", ...(tab === id ? { background: `linear-gradient(135deg, ${C.emeraldMid}, ${C.emeraldLight})`, color: "white", boxShadow: `0 4px 14px rgba(34,135,94,0.35)` } : { background: "transparent", color: "rgba(255,255,255,0.7)" }) }}>
          <span>{icon}</span><span>{label}</span>
        </button>
      ))}
      <div style={{ marginTop: "auto", paddingTop: 20 }}>
        <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 12, padding: 12 }}>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginBottom: 4 }}>الحالات النشطة</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ flex: 1, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.15)" }}>
              <div style={{ width: `${(activeCases/3)*100}%`, height: "100%", background: activeCases >= 3 ? "#EF4444" : C.emeraldLight, borderRadius: 3, transition: "width 0.4s" }}/>
            </div>
            <span style={{ color: "white", fontSize: 12, fontWeight: 700 }}>{activeCases}/3</span>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div style={{ minHeight: "100vh", background: C.cream }}>
      {/* Desktop Sidebar */}
      <div className="sidebar"><SidebarContent /></div>

      {/* Main */}
      <div className="main-content" style={{ paddingBottom: 80 }}>
        <div className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${C.emeraldMid}, ${C.emeraldLight})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>👨‍⚕️</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.navy }}>د. أحمد محمود</div>
                <div style={{ fontSize: 11, color: C.textLight }}>خامسة · معتمد</div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.emerald})`, borderRadius: 10, padding: "6px 12px", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: "white" }}>💳 {wallet}</span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>ائتمان</span>
            </div>
          </div>
        </div>

        <div style={{ padding: "20px 16px", maxWidth: 900, margin: "0 auto" }}>
          {tab === "feed" && (
            <div className="fade-scale">
              <div style={{ marginBottom: 20 }}>
                <h2 style={{ fontSize: 20, fontWeight: 800, color: C.navy, marginBottom: 4 }}>سوق الحالات</h2>
                <p style={{ fontSize: 13, color: C.textLight }}>{filtered.length} حالة متاحة</p>
              </div>

              {/* Filters */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.textLight, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.5px" }}>🗺️ تصفية بالمحافظة</div>
                <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, scrollbarWidth: "none" }}>
                  {govs.map(g => <button key={g} className={`chip ${govFilter === g ? "chip-active" : "chip-inactive"}`} onClick={() => setGovFilter(g)}>{g}</button>)}
                </div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.textLight, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.5px" }}>🦷 تصفية بالتخصص</div>
                <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4, scrollbarWidth: "none" }}>
                  {depts.map(d => <button key={d} className={`chip ${deptFilter === d ? "chip-active" : "chip-inactive"}`} onClick={() => setDeptFilter(d)}>{d}</button>)}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {filtered.map((c, i) => (
                  <div key={c.id} style={{ animationDelay: `${i * 0.07}s` }} className="float-in">
                    <CaseCard c={c} onUnlock={handleUnlock} onComplete={handleComplete} myCredits={wallet} />
                  </div>
                ))}
                {filtered.length === 0 && (
                  <div style={{ textAlign: "center", padding: "48px 20px", color: C.textLight }}>
                    <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
                    <div style={{ fontWeight: 700 }}>لا توجد حالات لهذه الفلاتر</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === "wallet" && (
            <div className="fade-scale">
              <h2 style={{ fontSize: 20, fontWeight: 800, color: C.navy, marginBottom: 20 }}>المحفظة</h2>
              <div className="wallet-card" style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", marginBottom: 4 }}>رصيدك الحالي</div>
                <div style={{ fontSize: 52, fontWeight: 900, fontFamily: "'Tajawal'", lineHeight: 1 }}>{wallet}</div>
                <div style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", marginBottom: 20 }}>ائتمان متاح</div>
                <button className="btn-gold" style={{ width: "100%" }} onClick={() => setRechargeModal(true)}>+ شحن ائتمان جديد</button>
              </div>

              <div style={{ background: "white", borderRadius: 16, padding: 20, border: `1px solid ${C.creamDeep}`, marginBottom: 16 }}>
                <h3 style={{ fontWeight: 800, fontSize: 15, color: C.navy, marginBottom: 14 }}>سجل المعاملات</h3>
                {[["فتح حالة — جراحة الفم","-3","2024-01-16"],["فتح حالة — تقويم","-5","2024-01-15"],["شحن رصيد (موافقة)","+20","2024-01-14"],["مكافأة الإحالة","+5","2024-01-13"]].map(([desc, amt, date], i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < 3 ? `1px solid ${C.creamDeep}` : "none" }}>
                    <div style={{ fontSize: 13, color: C.textMid }}>{desc}</div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                      <div style={{ fontSize: 14, fontWeight: 800, color: amt.startsWith("+") ? C.emerald : "#EF4444" }}>{amt} 💳</div>
                      <div style={{ fontSize: 11, color: C.textLight }}>{date}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ background: "white", borderRadius: 16, padding: 20, border: `1px solid ${C.creamDeep}` }}>
                <h3 style={{ fontWeight: 800, fontSize: 15, color: C.navy, marginBottom: 8 }}>رمز الإحالة الخاص بك</h3>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ flex: 1, background: C.creamDark, borderRadius: 10, padding: "12px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: 16, fontWeight: 700, color: C.navy, letterSpacing: 2 }}>AHMED2024</div>
                  <button className="btn-navy" style={{ padding: "12px 16px", fontSize: 12 }} onClick={() => onToast("📋 تم النسخ!")}>نسخ</button>
                </div>
                <div style={{ fontSize: 12, color: C.textLight, marginTop: 8 }}>كل طبيب يسجل باستخدام رمزك = 5 ائتمانات لكلاكما 🎉</div>
              </div>
            </div>
          )}

          {tab === "profile" && (
            <div className="fade-scale">
              <h2 style={{ fontSize: 20, fontWeight: 800, color: C.navy, marginBottom: 20 }}>الملف الشخصي</h2>
              <div style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.emerald})`, borderRadius: 20, padding: 24, color: "white", marginBottom: 20, textAlign: "center" }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, margin: "0 auto 12px" }}>👨‍⚕️</div>
                <div style={{ fontSize: 20, fontWeight: 900, fontFamily: "'Tajawal'" }}>د. أحمد محمود رضا</div>
                <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, marginBottom: 12 }}>خامسة · جامعة القاهرة</div>
                <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
                  <span className="badge badge-active">✅ معتمد</span>
                  <span className="vip-badge">⭐ VIP Badge</span>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                {[["⭐ التقييم","4.8 / 5"],["✅ حالات مكتملة","23"],["💳 إجمالي الائتمان","156"],["🏆 رتبة الإحالة","#12"]].map(([k,v]) => (
                  <div key={k} className="stat-card" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                    <div style={{ fontSize: 13, color: C.textLight }}>{k}</div>
                    <div style={{ fontSize: 22, fontWeight: 900, color: C.navy }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: "white", borderRadius: 16, padding: 20, border: `1px solid ${C.creamDeep}` }}>
                <div style={{ fontWeight: 800, fontSize: 15, color: C.navy, marginBottom: 12 }}>🚗 تعهد المواصلات</div>
                <div style={{ fontSize: 13, color: C.textMid, lineHeight: 1.7, marginBottom: 12 }}>أنت حالياً تتعهد بتوفير مواصلات للمرضى. يمنحك هذا شارة VIP وأولوية في ظهور حالاتك.</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: C.emeraldLight }}/>
                  <span style={{ fontSize: 13, fontWeight: 700, color: C.emerald }}>التعهد مُفعّل</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile bottom nav */}
      <nav className="mobile-nav">
        {[["feed","🏥","الحالات"],["wallet","💳","المحفظة"],["profile","👤","حسابي"]].map(([id, icon, label]) => (
          <button key={id} className={`mobile-nav-item ${tab === id ? "active" : ""}`} onClick={() => setTab(id)}>
            <span style={{ fontSize: 22 }}>{icon}</span>
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {/* Recharge Modal */}
      {rechargeModal && (
        <div className="modal-overlay" onClick={() => setRechargeModal(false)}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()}>
            <div style={{ width: 40, height: 4, borderRadius: 2, background: C.creamDeep, margin: "0 auto 20px" }}/>
            <h3 style={{ fontWeight: 900, fontSize: 20, color: C.navy, marginBottom: 4, textAlign: "center" }}>شحن الائتمان</h3>
            <p style={{ fontSize: 13, color: C.textLight, textAlign: "center", marginBottom: 20 }}>ادفع عبر فودافون كاش أو إنستاباي ثم أرسل إيصال التحويل</p>
            
            <div style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.navyLight})`, borderRadius: 14, padding: 16, marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>فودافون كاش</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: "white", fontFamily: "'JetBrains Mono', monospace" }}>01098765432</div>
                </div>
                <button className="btn-gold" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => onToast("📋 تم نسخ الرقم!")}>نسخ</button>
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 10, display: "flex", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>إنستاباي</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: "white", fontFamily: "'JetBrains Mono', monospace" }}>abosenna@instapay</div>
                </div>
                <button className="btn-gold" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => onToast("📋 تم النسخ!")}>نسخ</button>
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.textMid, marginBottom: 6 }}>عدد الائتمانات المطلوبة</label>
              <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                {[5, 10, 20, 50].map(n => (
                  <button key={n} onClick={() => setCredits(n)} style={{ flex: 1, padding: "10px 4px", border: `2px solid ${credits === n ? C.emeraldLight : C.creamDeep}`, borderRadius: 10, background: credits === n ? `rgba(46,173,120,0.1)` : "white", color: credits === n ? C.emerald : C.textMid, fontFamily: "'Tajawal'", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>{n}</button>
                ))}
              </div>
              <div style={{ background: C.creamDark, borderRadius: 10, padding: "10px 14px", fontSize: 13, color: C.textMid }}>
                المبلغ: <strong style={{ color: C.navy }}>{credits * 5} جنيه مصري</strong> (5 جنيه لكل ائتمان)
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.textMid, marginBottom: 6 }}>رقم الهاتف / اسم المستخدم (المُرسِل)</label>
              <input className="field" value={senderPhone} onChange={e => setSenderPhone(e.target.value)} placeholder="01xxxxxxxxx أو اسم إنستاباي" />
            </div>

            <div className="upload-zone" style={{ marginBottom: 20 }} onClick={() => onToast("📤 جاهز لرفع الإيصال")}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>📄</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.textMid }}>ارفع صورة إيصال التحويل</div>
              <div style={{ fontSize: 12, color: C.textLight, marginTop: 4 }}>PNG, JPG حتى 5MB</div>
            </div>

            <button className="btn-primary" style={{ width: "100%", fontSize: 16 }} onClick={() => { setRechargeModal(false); onToast("📨 تم إرسال طلب الشحن — سيتم المراجعة خلال 24 ساعة"); }}>
              إرسال طلب الشحن
            </button>
          </div>
        </div>
      )}

      {/* Rating Modal */}
      {ratingModal && (
        <div className="modal-overlay" onClick={() => setRatingModal(null)}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()} style={{ textAlign: "center" }}>
            <div style={{ width: 40, height: 4, borderRadius: 2, background: C.creamDeep, margin: "0 auto 20px" }}/>
            <div style={{ fontSize: 48, marginBottom: 8 }}>✅</div>
            <h3 style={{ fontWeight: 900, fontSize: 20, color: C.navy, marginBottom: 4 }}>تم إكمال الحالة!</h3>
            <p style={{ fontSize: 13, color: C.textLight, marginBottom: 20 }}>تم إرسال رابط تقييم للمريض عبر الواتساب</p>
            <div style={{ background: `rgba(46,173,120,0.06)`, border: `1px solid rgba(46,173,120,0.2)`, borderRadius: 12, padding: 16, marginBottom: 20, direction: "rtl" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.emerald, marginBottom: 4 }}>📱 رسالة واتساب (محاكاة)</div>
              <div style={{ fontSize: 12, color: C.textMid, lineHeight: 1.7 }}>عزيزي المريض، لقد أكمل طبيبك علاجك عبر منصة أبو سِنة. يرجى تقييم تجربتك: ⭐ http://abosenna.app/rate/c001</div>
            </div>
            <button className="btn-primary" style={{ width: "100%" }} onClick={() => { setRatingModal(null); onToast("🎉 تم! وقد تم إرسال إشعار للمريض"); }}>رائع، تم!</button>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── ADMIN DASHBOARD ──────────────────────────────────────────────────────────
const AdminDashboard = ({ onToast }) => {
  const [tab, setTab] = useState("overview");
  const [doctors, setDoctors] = useState(MOCK_DOCTORS);
  const [recharges, setRecharges] = useState(MOCK_RECHARGE_REQUESTS);

  const approveDoctor = (id) => {
    setDoctors(prev => prev.map(d => d.id === id ? { ...d, status: "approved" } : d));
    onToast("✅ تمت الموافقة على الطبيب وإرسال إشعار واتساب");
  };
  const rejectDoctor = (id) => {
    setDoctors(prev => prev.map(d => d.id === id ? { ...d, status: "rejected" } : d));
    onToast("❌ تم رفض طلب التسجيل");
  };
  const approveRecharge = (id) => {
    setRecharges(prev => prev.map(r => r.id === id ? { ...r, status: "approved" } : r));
    onToast("💳 تمت الموافقة — تم إضافة الائتمانات للطبيب تلقائياً");
  };

  const stats = [
    { icon: "🦷", label: "إجمالي الحالات", value: MOCK_CASES.length, color: C.emeraldLight },
    { icon: "👨‍⚕️", label: "أطباء معتمدون", value: doctors.filter(d => d.status === "approved").length, color: C.gold },
    { icon: "⏳", label: "طلبات معلقة", value: doctors.filter(d => d.status === "pending").length, color: "#F59E0B" },
    { icon: "💳", label: "طلبات شحن", value: recharges.filter(r => r.status === "pending").length, color: C.red },
  ];

  const govDemand = HEATMAP_DATA.slice(0, 6);

  return (
    <div style={{ minHeight: "100vh", background: C.cream }}>
      {/* Top bar */}
      <div style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.navyLight})`, padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <BeaconLogo size={36} showName={true} />
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 13 }}>لوحة الإدارة</span>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: C.emeraldLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>👑</div>
        </div>
      </div>

      {/* Tab nav */}
      <div style={{ background: "white", borderBottom: `1px solid ${C.creamDeep}`, padding: "0 24px", display: "flex", gap: 0, overflowX: "auto" }}>
        {[["overview","📊","نظرة عامة"],["doctors","👨‍⚕️","الأطباء"],["recharges","💳","الشحن"],["analytics","📈","التحليلات"]].map(([id, icon, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{ padding: "14px 18px", border: "none", background: "none", cursor: "pointer", fontFamily: "'Tajawal'", fontSize: 14, fontWeight: 700, color: tab === id ? C.emerald : C.textLight, borderBottom: `3px solid ${tab === id ? C.emeraldLight : "transparent"}`, transition: "all 0.2s", whiteSpace: "nowrap" }}>
            {icon} {label}
          </button>
        ))}
      </div>

      <div style={{ padding: "24px 20px", maxWidth: 1100, margin: "0 auto" }}>
        {tab === "overview" && (
          <div className="fade-scale">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 24 }}>
              {stats.map((s, i) => (
                <div key={i} className="stat-card" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="stat-icon" style={{ background: `${s.color}22` }}>
                    <span style={{ fontSize: 22 }}>{s.icon}</span>
                  </div>
                  <div>
                    <div style={{ fontSize: 24, fontWeight: 900, color: C.navy }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: C.textLight }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: "white", borderRadius: 16, padding: 20, border: `1px solid ${C.creamDeep}` }}>
                <h3 style={{ fontWeight: 800, fontSize: 15, color: C.navy, marginBottom: 16 }}>آخر الحالات</h3>
                {MOCK_CASES.slice(0, 4).map(c => (
                  <div key={c.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${C.creamDeep}` }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: C.textDark, direction: "rtl" }}>{c.department}</div>
                      <div style={{ fontSize: 11, color: C.textLight, direction: "rtl" }}>{c.governorate}</div>
                    </div>
                    <span className={`badge ${c.status === "new" ? "badge-active" : c.status === "claimed" ? "badge-pending" : "badge-complete"}`} style={{ fontSize: 11 }}>
                      {c.status === "new" ? "جديدة" : c.status === "claimed" ? "محجوزة" : "مكتملة"}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ background: "white", borderRadius: 16, padding: 20, border: `1px solid ${C.creamDeep}` }}>
                <h3 style={{ fontWeight: 800, fontSize: 15, color: C.navy, marginBottom: 16 }}>توزيع التخصصات</h3>
                {DEPARTMENTS.slice(0, 5).map((d, i) => {
                  const count = MOCK_CASES.filter(c => c.department === d).length;
                  return (
                    <div key={d} style={{ marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                        <span style={{ fontWeight: 600, color: C.textMid }}>{d}</span>
                        <span style={{ color: C.textLight }}>{count}</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${(count / MOCK_CASES.length) * 100}%`, animationDelay: `${i * 0.1}s` }}/>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {tab === "doctors" && (
          <div className="fade-scale">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: C.navy }}>إدارة الأطباء</h2>
              <div style={{ display: "flex", gap: 8 }}>
                <span className="badge badge-pending" style={{ cursor: "pointer" }}>⏳ {doctors.filter(d => d.status === "pending").length} معلقة</span>
              </div>
            </div>
            <div style={{ background: "white", borderRadius: 16, border: `1px solid ${C.creamDeep}`, overflow: "hidden" }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>الطبيب</th>
                    <th>الجامعة</th>
                    <th>المستوى</th>
                    <th>الحالة</th>
                    <th>الرصيد</th>
                    <th>التقييم</th>
                    <th>الإجراء</th>
                  </tr>
                </thead>
                <tbody>
                  {doctors.map(d => (
                    <tr key={d.id}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg, ${C.emeraldMid}, ${C.emeraldLight})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>👨‍⚕️</div>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 13, color: C.navy }}>{d.name}</div>
                            {d.isVip && <span className="vip-badge" style={{ fontSize: 10 }}>⭐ VIP</span>}
                          </div>
                        </div>
                      </td>
                      <td style={{ fontSize: 13, color: C.textMid }}>{d.university}</td>
                      <td><span className="badge badge-active" style={{ fontSize: 11 }}>{d.level}</span></td>
                      <td>
                        <span className={`badge ${d.status === "approved" ? "badge-active" : d.status === "pending" ? "badge-pending" : "badge-rejected"}`} style={{ fontSize: 11 }}>
                          {d.status === "approved" ? "✅ معتمد" : d.status === "pending" ? "⏳ معلق" : "❌ مرفوض"}
                        </span>
                      </td>
                      <td style={{ fontWeight: 700, color: C.navy }}>{d.wallet} 💳</td>
                      <td style={{ fontWeight: 700 }}>{d.rating > 0 ? `⭐ ${d.rating}` : "—"}</td>
                      <td>
                        {d.status === "pending" && (
                          <div style={{ display: "flex", gap: 6 }}>
                            <button onClick={() => approveDoctor(d.id)} style={{ padding: "5px 10px", background: C.emeraldLight, color: "white", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>✅</button>
                            <button onClick={() => rejectDoctor(d.id)} style={{ padding: "5px 10px", background: "#FEE2E2", color: "#991B1B", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>❌</button>
                            <button style={{ padding: "5px 10px", background: C.creamDark, color: C.textMid, border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700 }} onClick={() => onToast("🪪 عرض صورة الهوية")}>🪪</button>
                          </div>
                        )}
                        {d.status === "approved" && <button onClick={() => onToast("👤 عرض الملف الكامل")} style={{ padding: "5px 10px", background: C.creamDark, color: C.textMid, border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>عرض</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "recharges" && (
          <div className="fade-scale">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: C.navy }}>طلبات الشحن اليدوي</h2>
              <span className="badge badge-pending">{recharges.filter(r => r.status === "pending").length} معلق</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {recharges.map(r => (
                <div key={r.id} style={{ background: "white", borderRadius: 14, padding: 18, border: `1.5px solid ${r.status === "pending" ? "#FCD34D" : C.creamDeep}`, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                  <div style={{ flex: 1, minWidth: 160 }}>
                    <div style={{ fontWeight: 800, fontSize: 14, color: C.navy }}>{r.doctor}</div>
                    <div style={{ fontSize: 12, color: C.textLight, marginTop: 2 }}>{r.date}</div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 18, fontWeight: 900, color: C.emerald }}>{r.credits} 💳</div>
                    <div style={{ fontSize: 12, color: C.textLight }}>{r.amount}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: C.textLight }}>المُرسِل</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 600, color: C.textDark }}>{r.phone}</div>
                  </div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <button style={{ padding: "6px 12px", background: C.creamDark, color: C.textMid, border: "none", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 700 }} onClick={() => onToast("🖼️ عرض إيصال التحويل")}>🖼️ الإيصال</button>
                    {r.status === "pending" ? (
                      <>
                        <button onClick={() => approveRecharge(r.id)} style={{ padding: "6px 14px", background: `linear-gradient(135deg, ${C.emeraldMid}, ${C.emeraldLight})`, color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700 }}>✅ موافقة</button>
                        <button style={{ padding: "6px 10px", background: "#FEE2E2", color: "#991B1B", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>❌</button>
                      </>
                    ) : (
                      <span className="badge badge-active">✅ معتمد</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "analytics" && (
          <div className="fade-scale">
            <h2 style={{ fontSize: 20, fontWeight: 800, color: C.navy, marginBottom: 20 }}>تحليلات العرض والطلب</h2>
            <div style={{ background: "white", borderRadius: 16, padding: 24, border: `1px solid ${C.creamDeep}`, marginBottom: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: 15, color: C.navy, marginBottom: 16 }}>خريطة حرارية — المحافظات</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: 10 }}>
                {HEATMAP_DATA.map(h => {
                  const ratio = h.supply / h.demand;
                  const bg = ratio > 0.7 ? C.emeraldMid : ratio > 0.4 ? C.gold : "#EF4444";
                  const opacity = 0.3 + (h.demand / 100) * 0.7;
                  return (
                    <div key={h.gov} className="heatmap-cell" style={{ height: 80, background: bg, opacity, flexDirection: "column", gap: 2, padding: 8 }} onClick={() => onToast(`📍 ${h.gov}: طلب ${h.demand} — عرض ${h.supply}`)}>
                      <div style={{ fontSize: 13, fontWeight: 800, direction: "rtl" }}>{h.gov}</div>
                      <div style={{ fontSize: 11, opacity: 0.85 }}>طلب: {h.demand}</div>
                      <div style={{ fontSize: 11, opacity: 0.85 }}>عرض: {h.supply}</div>
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", gap: 16, marginTop: 16, fontSize: 12, color: C.textLight }}>
                <span><span style={{ color: C.emeraldMid, fontWeight: 700 }}>■</span> عرض كافٍ</span>
                <span><span style={{ color: C.gold, fontWeight: 700 }}>■</span> تحتاج دعم</span>
                <span><span style={{ color: "#EF4444", fontWeight: 700 }}>■</span> نقص حاد</span>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: "white", borderRadius: 16, padding: 20, border: `1px solid ${C.creamDeep}` }}>
                <h3 style={{ fontWeight: 800, fontSize: 14, color: C.navy, marginBottom: 14 }}>الطلب حسب المحافظة</h3>
                {govDemand.map(h => (
                  <div key={h.gov} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                      <span style={{ fontWeight: 600, color: C.textMid, direction: "rtl" }}>{h.gov}</span>
                      <span style={{ color: C.textLight }}>{h.demand}</span>
                    </div>
                    <div className="progress-bar">
                      <div style={{ width: `${h.demand}%`, height: "100%", background: `linear-gradient(90deg, #EF4444, #F97316)`, borderRadius: 3 }}/>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: "white", borderRadius: 16, padding: 20, border: `1px solid ${C.creamDeep}` }}>
                <h3 style={{ fontWeight: 800, fontSize: 14, color: C.navy, marginBottom: 14 }}>العرض حسب المحافظة</h3>
                {govDemand.map(h => (
                  <div key={h.gov} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                      <span style={{ fontWeight: 600, color: C.textMid, direction: "rtl" }}>{h.gov}</span>
                      <span style={{ color: C.textLight }}>{h.supply}</span>
                    </div>
                    <div className="progress-bar">
                      <div style={{ width: `${h.supply}%`, height: "100%", background: `linear-gradient(90deg, ${C.emeraldMid}, ${C.emeraldGlow})`, borderRadius: 3 }}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── DOCTOR REGISTRATION ──────────────────────────────────────────────────────
const DoctorRegister = ({ onToast, onBack }) => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", university: "", level: "", referralCode: "" });
  const [done, setDone] = useState(false);
  const upd = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const UNIVERSITIES = ["جامعة القاهرة","جامعة عين شمس","جامعة الإسكندرية","جامعة المنصورة","جامعة أسيوط","جامعة طنطا","جامعة الزقازيق","جامعة بني سويف","المستشفيات التعليمية"];
  const LEVELS = [{ val: "4th", ar: "رابعة (4th Year)" }, { val: "5th", ar: "خامسة (5th Year)" }, { val: "intern", ar: "امتياز (Intern)" }, { val: "master", ar: "ماجستير (Master's)" }];

  if (done) return (
    <div style={{ minHeight: "100vh", background: C.cream, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ textAlign: "center", maxWidth: 400 }} className="fade-scale">
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 36 }}>⏳</div>
        <h2 style={{ fontFamily: "'Tajawal'", fontSize: 24, fontWeight: 900, color: C.navy, marginBottom: 8 }}>طلبك قيد المراجعة</h2>
        <p style={{ color: C.textMid, lineHeight: 1.7, marginBottom: 24 }}>تم استلام بياناتك وهويتك. سيتواصل معك فريقنا عبر الواتساب خلال 24-48 ساعة بعد التحقق.</p>
        <button className="btn-primary" onClick={onBack}>العودة للرئيسية</button>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: C.cream }}>
      <div className="hero-bg" style={{ padding: "24px 20px 32px" }}>
        <div style={{ maxWidth: 480, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <BeaconLogo size={40} showName={true} />
          <button onClick={onBack} style={{ color: "rgba(255,255,255,0.7)", background: "none", border: "none", cursor: "pointer", fontSize: 13, fontFamily: "'Tajawal'", fontWeight: 600 }}>← رجوع</button>
        </div>
        <div style={{ maxWidth: 480, margin: "16px auto 0", textAlign: "center" }}>
          <h1 style={{ fontFamily: "'Tajawal'", fontSize: 22, fontWeight: 900, color: "white", direction: "rtl" }}>تسجيل طبيب جديد</h1>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 13, direction: "rtl" }}>تسجيل مجاني — مراجعة الهوية مطلوبة</p>
        </div>
      </div>

      <div style={{ maxWidth: 480, margin: "0 auto", padding: "24px 16px 100px" }}>
        <StepIndicator steps={["بياناتك","جامعتك","الهوية"]} current={step} />

        {step === 0 && (
          <div className="float-in" style={{ background: "white", borderRadius: 18, padding: 20, border: `1px solid ${C.creamDeep}` }}>
            {[["الاسم الكامل","name","text"],["البريد الإلكتروني","email","email"],["رقم الهاتف","phone","tel"]].map(([label, key, type]) => (
              <div key={key} style={{ marginBottom: 14 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.textMid, marginBottom: 6, direction: "rtl", textAlign: "right" }}>{label}</label>
                <input className="field field-rtl" type={type} value={form[key]} onChange={e => upd(key, e.target.value)} placeholder={label} />
              </div>
            ))}
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.textMid, marginBottom: 6, direction: "rtl", textAlign: "right" }}>كود الإحالة (اختياري)</label>
              <input className="field field-rtl" value={form.referralCode} onChange={e => upd("referralCode", e.target.value)} placeholder="مثال: AHMED2024" />
            </div>
            <button className="btn-primary" style={{ width: "100%", direction: "rtl" }} onClick={() => form.name && form.email ? setStep(1) : onToast("⚠️ أكمل البيانات المطلوبة")}>التالي →</button>
          </div>
        )}

        {step === 1 && (
          <div className="float-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ background: "white", borderRadius: 18, padding: 20, border: `1px solid ${C.creamDeep}` }}>
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.textMid, marginBottom: 6, direction: "rtl", textAlign: "right" }}>الجامعة</label>
                <select className="field field-rtl" value={form.university} onChange={e => upd("university", e.target.value)}>
                  <option value="">اختر جامعتك</option>
                  {UNIVERSITIES.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.textMid, marginBottom: 8, direction: "rtl", textAlign: "right" }}>المستوى الدراسي</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {LEVELS.map(l => (
                    <button key={l.val} onClick={() => upd("level", l.val)} style={{ padding: "12px 8px", border: `2px solid ${form.level === l.val ? C.emeraldLight : C.creamDeep}`, borderRadius: 10, background: form.level === l.val ? `rgba(46,173,120,0.1)` : "white", color: form.level === l.val ? C.emerald : C.textMid, fontFamily: "'Tajawal'", fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "all 0.2s", textAlign: "center", direction: "rtl" }}>{l.ar}</button>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-outline" style={{ flex: 1 }} onClick={() => setStep(0)}>← السابق</button>
              <button className="btn-primary" style={{ flex: 2, direction: "rtl" }} onClick={() => form.university && form.level ? setStep(2) : onToast("⚠️ اختر الجامعة والمستوى")}>التالي →</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="float-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ background: "white", borderRadius: 18, padding: 20, border: `1px solid ${C.creamDeep}` }}>
              <h3 style={{ fontFamily: "'Tajawal'", fontWeight: 800, fontSize: 16, color: C.navy, marginBottom: 6, direction: "rtl" }}>رفع هوية الجامعة / الدراسات العليا</h3>
              <p style={{ fontSize: 13, color: C.textLight, direction: "rtl", marginBottom: 14 }}>مطلوب للتحقق من صحة بياناتك. سيتم مراجعتها خلال 24 ساعة.</p>
              <div className="upload-zone" style={{ marginBottom: 14 }} onClick={() => onToast("📸 اختر صورة الهوية من جهازك")}>
                <div style={{ fontSize: 40, marginBottom: 8 }}>🪪</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: C.textMid, direction: "rtl" }}>اضغط لرفع صورة الهوية</div>
                <div style={{ fontSize: 12, color: C.textLight, direction: "rtl", marginTop: 4 }}>PNG أو JPG — واضحة ومقروءة</div>
              </div>
              <div style={{ background: `rgba(254,243,199,0.6)`, border: `1px solid rgba(234,179,8,0.3)`, borderRadius: 10, padding: 12, direction: "rtl" }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#92400E" }}>⚠️ ملاحظة مهمة</div>
                <div style={{ fontSize: 12, color: "#78350F", marginTop: 4, lineHeight: 1.6 }}>لن تتمكن من الدخول للوحة إلا بعد موافقة الأدمن. سيتم إشعارك فور الموافقة.</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-outline" style={{ flex: 1 }} onClick={() => setStep(1)}>← السابق</button>
              <button className="btn-primary" style={{ flex: 2, fontSize: 16 }} onClick={() => setDone(true)}>إرسال الطلب 🚀</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("home");
  const [toast, setToast] = useState(null);

  const showToast = (msg) => { setToast(null); setTimeout(() => setToast(msg), 50); };

  if (view === "patient") return <><PatientPage onToast={showToast} />{toast && <Toast msg={toast} onDone={() => setToast(null)} />}</>;
  if (view === "doctor") return <><DoctorDashboard onToast={showToast} />{toast && <Toast msg={toast} onDone={() => setToast(null)} />}</>;
  if (view === "admin") return <><AdminDashboard onToast={showToast} />{toast && <Toast msg={toast} onDone={() => setToast(null)} />}</>;
  if (view === "register") return <><DoctorRegister onToast={showToast} onBack={() => setView("home")} />{toast && <Toast msg={toast} onDone={() => setToast(null)} />}</>;

  // HOME
  return (
    <div style={{ minHeight: "100vh", background: C.cream }}>
      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}

      {/* Hero */}
      <div className="hero-bg" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px", position: "relative" }}>
        {/* Decorative blobs */}
        <div style={{ position: "absolute", top: "10%", right: "5%", width: 200, height: 200, borderRadius: "50%", background: "rgba(46,173,120,0.08)", filter: "blur(60px)" }}/>
        <div style={{ position: "absolute", bottom: "15%", left: "8%", width: 160, height: 160, borderRadius: "50%", background: "rgba(201,168,76,0.07)", filter: "blur(50px)" }}/>

        <div style={{ textAlign: "center", maxWidth: 560, position: "relative", zIndex: 1 }}>
          {/* Logo */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
            <BeaconLogo size={72} showName={false} />
          </div>
          
          <h1 style={{ fontFamily: "'Tajawal'", fontSize: "clamp(32px, 8vw, 54px)", fontWeight: 900, color: "white", lineHeight: 1.2, marginBottom: 8, direction: "rtl" }}>
            أبو <span style={{ color: C.emeraldGlow }}>سِنة</span>
          </h1>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", letterSpacing: "3px", textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace", marginBottom: 20 }}>
            Egypt's Dental Care Network
          </div>

          <p style={{ fontSize: "clamp(15px, 4vw, 18px)", color: "rgba(255,255,255,0.8)", direction: "rtl", lineHeight: 1.8, marginBottom: 36 }}>
            منصة مصرية تربط المرضى بطلاب وأطباء الأسنان من جميع الجامعات
            <br />
            <span style={{ color: C.emeraldGlow, fontWeight: 700 }}>رعاية مجانية · علاج احترافي · في كل ربوع مصر</span>
          </p>

          {/* CTA Buttons */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 360, margin: "0 auto", marginBottom: 40 }}>
            <button className="btn-primary" style={{ width: "100%", fontSize: 17, padding: "17px", direction: "rtl" }} onClick={() => setView("patient")}>
              🦷 أنا مريض — سجل حالتك مجاناً
            </button>
            <button className="btn-navy" style={{ width: "100%", fontSize: 16, padding: "15px", direction: "rtl" }} onClick={() => setView("doctor")}>
              👨‍⚕️ لوحة الطبيب (تجريبي)
            </button>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-outline" style={{ flex: 1, fontSize: 14, padding: "12px", direction: "rtl", borderColor: "rgba(255,255,255,0.3)", color: "rgba(255,255,255,0.8)" }} onClick={() => setView("register")}>
                تسجيل طبيب جديد
              </button>
              <button className="btn-outline" style={{ flex: 1, fontSize: 14, padding: "12px", borderColor: "rgba(255,255,255,0.3)", color: "rgba(255,255,255,0.8)" }} onClick={() => setView("admin")}>
                Admin Panel
              </button>
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
            {[["١٢٠٠+","حالة ناجحة"],["٤٨٠+","طبيب معتمد"],["٢٦","محافظة"],["٤.٩★","تقييم المرضى"]].map(([n, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: C.emeraldGlow, fontFamily: "'Tajawal'" }}>{n}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", direction: "rtl" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, color: "rgba(255,255,255,0.4)", fontSize: 11 }}>
          <div style={{ width: 20, height: 32, border: "2px solid rgba(255,255,255,0.2)", borderRadius: 10, display: "flex", justifyContent: "center", paddingTop: 4 }}>
            <div style={{ width: 4, height: 8, background: "rgba(255,255,255,0.4)", borderRadius: 2, animation: "floatIn 1.5s ease-in-out infinite alternate" }}/>
          </div>
        </div>
      </div>

      {/* Feature cards */}
      <div style={{ padding: "56px 20px", maxWidth: 900, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Tajawal'", fontSize: 28, fontWeight: 900, color: C.navy, textAlign: "center", marginBottom: 8, direction: "rtl" }}>
          لماذا <span className="gradient-text">أبو سِنة؟</span>
        </h2>
        <p style={{ color: C.textLight, textAlign: "center", direction: "rtl", marginBottom: 40 }}>منصة ذكية تجمع الجميع في مكان واحد</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {[
            ["🤖","ذكاء اصطناعي بالعربية","تحليل شكواك فوراً وتحويلها للقسم الصحيح بدقة 90%+"],
            ["📍","تغطية ٢٦ محافظة","خريطة مباشرة للطلب والعرض في كل محافظة مصرية"],
            ["💳","نظام ائتمانات شفاف","أسعار واضحة لكل تخصص — بدون مفاجآت"],
            ["⭐","تقييمات حقيقية","نظام تقييم مُتحقق منه يحمي حقوق الطرفين"],
            ["🔒","أمان بياناتك","بيانات المريض مخفية حتى يفتح الطبيب الحالة"],
            ["🚗","تعهد المواصلات","أطباء VIP يتعهدون بمواصلات المرضى"],
          ].map(([icon, title, desc], i) => (
            <div key={i} style={{ background: "white", borderRadius: 16, padding: 20, border: `1.5px solid ${C.creamDeep}`, transition: "all 0.25s", cursor: "default", animationDelay: `${i * 0.08}s` }} className="float-in"
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 32px rgba(26,107,74,0.12)`; e.currentTarget.style.borderColor = C.emeraldLight; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; e.currentTarget.style.borderColor = C.creamDeep; }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{icon}</div>
              <div style={{ fontWeight: 800, fontSize: 15, color: C.navy, marginBottom: 6, direction: "rtl" }}>{title}</div>
              <div style={{ fontSize: 13, color: C.textLight, lineHeight: 1.6, direction: "rtl" }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: C.navy, padding: "32px 20px", textAlign: "center" }}>
        <BeaconLogo size={36} showName={true} />
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, marginTop: 16, direction: "rtl" }}>
          © 2024 أبو سِنة — شبكة الرعاية السنية المصرية · جميع الحقوق محفوظة
        </div>
        <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 11, marginTop: 4 }}>
          Powered by Next.js · Firebase · Google Gemini AI
        </div>
      </div>
    </div>
  );
}
