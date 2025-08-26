import { StudentReport } from "@/types/student";

interface StudentDetailProps {
  report: StudentReport | null;
  onClose: () => void;
}

export default function StudentDetail({ report, onClose }: StudentDetailProps) {
  if (!report) return null;

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "excellent":
        return "badge-excellent-border";
      case "good":
        return "badge-good-border";
      case "average":
        return "badge-average-border";
      case "needs-improvement":
        return "badge-needs-improvement-border";
      default:
        return "badge-good-border";
    }
  };

  const getProgressClass = (percentage: number) => {
    if (percentage >= 80) return "progress-excellent";
    if (percentage >= 70) return "progress-good";
    if (percentage >= 60) return "progress-average";
    return "progress-needs-improvement";
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        {/* Header */}
        <div className="modal-header">
          <div className="flex-between">
            <div className="flex-center space-x-4">
              <div className="w-16 h-16 bg-white rounded-full flex-center text-blue-600 font-bold text-xl">
                {report.student.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-2xl font-bold">{report.student.name}</h2>
                <p className="text-blue-100">
                  {report.student.grade} ห้อง {report.student.class} | รหัส:{" "}
                  {report.student.studentId}
                </p>
              </div>
            </div>
            <button onClick={onClose} className="modal-close-btn">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Summary Stats */}
          <div className="grid-stats mb-8">
            <div className="p-4 rounded-lg text-center bg-blue-50">
              <p className="text-3xl font-bold text-blue-600">
                {report.averageScore.toFixed(1)}
              </p>
              <p className="text-sm text-blue-700">คะแนนเฉลี่ย</p>
            </div>
            <div className="p-4 rounded-lg text-center bg-green-50">
              <p className="text-3xl font-bold text-green-600">
                {report.totalScore}
              </p>
              <p className="text-sm text-green-700">คะแนนรวม</p>
            </div>
            <div className="p-4 rounded-lg text-center bg-purple-50">
              <p className="text-3xl font-bold text-purple-600">
                {report.rank}
              </p>
              <p className="text-sm text-purple-700">อันดับที่</p>
            </div>
            <div className="p-4 rounded-lg text-center bg-orange-50">
              <p className="text-3xl font-bold text-orange-600">
                {report.totalStudents}
              </p>
              <p className="text-sm text-orange-700">นักเรียนทั้งหมด</p>
            </div>
          </div>

          {/* Subject Details */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              รายละเอียดผลการเรียน
            </h3>
            <div className="space-y-4">
              {report.subjects.map((subject, index) => {
                const percentage = (subject.score / subject.maxScore) * 100;
                return (
                  <div key={index} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex-between mb-3">
                      <h4 className="font-semibold text-gray-800">
                        {subject.name}
                      </h4>
                      <div className="flex-center space-x-3">
                        <span
                          className={`badge-base ${getStatusBadgeClass(
                            subject.status
                          )}`}
                        >
                          {subject.grade}
                        </span>
                        <span className="text-lg font-bold text-gray-700">
                          {subject.score}/{subject.maxScore}
                        </span>
                      </div>
                    </div>
                    <div className="progress-bar">
                      <div
                        className={`h-2 rounded-full ${getProgressClass(
                          percentage
                        )}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      คะแนน: {subject.score} จาก {subject.maxScore} (
                      {percentage.toFixed(1)}%)
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Academic Info */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              ข้อมูลการศึกษา
            </h3>
            <div className="grid-info">
              <div>
                <p className="text-sm text-gray-600">ปีการศึกษา</p>
                <p className="font-medium text-gray-800">
                  {report.academicYear}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">ภาคเรียน</p>
                <p className="font-medium text-gray-800">
                  ภาคเรียนที่ {report.semester}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
