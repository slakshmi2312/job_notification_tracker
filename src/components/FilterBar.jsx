export const SORT_OPTIONS = [
  { value: "latest", label: "Latest" },
  { value: "oldest", label: "Oldest" },
  { value: "match", label: "Match Score" },
  { value: "salary", label: "Salary" },
]

const STATUS_OPTIONS = [
  { value: "", label: "All" },
  { value: "Not Applied", label: "Not Applied" },
  { value: "Applied", label: "Applied" },
  { value: "Rejected", label: "Rejected" },
  { value: "Selected", label: "Selected" },
]

export default function FilterBar({
  keyword,
  onKeywordChange,
  location,
  onLocationChange,
  mode,
  onModeChange,
  experience,
  onExperienceChange,
  source,
  onSourceChange,
  statusFilter,
  onStatusFilterChange,
  sort,
  onSortChange,
  locations,
  modes,
  experiences,
  sources,
}) {
  return (
    <div className="filter-bar">
      <input
        type="search"
        className="kn-input filter-bar__search"
        placeholder="Search title or company..."
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
        aria-label="Search by title or company"
      />
      <select
        className="kn-input kn-select filter-bar__select"
        value={location}
        onChange={(e) => onLocationChange(e.target.value)}
        aria-label="Filter by location"
      >
        <option value="">All locations</option>
        {locations.map((loc) => (
          <option key={loc} value={loc}>{loc}</option>
        ))}
      </select>
      <select
        className="kn-input kn-select filter-bar__select"
        value={mode}
        onChange={(e) => onModeChange(e.target.value)}
        aria-label="Filter by mode"
      >
        <option value="">All modes</option>
        {modes.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>
      <select
        className="kn-input kn-select filter-bar__select"
        value={experience}
        onChange={(e) => onExperienceChange(e.target.value)}
        aria-label="Filter by experience"
      >
        <option value="">All experience</option>
        {experiences.map((exp) => (
          <option key={exp} value={exp}>{exp}</option>
        ))}
      </select>
      <select
        className="kn-input kn-select filter-bar__select"
        value={source}
        onChange={(e) => onSourceChange(e.target.value)}
        aria-label="Filter by source"
      >
        <option value="">All sources</option>
        {sources.map((src) => (
          <option key={src} value={src}>{src}</option>
        ))}
      </select>
      <select
        className="kn-input kn-select filter-bar__select"
        value={statusFilter}
        onChange={(e) => onStatusFilterChange(e.target.value)}
        aria-label="Filter by status"
      >
        {STATUS_OPTIONS.map((opt) => (
          <option key={opt.value || "all"} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <select
        className="kn-input kn-select filter-bar__select"
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}
