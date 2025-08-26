import { FilterOptions } from "@/types/student";

interface SearchFiltersProps {
  filterOptions: FilterOptions;
  onFilterChange: (filters: Partial<FilterOptions>) => void;
  onClearFilters: () => void;
}

export default function SearchFilters({
  filterOptions,
  onFilterChange,
  onClearFilters,
}: SearchFiltersProps) {
  return (
    <div className="card-base mb-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4 font-thai-heading">
        ค้นหาและกรองข้อมูล
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Search Input */}
        <div className="md:col-span-2">
          <label
            htmlFor="search"
            className="block text-sm font-medium text-gray-700 mb-2 font-thai"
          >
            ค้นหานักเรียน
          </label>
          <input
            type="text"
            id="search"
            placeholder="ชื่อนักเรียน หรือ รหัสนักเรียน"
            value={filterOptions.searchTerm || ""}
            onChange={(e) => onFilterChange({ searchTerm: e.target.value })}
            className="input-search font-thai"
          />
        </div>

        {/* Grade Filter */}
        <div>
          <label
            htmlFor="grade"
            className="block text-sm font-medium text-gray-700 mb-2 font-thai"
          >
            ระดับชั้น
          </label>
          <select
            id="grade"
            value={filterOptions.grade || ""}
            onChange={(e) =>
              onFilterChange({ grade: e.target.value || undefined })
            }
            className="input-search font-thai"
          >
            <option value="">ทั้งหมด</option>
            <option value="ม.1">มัธยมศึกษาปีที่ 1</option>
            <option value="ม.2">มัธยมศึกษาปีที่ 2</option>
            <option value="ม.3">มัธยมศึกษาปีที่ 3</option>
            <option value="ม.4">มัธยมศึกษาปีที่ 4</option>
            <option value="ม.5">มัธยมศึกษาปีที่ 5</option>
            <option value="ม.6">มัธยมศึกษาปีที่ 6</option>
          </select>
        </div>

        {/* Class Filter */}
        <div>
          <label
            htmlFor="class"
            className="block text-sm font-medium text-gray-700 mb-2 font-thai"
          >
            ห้องเรียน
          </label>
          <select
            id="class"
            value={filterOptions.class || ""}
            onChange={(e) =>
              onFilterChange({ class: e.target.value || undefined })
            }
            className="input-search font-thai"
          >
            <option value="">ทั้งหมด</option>
            <option value="1/1">1/1</option>
            <option value="1/2">1/2</option>
            <option value="2/1">2/1</option>
            <option value="2/2">2/2</option>
            <option value="3/1">3/1</option>
            <option value="3/2">3/2</option>
          </select>
        </div>
      </div>

      {/* Clear Filters Button */}
      <div className="mt-4 flex justify-end">
        <button onClick={onClearFilters} className="btn-clear font-thai">
          ล้างตัวกรอง
        </button>
      </div>
    </div>
  );
}
