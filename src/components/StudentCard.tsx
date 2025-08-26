import { StudentReport } from "@/types/student";

interface StudentCardProps {
  report: StudentReport;
  onSelect: (report: StudentReport) => void;
  isSelected: boolean;
}

export default function StudentCard({
  report,
  onSelect,
  isSelected,
}: StudentCardProps) {
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "excellent":
        return "badge-excellent";
      case "good":
        return "badge-good";
      case "average":
        return "badge-average";
      case "needs-improvement":
        return "badge-needs-improvement";
      default:
        return "badge-good";
    }
  };

  const getRankBadgeClass = (rank: number) => {
    if (rank === 1) return "rank-first";
    if (rank === 2) return "rank-second";
    if (rank === 3) return "rank-third";
    return "rank-default";
  };

  return (
    <div
      className={isSelected ? "card-selected" : "card-hover"}
      onClick={() => onSelect(report)}
    >
      {/* Header */}
      <div className="flex-between mb-4">
        <div className="flex-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex-center text-white font-semibold">
            {report.student.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">
              {report.student.name}
            </h3>
            <p className="text-sm text-gray-600">
              รหัส: {report.student.studentId}
            </p>
          </div>
        </div>
        <div className={`badge-base ${getRankBadgeClass(report.rank)}`}>
          อันดับที่ {report.rank}
        </div>
      </div>

      {/* Class Info */}
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          {report.student.grade} ห้อง {report.student.class}
        </p>
      </div>

      {/* Score Summary */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-600">
            {report.averageScore.toFixed(1)}
          </p>
          <p className="text-xs text-gray-600">คะแนนเฉลี่ย</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-green-600">
            {report.totalScore}
          </p>
          <p className="text-xs text-gray-600">คะแนนรวม</p>
        </div>
      </div>

      {/* Subject Grades */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-700 mb-2">ผลการเรียน:</p>
        <div className="grid grid-cols-2 gap-2">
          {report.subjects.slice(0, 4).map((subject, index) => (
            <div key={index} className="flex-between text-xs">
              <span className="text-gray-600 truncate">{subject.name}</span>
              <span
                className={`badge-base ${getStatusBadgeClass(subject.status)}`}
              >
                {subject.grade}
              </span>
            </div>
          ))}
        </div>
        {report.subjects.length > 4 && (
          <p className="text-xs text-gray-500 text-center mt-2">
            และอีก {report.subjects.length - 4} วิชา
          </p>
        )}
      </div>
    </div>
  );
}
