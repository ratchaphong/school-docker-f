export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex-between">
          <div className="flex-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-lg flex-center text-blue-600">
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold font-thai-heading">
                ระบบรายงานผลการเรียน
              </h1>
              <p className="text-blue-100 text-sm font-thai">
                Student Performance Report System
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-sm font-thai">ปีการศึกษา 2567</p>
            <p className="text-blue-100 text-sm font-thai">ภาคเรียนที่ 1</p>
          </div>
        </div>
      </div>
    </header>
  );
}
