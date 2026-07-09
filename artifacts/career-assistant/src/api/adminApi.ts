const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  status: 'Active' | 'Blocked';
  role: 'user' | 'admin';
}

export const getUsers = async (): Promise<AdminUser[]> => {
  await delay(1000);
  return Array.from({ length: 15 }).map((_, i) => ({
    id: `usr_${i}`,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    joinDate: new Date(Date.now() - Math.random() * 10000000000).toISOString().split('T')[0],
    status: (Math.random() > 0.2 ? 'Active' : 'Blocked') as AdminUser['status'],
    role: 'user',
  }));
};

export const blockUser = async (userId: string, blocked: boolean) => {
  await delay(800);
  return { success: true };
};

export const deleteUser = async (userId: string) => {
  await delay(800);
  return { success: true };
};

export const getAnalytics = async () => {
  await delay(1200);
  return {
    totals: {
      users: 12450,
      resumesAnalyzed: 45200,
      interviewsConducted: 8900,
      coverLetters: 15300
    },
    dailySignups: Array.from({ length: 30 }).map((_, i) => ({
      date: `2024-05-${(i + 1).toString().padStart(2, '0')}`,
      count: Math.floor(Math.random() * 50) + 10
    })),
    topRoles: [
      { name: 'Frontend Developer', count: 1200 },
      { name: 'Data Scientist', count: 950 },
      { name: 'Product Manager', count: 820 },
      { name: 'UX Designer', count: 600 }
    ],
    avgScores: Array.from({ length: 30 }).map((_, i) => ({
      date: `2024-05-${(i + 1).toString().padStart(2, '0')}`,
      score: Math.floor(Math.random() * 15) + 70
    })),
    interviewCompletion: [
      { name: 'Completed', value: 75 },
      { name: 'Dropped', value: 25 }
    ]
  };
};

export interface JobRole {
  id: string;
  name: string;
  category: string;
  questionsCount: number;
}

export const manageJobRoles = async (): Promise<JobRole[]> => {
  await delay(1000);
  return [
    { id: '1', name: 'Frontend Developer', category: 'Engineering', questionsCount: 45 },
    { id: '2', name: 'Backend Developer', category: 'Engineering', questionsCount: 52 },
    { id: '3', name: 'Product Manager', category: 'Product', questionsCount: 38 },
    { id: '4', name: 'UX Designer', category: 'Design', questionsCount: 41 },
    { id: '5', name: 'Data Scientist', category: 'Data', questionsCount: 60 },
    { id: '6', name: 'Marketing Manager', category: 'Marketing', questionsCount: 25 },
    { id: '7', name: 'DevOps Engineer', category: 'Engineering', questionsCount: 48 },
    { id: '8', name: 'Sales Representative', category: 'Sales', questionsCount: 30 },
  ];
};
