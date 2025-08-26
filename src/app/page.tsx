"use client";

import { useStudentReports } from "@/hooks/useStudentReports";
import Header from "@/components/Header";
import SearchFilters from "@/components/SearchFilters";
import StudentCard from "@/components/StudentCard";
import StudentDetail from "@/components/StudentDetail";

export default function Home() {
  const {
    reports,
    selectedReport,
    setSelectedReport,
    filterOptions,
    updateFilter,
    clearFilters,
    totalReports,
  } = useStudentReports();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-6 py-8">
        <SearchFilters
          filterOptions={filterOptions}
          onFilterChange={updateFilter}
          onClearFilters={clearFilters}
        />

        {/* Results Summary */}
        <div className="mb-6">
          <div className="flex-between">
            <h2 className="text-xl font-semibold text-gray-800">
              รายงานผลการเรียน ({reports.length} จาก {totalReports} คน)
            </h2>
            {reports.length === 0 && (
              <p className="text-gray-500">
                ไม่พบข้อมูลที่ตรงกับเงื่อนไขการค้นหา
              </p>
            )}
          </div>
        </div>

        {/* Student Cards Grid */}
        <div className="grid-responsive">
          {reports.map((report) => (
            <StudentCard
              key={report.student.id}
              report={report}
              onSelect={setSelectedReport}
              isSelected={selectedReport?.student.id === report.student.id}
            />
          ))}
        </div>

        {/* Empty State */}
        {reports.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex-center mx-auto mb-4">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              ไม่พบข้อมูล
            </h3>
            <p className="text-gray-500">
              ลองเปลี่ยนเงื่อนไขการค้นหาหรือล้างตัวกรอง
            </p>
          </div>
        )}
      </main>

      {/* Student Detail Modal */}
      <StudentDetail
        report={selectedReport}
        onClose={() => setSelectedReport(null)}
      />
    </div>
  );
}
