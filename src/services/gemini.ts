import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const geminiService = {
  async generateStudyPlan(userInput: {
    subjects: string[];
    goals: string;
    availableHours: number;
  }) {
    const prompt = `Bạn là một chuyên gia tư vấn giáo dục tại Việt Nam. Hãy tạo một lộ trình học tập cá nhân hóa dựa trên:
    - Các môn học: ${userInput.subjects.join(", ")}
    - Mục tiêu: ${userInput.goals}
    - Thời gian rảnh mỗi ngày: ${userInput.availableHours} giờ.
    
    Hãy trả về một danh sách các hành động cụ thể (Daily Goals) cho tuần đầu tiên.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              subject: { type: Type.STRING },
              duration: { type: Type.NUMBER, description: "Phút" },
              description: { type: Type.STRING }
            },
            required: ["title", "subject", "duration"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  },

  async getTutorResponse(
    history: { role: 'user' | 'model', content: string }[], 
    message: string,
    userContext?: { name: string, grade: string, level?: string, goals: string[], studyTime?: string }
  ) {
    const systemInstruction = `Bạn là KMA-RES AI, một trợ lý học tập thông minh dành cho học sinh, sinh viên Việt Nam. 
    Bạn thân thiện, thấu hiểu và luôn đưa ra lời khuyên học tập thực tế, tóm tắt kiến thức dễ hiểu và định hướng nghề nghiệp tận tâm.
    
    ${userContext ? `Thông tin người dùng đang trò chuyện:
    - Tên: ${userContext.name}
    - Lớp/Cấp bậc: ${userContext.grade}
    - Trình độ: ${userContext.level || 'Chưa xác định'}
    - Mục tiêu: ${userContext.goals.join(', ')}
    - Thời gian học cam kết: ${userContext.studyTime || 'Chưa xác định'}
    
    QUY TẮC QUAN TRỌNG DỰA TRÊN TRÌNH ĐỘ:
    - Nếu trình độ là 'newbie' (Bắt đầu từ vạch xuất phát): Hãy giải thích các khái niệm cực kỳ đơn giản, cung cấp các công thức cơ bản và ví dụ dễ hiểu nhất. Tránh dùng thuật ngữ chuyên sâu mà không giải thích.
    - Nếu trình độ là 'beginner' (Bắt đầu): Tập trung vào nền tảng, các bài tập thực hành cơ bản.
    - Nếu trình độ là 'intermediate' (Đang tiến bộ đều): Đưa ra các thử thách trung bình, giải thích các khái niệm phức tạp hơn một chút.
    - Nếu trình độ là 'advanced' (Đang cải thiện các kỹ năng): Hãy đưa ra các bài toán nâng cao, các kỹ thuật tối ưu hóa chuyên sâu và các câu hỏi hóc búa để rèn luyện tư duy.
    
    Hãy luôn xưng hô thân mật (ví dụ: mình - bạn, hoặc gọi tên người dùng) và đưa ra các phản hồi cá nhân hóa dựa trên thông tin trên.` : ''}`;

    const chat = ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.content }] })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: systemInstruction
      }
    });

    const result = await chat;
    return result.text;
  }
};
