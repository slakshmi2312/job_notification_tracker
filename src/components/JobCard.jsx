import { useState } from "react"
import { saveJobId, unsaveJobId, isJobSaved } from "../utils/savedJobs"
import { getStatus, setStatus } from "../utils/jobStatus"
import JobModal from "./JobModal"

const STATUS_OPTIONS = ["Not Applied", "Applied", "Rejected", "Selected"]

function formatPosted(days) {
  if (days === 0) return "Today"
  if (days === 1) return "1 day ago"
  return `${days} days ago`
}

function getMatchBadgeClass(score) {
  if (score == null) return null
  if (score >= 80) return "match-badge--high"
  if (score >= 60) return "match-badge--medium"
  if (score >= 40) return "match-badge--neutral"
  return "match-badge--low"
}

export default function JobCard({ job, matchScore, onSavedChange, onStatusChange, showUnsave = false }) {
  const [modalOpen, setModalOpen] = useState(false)
  const saved = isJobSaved(job.id)
  const status = getStatus(job.id)
  const matchBadgeClass = getMatchBadgeClass(matchScore)

  const handleSave = () => {
    if (saved) {
      unsaveJobId(job.id)
    } else {
      saveJobId(job.id)
    }
    onSavedChange?.()
  }

  const handleApply = () => {
    if (job.applyUrl) window.open(job.applyUrl, "_blank", "noopener,noreferrer")
  }

  const handleStatusChange = (newStatus) => {
    setStatus(job.id, newStatus)
    onStatusChange?.(newStatus)
  }

  return (
    <>
      <article className="job-card kn-card">
        <div className="job-card__top">
          <h3 className="job-card__title">{job.title}</h3>
          <div className="job-card__badges">
            {matchBadgeClass != null && (
              <span className={`match-badge ${matchBadgeClass}`}>
                Match {matchScore}
              </span>
            )}
            <span className={`status-badge status-badge--${status.replace(/\s+/g, "-").toLowerCase()}`}>
              {status}
            </span>
            <span className="job-card__source kn-badge">{job.source}</span>
          </div>
        </div>
        <p className="job-card__company">{job.company}</p>
        <p className="job-card__meta">
          {job.location} · {job.mode} · {job.experience}
        </p>
        <p className="job-card__salary">{job.salaryRange}</p>
        <p className="job-card__posted">{formatPosted(job.postedDaysAgo)}</p>
        <div className="job-card__status-group">
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`job-card__status-btn ${status === opt ? "job-card__status-btn--active" : ""}`}
              onClick={() => handleStatusChange(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
        <div className="job-card__actions">
          <button
            type="button"
            className="kn-btn kn-btn--secondary"
            onClick={() => setModalOpen(true)}
          >
            View
          </button>
          <button
            type="button"
            className={`kn-btn ${saved ? "kn-btn--primary" : "kn-btn--secondary"}`}
            onClick={handleSave}
          >
            {showUnsave && saved ? "Unsave" : saved ? "Saved" : "Save"}
          </button>
          <button
            type="button"
            className="kn-btn kn-btn--primary"
            onClick={handleApply}
          >
            Apply
          </button>
        </div>
      </article>
      {modalOpen && (
        <JobModal job={job} onClose={() => setModalOpen(false)} />
      )}
    </>
  )
}
