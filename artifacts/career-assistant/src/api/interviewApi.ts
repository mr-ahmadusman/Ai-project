import axiosInstance from './axiosInstance';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const startInterview = async (role: string, difficulty: string) => {
  await delay(1500);
  return {
    interviewId: 'int_' + Math.random().toString(36).substr(2, 9),
    firstQuestion: `Welcome! Let's start the interview for the ${role} position. Can you tell me about a time you faced a significant technical challenge and how you overcame it?`
  };
};

export const submitAnswer = async (interviewId: string, answer: string) => {
  await delay(2000);
  
  const mockResponses = [
    "That's a good approach. How did you handle communicating that to stakeholders?",
    "Interesting. What would you have done differently if you had half the time?",
    "Could you elaborate more on the specific architecture patterns you used there?",
    "Thank you for sharing that. Let's move on to the next topic. How do you approach testing in your projects?"
  ];
  
  return {
    nextQuestion: mockResponses[Math.floor(Math.random() * mockResponses.length)],
    isComplete: Math.random() > 0.8 // Randomly end after a few questions
  };
};

export const getInterviewResults = async (interviewId: string) => {
  await delay(1500);
  return {
    score: 82,
    feedback: [
      {
        question: "Can you tell me about a time you faced a significant technical challenge?",
        feedback: "Strong answer. You clearly articulated the problem and your role in solving it.",
        rating: "Good"
      },
      {
        question: "How did you handle communicating that to stakeholders?",
        feedback: "Could be more specific about the communication channels and frequency.",
        rating: "Needs Improvement"
      }
    ],
    strengths: ["Clear communication", "Problem-solving methodology", "Technical depth"],
    weaknesses: ["Stakeholder management examples", "System design considerations"]
  };
};
