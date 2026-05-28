import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { AIAnalysisResult, Department } from "@/types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const VALID_DEPARTMENTS: Department[] = [
  "جراحة الفم",
  "تقويم الأسنان",
  "علاج الجذور",
  "التركيبات",
  "أمراض اللثة",
  "أسنان الأطفال",
  "التشخيص",
];

const SYSTEM_PROMPT = `أنت نظام ذكاء اصطناعي متخصص في تصنيف الشكاوى السنية.
مهمتك الوحيدة هي تصنيف الشكوى إلى أحد الأقسام التالية:
- جراحة الفم: خلع الأسنان، أسنان العقل، الكيسات، الزراعة
- تقويم الأسنان: تقويم الأسنان، اعوجاج الأسنان، بروز الفك
- علاج الجذور: آلام العصب، حساسية شديدة، تسوس عميق
- التركيبات: تعويض الأسنان المفقودة، التيجان، الجسور، الأطقم
- أمراض اللثة: نزيف اللثة، تراجع اللثة، رائحة الفم، زراعة لثة
- أسنان الأطفال: أسنان الحليب، مشاكل الأطفال دون 12 سنة
- التشخيص: فحص عام، آلام غير محددة، استشارة

أجب بـ JSON فقط، لا تضف أي نص خارج الـ JSON:
{
  "department": "اسم القسم بالضبط من القائمة أعلاه",
  "confidence": رقم من 0 إلى 100,
  "reasoning": "جملة واحدة باختصار تشرح السبب"
}`;

export async function POST(req: NextRequest) {
  try {
    const { complaint } = await req.json();

    if (!complaint || complaint.trim().length < 5) {
      return NextResponse.json(
        { error: "الشكوى قصيرة جداً" },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: {
        temperature:     0.1, // low temperature = more deterministic
        maxOutputTokens: 200,
      },
    });

    const prompt = `${SYSTEM_PROMPT}\n\nالشكوى: "${complaint.trim()}"`;
    const result = await model.generateContent(prompt);
    const text   = result.response.text().trim();

    // Strip markdown code fences if present
    const cleaned = text
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();

    let parsed: AIAnalysisResult;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      // Fallback: if JSON parse fails, return التشخيص as safe default
      return NextResponse.json({
        department:  "التشخيص" as Department,
        confidence:  60,
        reasoning:   "تعذّر تحليل الشكوى بدقة — تم تصنيفها للفحص العام",
      } satisfies AIAnalysisResult);
    }

    // Validate department is in allowed list
    if (!VALID_DEPARTMENTS.includes(parsed.department as Department)) {
      parsed.department = "التشخيص";
      parsed.confidence = Math.min(parsed.confidence, 70);
    }

    return NextResponse.json(parsed satisfies AIAnalysisResult);
  } catch (error: unknown) {
    console.error("Gemini API error:", error);

    // Graceful degradation — never crash the patient form
    return NextResponse.json({
      department:  "التشخيص" as Department,
      confidence:  50,
      reasoning:   "حدث خطأ في التحليل — يرجى مراجعة الطبيب للتصنيف الدقيق",
    } satisfies AIAnalysisResult);
  }
}
