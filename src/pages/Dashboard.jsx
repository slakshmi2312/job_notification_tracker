import { useEffect, useMemo, useState } from "react"
import { jobs } from "../data/jobs"
import { getPreferences } from "../utils/preferences"
import { getStatus } from "../utils/jobStatus"
import { computeMatchScore, salarySortValue } from "../utils/matchScore"
import FilterBar from "../components/FilterBar"
import JobCard from "../components/JobCard"
import Toast from "../components/Toast"

function getUnique(arr) {
  return [...new Set(arr)].sort()
}

export default function Dashboard() {
  const [keyword, setKeyword] = useState("")
  const [location, setLocation] = useState("")
  const [mode, setMode] = useState("")
  const [experience, setExperience] = useState("")
  const [source, setSource] = useState("")
  const [sort, setSort] = useState("latest")
  const [onlyAboveThreshold, setOnlyAboveThreshold] = useState(false)
  const [savedVersion, setSavedVersion] = useState(0)
  const [statusFilter, setStatusFilter] = useState("")
  const [statusVersion, setStatusVersion] = useState(0)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(t)
  }, [toast])

  const { filteredJobs, locations, modes, experiences, sources, hasPreferences } = useMemo(() => {
    const preferences = getPreferences()
    const hasPrefs =
      (preferences.roleKeywords && preferences.roleKeywords.trim() !== "") ||
      (preferences.preferredLocations && preferences.preferredLocations.length > 0) ||
      (preferences.preferredMode && preferences.preferredMode.length > 0) ||
      (preferences.experienceLevel && preferences.experienceLevel !== "") ||
      (preferences.skills && preferences.skills.trim() !== "");
    const locs = getUnique(jobs.map((j) => j.location))
    const mods = getUnique(jobs.map((j) => j.mode))
    const exps = getUnique(jobs.map((j) => j.experience))
    const srcs = getUnique(jobs.map((j) => j.source))

    const withScores = jobs.map((job) => ({
      job,
      matchScore: computeMatchScore(job, preferences),
      salarySort: salarySortValue(job.salaryRange),
    }))

    let list = withScores.filter(({ job }) => {
      const kw = keyword.trim().toLowerCase()
      if (kw) {
        const match =
          job.title.toLowerCase().includes(kw) ||
          job.company.toLowerCase().includes(kw)
        if (!match) return false
      }
      if (location && job.location !== location) return false
      if (mode && job.mode !== mode) return false
      if (experience && job.experience !== experience) return false
      if (source && job.source !== source) return false
      if (statusFilter) {
        if (getStatus(job.id) !== statusFilter) return false
      }
      return true
    })

    if (onlyAboveThreshold && hasPrefs) {
      const threshold = preferences.minMatchScore ?? 40
      list = list.filter(({ matchScore }) => matchScore >= threshold)
    }

    list = [...list].sort((a, b) => {
      if (sort === "latest") return a.job.postedDaysAgo - b.job.postedDaysAgo
      if (sort === "oldest") return b.job.postedDaysAgo - a.job.postedDaysAgo
      if (sort === "match") return b.matchScore - a.matchScore
      if (sort === "salary") return b.salarySort - a.salarySort
      return 0
    })

    return {
      filteredJobs: list,
      locations: locs,
      modes: mods,
      experiences: exps,
      sources: srcs,
      hasPreferences: hasPrefs,
    }
  }, [keyword, location, mode, experience, source, sort, onlyAboveThreshold, statusFilter, statusVersion])

  return (
    <div className="dashboard-page page-with-empty">
      <h1>Dashboard</h1>
      {!hasPreferences && (
        <div className="dashboard-banner" role="status">
          Set your preferences to activate intelligent matching.
        </div>
      )}
      {hasPreferences && (
        <div className="dashboard-toggle">
          <label>
            <input
              type="checkbox"
              checked={onlyAboveThreshold}
              onChange={(e) => setOnlyAboveThreshold(e.target.checked)}
            />
            Show only jobs above my threshold
          </label>
        </div>
      )}
      <FilterBar
        keyword={keyword}
        onKeywordChange={setKeyword}
        location={location}
        onLocationChange={setLocation}
        mode={mode}
        onModeChange={setMode}
        experience={experience}
        onExperienceChange={setExperience}
        source={source}
        onSourceChange={setSource}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        sort={sort}
        onSortChange={setSort}
        locations={locations}
        modes={modes}
        experiences={experiences}
        sources={sources}
      />
      {filteredJobs.length === 0 ? (
        <div className="kn-empty">
          <p className="kn-empty__title">No roles match your criteria.</p>
          <p className="kn-empty__hint">
            Adjust filters or lower threshold.
          </p>
        </div>
      ) : (
        <div className="job-list">
          {filteredJobs.map(({ job, matchScore }) => (
            <JobCard
              key={job.id}
              job={job}
              matchScore={matchScore}
              onSavedChange={() => setSavedVersion((v) => v + 1)}
              onStatusChange={(status) => {
                setStatusVersion((v) => v + 1)
                if (status !== "Not Applied") setToast(`Status updated: ${status}`)
              }}
            />
          ))}
        </div>
      )}
      <Toast message={toast} />
    </div>
  )
}
