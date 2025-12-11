import { GoogleGenAI } from "@google/genai";
import { CareerDetail, CareerOption, ChatMessage } from "../types";

// Initialize Gemini Client
// Note: In a real production app, ensure API keys are handled securely.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelId = "gemini-2.5-flash";

/**
 * Generates a list of career options based on education level.
 */
export const fetchCareerOptions = async (level: string): Promise<CareerOption[]> => {
  const prompt = `
    I am a student who just finished ${level}. 
    List 9 distinct career paths/options available to me.
    
    The list MUST be diverse and cover the following categories explicitly:
    1. **Government / Public Sector Jobs** (e.g., Civil Services, Banking, Railways, Defense, PSU).
    2. **High-Demand Private Sector** (e.g., Tech, Data, Management).
    3. **Eco-friendly / Sustainable Careers** (e.g., Environmental Science, Green Energy).
    4. **Traditional / Stable Careers** (e.g., Teaching, Core Engineering, Law).
    5. **Creative / Niche Careers** (e.g., Design, Media, Research).

    Include options with varying levels of "demand" - from high-growth trending jobs to stable, steady-demand jobs.

    Return the response as a valid JSON array of objects. 
    Each object should have:
    - id: a unique string slug
    - title: string
    - description: a short catchy summary (max 20 words)
    - popularity: a number between 50 and 100 representing demand or stability (use high numbers for very stable govt jobs too)
    - category: e.g., "Government", "Tech", "Sustainability", "Healthcare", "Creative", "Core Engineering"
    - relevantDegrees: array of strings (list 2-3 most common degrees/courses to start this career, e.g. ["B.Tech", "B.A."])
    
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
    
    // Sanitize in case model adds markdown despite mimeType
    text = text.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    
    return JSON.parse(text) as CareerOption[];
  } catch (error) {
    console.error("Error fetching career options:", error);
    // Fallback data in case of error
    return [
      { 
        id: "civil-services", 
        title: "Civil Services (IAS/IPS)", 
        description: "Prestigious administrative roles serving the nation.", 
        popularity: 99, 
        category: "Government",
        relevantDegrees: ["Any Bachelor's Degree"]
      },
      { 
        id: "sw-dev", 
        title: "Software Development", 
        description: "Build apps and websites for the digital world.", 
        popularity: 95, 
        category: "Tech",
        relevantDegrees: ["B.Tech CS", "BCA"]
      },
      { 
        id: "env-consultant", 
        title: "Environmental Consultant", 
        description: "Advise on sustainability and eco-friendly practices.", 
        popularity: 85, 
        category: "Sustainability",
        relevantDegrees: ["B.Sc Environmental Science", "M.Sc"]
      },
      { 
        id: "teacher", 
        title: "School Teacher", 
        description: "Educate and shape the future generation.", 
        popularity: 80, 
        category: "Education",
        relevantDegrees: ["B.Ed", "B.A./B.Sc"]
      }
    ];
  }
};

/**
 * Generates detailed roadmap and resources for a specific career using Search Grounding.
 */
export const fetchCareerDetails = async (careerTitle: string): Promise<CareerDetail> => {
  const prompt = `
    Create a comprehensive career guide for becoming a "${careerTitle}".
    
    If this is a **Government Job** or **Public Sector role**:
    - 'educationalPaths' should list the eligibility degrees.
    - 'admissionProcess' should detail the **Job Selection Process** (e.g., Specific Exams like UPSC, SSC, IBPS, Physical Tests, Interviews).
    - 'topCollegesOrInstitutes' should list Top Coaching Centers or Training Institutes (if applicable) or top Universities for the eligibility degree.

    If this is a **Private Sector** or **Academic path**:
    - Focus on Entrance Exams for Colleges and Admission steps.

    The response must be strictly valid JSON text matching this structure. Do NOT use Markdown code blocks.
    {
      "title": "${careerTitle}",
      "description": "A detailed overview (2-3 sentences)",
      "educationalPaths": [
        { 
          "name": "Degree/Course Name", 
          "duration": "Duration (e.g. 4 Years)", 
          "description": "What this course/degree covers.",
          "curriculum": ["Key Subject 1", "Key Subject 2", "Key Subject 3"]
        }
      ],
      "admissionProcess": {
         "exams": ["Exam Name 1 (e.g. UPSC, JEE, NEET, CAT)", "Exam Name 2"],
         "steps": ["Step 1: Eligibility Check", "Step 2: Entrance Exam / Prelims", "Step 3: Mains / Interview"]
      },
      "topCollegesOrInstitutes": ["Institute/College 1", "Institute/College 2", "Platform 1"],
      "roadmap": ["Step 1...", "Step 2...", "Step 3...", "Step 4...", "Step 5..."],
      "subjects": [
        { "name": "Subject Name", "description": "Brief description of what is learned..." }
      ],
      "skills": ["Skill 1", "Skill 2", ...],
      "specializations": [
        { "name": "Branch/Role Name", "description": "Details about this specialization." }
      ],
      "resources": [
        { "title": "Resource Name", "type": "course" | "video" | "article", "source": "Source Name (e.g. Coursera, YouTube, Official Govt Website)", "url": "URL if found" }
      ],
      "salaryRange": "Estimated Annual Salary range in USD and INR",
      "futureScope": "Brief outlook on future demand"
    }

    Use Google Search to find REAL, high-quality information:
    1. Specific exams (Govt or Private).
    2. Actual official websites for Govt jobs (e.g., upsc.gov.in) or top colleges.
    3. Accurate curriculum details.
    4. Learning resources.
    If you find a real URL, put it in the 'url' field.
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

    // Clean markdown code blocks if present (e.g. ```json ... ```)
    // Using a robust regex to handle various markdown formats
    text = text.replace(/^```json\s*/, '').replace(/\s*```$/, '').trim();
    
    const details = JSON.parse(text) as CareerDetail;

    // Extract grounding chunks (URLs) and append to resources if not already present
    // This ensures we display sources found by the Google Search tool
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
      chunks.forEach((chunk) => {
        if (chunk.web?.uri && chunk.web?.title) {
           // Avoid duplicates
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
    console.error("Error fetching career details:", error);
    return {
      title: careerTitle,
      description: "We are currently generating the freshest data for this career. Please try again shortly.",
      educationalPaths: [{ name: "Bachelor's Degree", duration: "3-4 Years", description: "Standard undergraduate degree.", curriculum: ["Core Subjects"] }],
      admissionProcess: { exams: [], steps: ["Check Requirements"] },
      topCollegesOrInstitutes: [],
      roadmap: ["Analyze Interests", "Learn Basics", "Build Projects"],
      subjects: [{ name: "Core Concepts", description: "Fundamental principles of the field." }],
      skills: ["General Skills"],
      specializations: [{ name: "General", description: "General practice in this field." }],
      resources: [],
      salaryRange: "Varies",
      futureScope: "Stable"
    };
  }
};

/**
 * Sends a message to the AI Chat Bot.
 */
export const sendChatMessage = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  try {
    // Convert ChatMessage[] to the format expected by the SDK history
    const historyContent = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const chat = ai.chats.create({
      model: modelId,
      config: {
        systemInstruction: "You are 'Career Buddy', a friendly and knowledgeable career counselor AI. Your goal is to help students navigate their career paths, suggest resources, and explain educational requirements. You cover everything from Private Tech jobs to Government Civil Services. Be encouraging, concise, and helpful. Use emojis occasionally.",
      },
      history: historyContent
    });

    const result = await chat.sendMessage({
      message: newMessage
    });

    return result.text || "I'm having a bit of trouble thinking right now. Can you ask that again?";
  } catch (error) {
    console.error("Chat error:", error);
    return "Sorry, I'm experiencing a temporary connection issue. Please try again.";
  }
};