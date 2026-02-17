import { useEffect } from "react"

export default function JobModal({ job, onClose }) {
  if (!job) return null

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handleEscape)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = ""
    }
  }, [onClose])

  return (
    <div
      className="job-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="job-modal-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="job-modal">
        <div className="job-modal__header">
          <h2 id="job-modal-title" className="job-modal__title">
            {job.title}
          </h2>
          <p className="job-modal__company">{job.company}</p>
          <button
            type="button"
            className="job-modal__close"
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <div className="job-modal__body">
          <p className="job-modal__description">{job.description}</p>
          <div className="job-modal__skills">
            <span className="job-modal__skills-label">Skills:</span>
            <span className="job-modal__skills-list">
              {job.skills.join(", ")}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
