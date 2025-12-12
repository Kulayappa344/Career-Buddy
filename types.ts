export interface CareerOption {
  id: string;
  title: string;
  description: string;
  popularity: number; // 0-100
  category: string;
  relevantDegrees: string[]; // e.g. ["B.Tech", "B.Sc"]
}

export interface SubjectDetail {
  name: string;
  description: string;
}

export interface ExamDetail {
  name: string;
  type: 'Entrance' | 'Job Selection' | 'Certification'; // e.g. JEE (Entrance) vs UPSC (Job)
  description: string;
  frequency?: string; // e.g. "Once a year"
}

export interface EducationalPath {
  name: string;
  duration: string; // e.g. "4 Years" or "6 Months"
  description: string; // Brief overview of the course
  curriculum: string[]; // Key topics covered
}

export interface Specialization {
  name: string;
  description: string; // What this branch focuses on
}

export interface CareerDetail {
  title: string;
  description: string;
  sector: string; // e.g. "Government", "Private", "Healthcare"
  educationalPaths: EducationalPath[]; // Detailed course info
  competitiveExams: ExamDetail[]; // SPECIFIC competitive exams
  admissionProcess: {
    steps: string[];
  };
  topCollegesOrInstitutes: string[];
  roadmap: string[];
  subjects: SubjectDetail[];
  skills: string[];
  specializations: Specialization[]; // Detailed branch info
  resources: Array<{
    title: string;
    url?: string;
    type: 'video' | 'article' | 'course' | 'website';
    source: string;
  }>;
  salaryRange?: string;
  futureScope?: string;
}

export enum EducationLevel {
  CLASS_10 = "Class 10",
  CLASS_12_SCIENCE_MATH = "Class 12 (Science - PCM)",
  CLASS_12_SCIENCE_BIO = "Class 12 (Science - PCB)",
  CLASS_12_COMMERCE = "Class 12 (Commerce)",
  CLASS_12_ARTS = "Class 12 (Arts/Humanities)",
  GRADUATION = "Graduation/College",
}

export type ViewState = 'HOME' | 'EXPLORE' | 'DETAILS' | 'CONTACT' | 'ADMIN';

export interface ResourceRequest {
  id: string;
  title: string;
  url: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}