export interface Student {
  id: string;
  name: string;
  grade: string;
  class: string;
  studentId: string;
  avatar?: string;
}

export interface Subject {
  name: string;
  score: number;
  maxScore: number;
  grade: string;
  status: "excellent" | "good" | "average" | "needs-improvement";
}

export interface StudentReport {
  student: Student;
  subjects: Subject[];
  totalScore: number;
  maxTotalScore: number;
  averageScore: number;
  rank: number;
  totalStudents: number;
  semester: string;
  academicYear: string;
}

export interface FilterOptions {
  grade?: string;
  class?: string;
  searchTerm?: string;
}
