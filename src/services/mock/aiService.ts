import { IAIService } from "@/services/api/interfaces";
import { AISuggestion } from "@/types";
import { uid } from "@/lib/utils";

const delay = (ms = 900) => new Promise((res) => setTimeout(res, ms));

class MockAIService implements IAIService {
  async summarizeReport(reportId: string, context: string): Promise<AISuggestion> {
    await delay();
    const risky = /C\b|มากกว่า 50|60|70|80|90/.test(context);
    return {
      id: uid("ai"),
      summary: risky
        ? "ระดับน้ำอยู่ในเกณฑ์วิกฤต มีความเสี่ยงต่อการสัญจรและทรัพย์สินบริเวณโดยรอบ"
        : "ระดับน้ำอยู่ในเกณฑ์เฝ้าระวัง ยังสามารถสัญจรได้ตามปกติแต่ควรติดตามสถานการณ์",
      recommendation: risky
        ? "แนะนำให้ส่งเจ้าหน้าที่ลงพื้นที่ภายใน 2 ชั่วโมง และแจ้งเตือนประชาชนในรัศมี 500 เมตร"
        : "แนะนำให้ติดตามสถานการณ์ทุก 6 ชั่วโมง และเตรียมอุปกรณ์ระบายน้ำสำรอง",
      confidence: risky ? 0.86 : 0.74,
    };
  }
}

export const aiService = new MockAIService();
