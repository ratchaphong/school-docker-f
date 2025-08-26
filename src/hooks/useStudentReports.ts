import { useState, useMemo } from "react";
import { StudentReport, FilterOptions } from "@/types/student";

// Mock data
const mockReports: StudentReport[] = [
  {
    student: {
      id: "1",
      name: "สมชาย ใจดี",
      grade: "ม.3",
      class: "3/1",
      studentId: "2566001",
      avatar: "/api/placeholder/40/40",
    },
    subjects: [
      {
        name: "คณิตศาสตร์",
        score: 85,
        maxScore: 100,
        grade: "A",
        status: "excellent",
      },
      {
        name: "วิทยาศาสตร์",
        score: 78,
        maxScore: 100,
        grade: "B+",
        status: "good",
      },
      {
        name: "ภาษาไทย",
        score: 92,
        maxScore: 100,
        grade: "A",
        status: "excellent",
      },
      {
        name: "ภาษาอังกฤษ",
        score: 88,
        maxScore: 100,
        grade: "A",
        status: "excellent",
      },
      {
        name: "สังคมศึกษา",
        score: 75,
        maxScore: 100,
        grade: "B",
        status: "good",
      },
    ],
    totalScore: 418,
    maxTotalScore: 500,
    averageScore: 83.6,
    rank: 3,
    totalStudents: 35,
    semester: "1",
    academicYear: "2567",
  },
  {
    student: {
      id: "2",
      name: "สมหญิง รักเรียน",
      grade: "ม.3",
      class: "3/1",
      studentId: "2566002",
      avatar: "/api/placeholder/40/40",
    },
    subjects: [
      {
        name: "คณิตศาสตร์",
        score: 95,
        maxScore: 100,
        grade: "A",
        status: "excellent",
      },
      {
        name: "วิทยาศาสตร์",
        score: 92,
        maxScore: 100,
        grade: "A",
        status: "excellent",
      },
      {
        name: "ภาษาไทย",
        score: 88,
        maxScore: 100,
        grade: "A",
        status: "excellent",
      },
      {
        name: "ภาษาอังกฤษ",
        score: 90,
        maxScore: 100,
        grade: "A",
        status: "excellent",
      },
      {
        name: "สังคมศึกษา",
        score: 85,
        maxScore: 100,
        grade: "A",
        status: "excellent",
      },
    ],
    totalScore: 450,
    maxTotalScore: 500,
    averageScore: 90.0,
    rank: 1,
    totalStudents: 35,
    semester: "1",
    academicYear: "2567",
  },
  {
    student: {
      id: "3",
      name: "วิชัย มุ่งมั่น",
      grade: "ม.3",
      class: "3/2",
      studentId: "2566003",
      avatar: "/api/placeholder/40/40",
    },
    subjects: [
      {
        name: "คณิตศาสตร์",
        score: 72,
        maxScore: 100,
        grade: "B",
        status: "good",
      },
      {
        name: "วิทยาศาสตร์",
        score: 68,
        maxScore: 100,
        grade: "C+",
        status: "average",
      },
      {
        name: "ภาษาไทย",
        score: 80,
        maxScore: 100,
        grade: "B+",
        status: "good",
      },
      {
        name: "ภาษาอังกฤษ",
        score: 65,
        maxScore: 100,
        grade: "C+",
        status: "average",
      },
      {
        name: "สังคมศึกษา",
        score: 75,
        maxScore: 100,
        grade: "B",
        status: "good",
      },
    ],
    totalScore: 360,
    maxTotalScore: 500,
    averageScore: 72.0,
    rank: 15,
    totalStudents: 35,
    semester: "1",
    academicYear: "2567",
  },
];

export const useStudentReports = () => {
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({});
  const [selectedReport, setSelectedReport] = useState<StudentReport | null>(
    null
  );

  const filteredReports = useMemo(() => {
    return mockReports.filter((report) => {
      if (filterOptions.grade && report.student.grade !== filterOptions.grade) {
        return false;
      }
      if (filterOptions.class && report.student.class !== filterOptions.class) {
        return false;
      }
      if (filterOptions.searchTerm) {
        const searchLower = filterOptions.searchTerm.toLowerCase();
        return (
          report.student.name.toLowerCase().includes(searchLower) ||
          report.student.studentId.includes(searchLower)
        );
      }
      return true;
    });
  }, [filterOptions]);

  const updateFilter = (newFilters: Partial<FilterOptions>) => {
    setFilterOptions((prev) => ({ ...prev, ...newFilters }));
  };

  const clearFilters = () => {
    setFilterOptions({});
  };

  return {
    reports: filteredReports,
    selectedReport,
    setSelectedReport,
    filterOptions,
    updateFilter,
    clearFilters,
    totalReports: mockReports.length,
  };
};
