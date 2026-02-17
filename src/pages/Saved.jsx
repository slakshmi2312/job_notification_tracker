import { useEffect, useMemo, useState } from "react"
import { jobs } from "../data/jobs"
import { getSavedJobIds } from "../utils/savedJobs"
import JobCard from "../components/JobCard"
import Toast from "../components/Toast"

export default function Saved() {
  const [savedVersion, setSavedVersion] = useState(0)
  const [statusVersion, setStatusVersion] = useState(0)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(t)
  }, [toast])

  const savedJobs = useMemo(() => {
    const ids = getSavedJobIds()
    return jobs.filter((job) => ids.includes(job.id))
  }, [savedVersion])

  return (
    <div className="page-with-empty saved-page">
      <h1>Saved</h1>
      {savedJobs.length === 0 ? (
        <div className="kn-empty">
          <p className="kn-empty__title">No saved jobs yet.</p>
          <p className="kn-empty__hint">
            Jobs you save will appear here. Set up your preferences in Settings
            to get started.
          </p>
        </div>
      ) : (
        <div className="job-list">
          {savedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              showUnsave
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
