import { GoogleGenAI } from "@google/genai";
import { CareerDetail, CareerOption, ChatMessage } from "../types";

// ---------------------------------------------------------
// BACKEND CONFIGURATION
// In this architecture, the Gemini API acts as the intelligent 
// backend/database. This service layer connects the Frontend 
// to the AI Backend.
// ---------------------------------------------------------

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const modelId = "gemini-2.5-flash";

/**
 * BACKEND ROUTE: GET /career-options
 * Generates a diverse list of career options covering all sectors.
 */
export const fetchCareerOptions = async (level: string): Promise<CareerOption[]> => {
  const prompt = `
    I am a student who just finished ${level}. 
    List 12 distinct career paths/options available to me.
    
    CRITICAL REQUIREMENT: The list must cover ALL SECTORS.
    You MUST include at least one option from EACH of the following categories:
    1. **Government Administration** (e.g., Civil Services, SSC).
    2. **Defense & Paramilitary** (e.g., NDA, Army, Police).
    3. **Banking & Finance** (e.g., PO, CA, CS).
    4. **Medical & Allied Health** (e.g., Doctor, Pharma, Nursing).
    5. **Engineering & Tech** (e.g., Software, Civil, AI).
    6. **Agriculture & Rural** (e.g., Agri-Business, Forestry).
    7. **Law & Judiciary**.
    8. **Creative & Media** (e.g., Design, Journalism).

    Return the response as a valid JSON array of objects. 
    Each object should have:
    - id: a unique string slug
    - title: string
    - description: a short catchy summary (max 20 words)
    - popularity: a number between 50 and 100 representing demand/stability
    - category: e.g., "Government", "Defense", "Medical", "Tech", "Agriculture", "Law"
    - relevantDegrees: array of strings (list 2-3 most common degrees/courses)
    
    Do not wrap in markdown code blocks. Just return the raw JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    let text = response.text;
    if (!text) return [];
    
    text = text.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    
    return JSON.parse(text) as CareerOption[];
  } catch (error) {
    console.error("Backend Error (Options):", error);
    // Robust Fallback Data
    return [
      { id: "civil-services", title: "Civil Services (IAS/IPS)", description: "Top-tier government administration roles.", popularity: 99, category: "Government", relevantDegrees: ["Any Graduate Degree"] },
      { id: "defense", title: "Defense Services (NDA/CDS)", description: "Serve in Army, Navy, or Air Force.", popularity: 95, category: "Defense", relevantDegrees: ["12th PCM", "Graduation"] },
      { id: "software", title: "Software Engineer", description: "Build digital solutions.", popularity: 98, category: "Tech", relevantDegrees: ["B.Tech", "BCA"] },
      { id: "doctor", title: "Medical Professional", description: "Healthcare and patient treatment.", popularity: 98, category: "Medical", relevantDegrees: ["MBBS", "BDS"] }
    ];
  }
};

/**
 * BACKEND ROUTE: GET /career-details/:id
 * Generates comprehensive details including SPECIFIC COMPETITIVE EXAMS.
 */
export const fetchCareerDetails = async (careerTitle: string): Promise<CareerDetail> => {
  const prompt = `
    Create a detailed backend data response for the career: "${careerTitle}".
    
    CRITICAL: Differentiate between "Educational Degrees" and "Competitive Exams".
    
    If it is a **Government/Defense/Banking Job**:
    - 'competitiveExams' MUST list the actual selection exams (e.g., UPSC CSE, SSC CGL, IBPS PO, NDA, CDS, RRB NTPC).
    - 'educationalPaths' should list the eligibility degree (e.g., Bachelor's Degree).

    If it is a **Professional/Private Career** (Doctor, Engineer, CA, Lawyer):
    - 'competitiveExams' MUST list the entrance exams (e.g., JEE Mains, NEET, CLAT, CAT, CA Foundation).
    - 'educationalPaths' should list the specific degree.

    The response must be strictly valid JSON text matching this structure. Do NOT use Markdown code blocks.
    {
      "title": "${careerTitle}",
      "description": "A detailed overview (2-3 sentences)",
      "sector": "Broad Sector Name (e.g. Government, Healthcare, Private)",
      "educationalPaths": [
        { 
          "name": "Degree Name", 
          "duration": "Duration", 
          "description": "Overview of degree",
          "curriculum": ["Key Subject 1", "Key Subject 2", "Key Subject 3"]
        }
      ],
      "competitiveExams": [
        {
          "name": "Exam Name (e.g. UPSC CSE / JEE Advanced)",
          "type": "Entrance or Job Selection",
          "description": "What this exam is for and difficulty level.",
          "frequency": "e.g. Once a year"
        }
      ],
      "admissionProcess": {
         "steps": ["Step 1", "Step 2", "Step 3"]
      },
      "topCollegesOrInstitutes": ["College/Institute 1", "College/Institute 2"],
      "roadmap": ["Step 1...", "Step 2...", "Step 3...", "Step 4...", "Step 5..."],
      "subjects": [
        { "name": "Subject Name", "description": "Brief description..." }
      ],
      "skills": ["Skill 1", "Skill 2"],
      "specializations": [
        { "name": "Branch Name", "description": "Details about this branch." }
      ],
      "resources": [
        { "title": "Resource Name", "type": "course" | "video" | "article", "source": "Source Name", "url": "URL" }
      ],
      "salaryRange": "Estimated Salary",
      "futureScope": "Future outlook"
    }

    Use Google Search to find REAL, high-quality information regarding specific exams and colleges.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      }
    });

    let text = response.text;
    if (!text) throw new Error("No content generated");

    text = text.replace(/^```json\s*/, '').replace(/\s*```$/, '').trim();
    
    const details = JSON.parse(text) as CareerDetail;

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
      chunks.forEach((chunk) => {
        if (chunk.web?.uri && chunk.web?.title) {
           const exists = details.resources.some(r => r.url === chunk.web?.uri);
           if (!exists) {
             details.resources.push({
               title: chunk.web.title,
               url: chunk.web.uri,
               type: 'website',
               source: 'Google Search'
             });
           }
        }
      });
    }

    return details;

  } catch (error) {
    console.error("Backend Error (Details):", error);
    return {
      title: careerTitle,
      description: "Data currently unavailable.",
      sector: "General",
      educationalPaths: [{ name: "Degree", duration: "Varies", description: "Degree details.", curriculum: [] }],
      competitiveExams: [{ name: "Standard Exam", type: "Entrance", description: "Standard entrance test." }],
      admissionProcess: { steps: ["Check details"] },
      topCollegesOrInstitutes: [],
      roadmap: [],
      subjects: [],
      skills: [],
      specializations: [],
      resources: [],
      salaryRange: "N/A",
      futureScope: "N/A"
    };
  }
};

/**
 * BACKEND ROUTE: POST /chat
 * Handles conversational logic.
 */
export const sendChatMessage = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  try {
    const historyContent = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const chat = ai.chats.create({
      model: modelId,
      config: {
        systemInstruction: "You are 'Career Buddy'. You are an expert on ALL SECTORS including Government Jobs (UPSC, SSC), Defense, Banking, and Private Tech. Always suggest specific EXAMS when asked about careers.",
      },
      history: historyContent
    });

    const result = await chat.sendMessage({
      message: newMessage
    });

    return result.text || "I'm thinking...";
  } catch (error) {
    console.error("Backend Error (Chat):", error);
    return "Connection error. Please try again.";
  }
};