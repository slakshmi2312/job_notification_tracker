import { useCallback, useMemo, useState } from "react"
import { jobs } from "../data/jobs"
import { hasPreferencesSet } from "../utils/preferences"
import {
  getDigest,
  getOrCreateTodayDigest,
  getDigestJobs,
} from "../utils/digest"
import { getStatusHistory } from "../utils/jobStatus"

function todayStr() {
  const d = new Date()
  return d.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

function formatDigestPlainText(digestItems) {
  const lines = [
    "Top 10 Jobs For You — 9AM Digest",
    todayStr(),
    "",
  ]
  digestItems.forEach(({ job, matchScore }, i) => {
    lines.push(`${i + 1}. ${job.title} — ${job.company}`)
    lines.push(`   ${job.location} · ${job.experience} · Match: ${matchScore}`)
    lines.push(`   Apply: ${job.applyUrl || ""}`)
    lines.push("")
  })
  lines.push("This digest was generated based on your preferences.")
  return lines.join("\n")
}

export default function Digest() {
  const [digestVersion, setDigestVersion] = useState(0)

  const hasPrefs = useMemo(() => hasPreferencesSet(), [digestVersion])

  const digest = useMemo(() => getDigest(new Date()), [digestVersion])
  const digestItems = useMemo(
    () => (digest ? getDigestJobs(digest) : []),
    [digest]
  )
  const statusHistory = useMemo(() => getStatusHistory(10), [digestVersion])
  const jobMap = useMemo(() => new Map(jobs.map((j) => [j.id, j])), [])

  const handleGenerate = useCallback(() => {
    getOrCreateTodayDigest()
    setDigestVersion((v) => v + 1)
  }, [])

  const handleCopy = useCallback(() => {
    const text = formatDigestPlainText(digestItems)
    navigator.clipboard.writeText(text).catch(() => {})
  }, [digestItems])

  const handleEmailDraft = useCallback(() => {
    const text = formatDigestPlainText(digestItems)
    const subject = "My 9AM Job Digest"
    const body = encodeURIComponent(text)
    const subjectEnc = encodeURIComponent(subject)
    window.location.href = `mailto:?subject=${subjectEnc}&body=${body}`
  }, [digestItems])

  if (!hasPrefs) {
    return (
      <div className="page-with-empty digest-page">
        <h1>Digest</h1>
        <div className="digest-block digest-block--no-prefs">
          <p className="digest-block__title">Set preferences to generate a personalized digest.</p>
          <p className="digest-block__hint">Go to Settings to add role keywords, locations, and more.</p>
        </div>
      </div>
    )
  }

  const hasDigest = digest != null
  const hasNoMatches = hasDigest && digestItems.length === 0

  return (
    <div className="page-with-empty digest-page">
      <h1>Digest</h1>

      {!hasDigest && (
        <div className="digest-actions digest-actions--generate">
          <button
            type="button"
            className="kn-btn kn-btn--primary"
            onClick={handleGenerate}
          >
            Generate Today&apos;s 9AM Digest (Simulated)
          </button>
        </div>
      )}

      {hasDigest && hasNoMatches && (
        <div className="kn-empty">
          <p className="kn-empty__title">No matching roles today.</p>
          <p className="kn-empty__hint">Check again tomorrow.</p>
        </div>
      )}

      {hasDigest && digestItems.length > 0 && (
        <>
          <p className="digest-demo-note">Demo Mode: Daily 9AM trigger simulated manually.</p>
          <div className="digest-card">
            <header className="digest-card__header">
              <h2 className="digest-card__title">Top 10 Jobs For You — 9AM Digest</h2>
              <p className="digest-card__date">{todayStr()}</p>
            </header>
            <ul className="digest-card__list">
              {digestItems.map(({ job, matchScore }) => (
                <li key={job.id} className="digest-card__item">
                  <div className="digest-card__item-main">
                    <span className="digest-card__item-title">{job.title}</span>
                    <span className="digest-card__item-company">{job.company}</span>
                    <span className="digest-card__item-meta">
                      {job.location} · {job.experience} · Match: {matchScore}
                    </span>
                  </div>
                  <a
                    href={job.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kn-btn kn-btn--primary digest-card__apply"
                  >
                    Apply
                  </a>
                </li>
              ))}
            </ul>
            <footer className="digest-card__footer">
              This digest was generated based on your preferences.
            </footer>
          </div>
          <div className="digest-actions">
            <button
              type="button"
              className="kn-btn kn-btn--secondary"
              onClick={handleCopy}
            >
              Copy Digest to Clipboard
            </button>
            <button
              type="button"
              className="kn-btn kn-btn--secondary"
              onClick={handleEmailDraft}
            >
              Create Email Draft
            </button>
          </div>
        </>
      )}

      {statusHistory.length > 0 && (
        <section className="digest-status-section">
          <h2 className="digest-status-section__title">Recent Status Updates</h2>
          <ul className="digest-status-list">
            {statusHistory.map((entry, i) => {
              const job = jobMap.get(entry.jobId)
              const dateStr = entry.changedAt
                ? new Date(entry.changedAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : ""
              return (
                <li key={`${entry.jobId}-${entry.changedAt}-${i}`} className="digest-status-item">
                  <span className="digest-status-item__title">{job ? job.title : entry.jobId}</span>
                  <span className="digest-status-item__company">{job ? job.company : "—"}</span>
                  <span className={`digest-status-item__status digest-status-item__status--${entry.status.toLowerCase().replace(/\s+/g, "-")}`}>
                    {entry.status}
                  </span>
                  <span className="digest-status-item__date">{dateStr}</span>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}
