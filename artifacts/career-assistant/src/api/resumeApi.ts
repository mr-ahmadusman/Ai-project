import axiosInstance from './axiosInstance';

// Mock implementations returning dummy data with simulated delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const analyzeResume = async (file: File | string, jobDescription: string) => {
  await delay(2000);
  return {
    score: 78,
    missingKeywords: ['Agile', 'GraphQL', 'AWS', 'Docker'],
    strengths: [
      'Strong quantifiable achievements in past roles',
      'Clear progression in career history',
      'Good use of action verbs'
    ],
    improvements: [
      'Add more specific technical skills to match the job description',
      'Reduce the length of the summary section',
      'Include links to portfolio or GitHub'
    ]
  };
};

export interface ResumeBuilderData {
  personalInfo: Record<string, string>;
  experience: Record<string, string>[];
  education: Record<string, string>[];
  skills: string[];
  certifications: Record<string, string>[];
}

export const buildResume = async (data: ResumeBuilderData) => {
  await delay(2000);
  return {
    success: true,
    message: 'Resume generated successfully',
    pdfUrl: '/mock-resume.pdf'
  };
};

export const getResumeHistory = async () => {
  await delay(1000);
  return [
    { id: '1', date: '2024-05-10', role: 'Frontend Developer', score: 85 },
    { id: '2', date: '2024-05-12', role: 'Senior React Developer', score: 72 },
    { id: '3', date: '2024-05-15', role: 'UI Engineer', score: 91 },
  ];
};

export const improveResumeSection = async (section: string, content: string) => {
  await delay(1500);
  return {
    improvedContent: `Improved version of ${section}:\nDeveloped highly scalable web applications using modern technologies, resulting in a 30% increase in user engagement and 15% reduction in load times.`
  };
};
