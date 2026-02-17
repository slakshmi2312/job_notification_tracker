import { useCallback, useMemo, useState } from "react"
import { getAllTestsPassed } from "../utils/testChecklist"
import {
  getArtifacts,
  setArtifact,
  validateArtifact,
} from "../utils/artifacts"
import { getProjectStatus } from "../utils/projectStatus"

const STEPS = [
  { id: "step1", label: "Design system created" },
  { id: "step2", label: "Route skeleton implemented" },
  { id: "step3", label: "Job data and rendering added" },
  { id: "step4", label: "Preference logic and match scoring" },
  { id: "step5", label: "Daily digest engine" },
  { id: "step6", label: "Status tracking system" },
  { id: "step7", label: "Test checklist system" },
  { id: "step8", label: "Proof and submission finalized" },
]

function formatFinalSubmission(artifacts) {
  return `Job Notification Tracker — Final Submission

Lovable Project:
${artifacts.lovableLink || "(not provided)"}

GitHub Repository:
${artifacts.githubLink || "(not provided)"}

Live Deployment:
${artifacts.deployedLink || "(not provided)"}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced`
}

export default function ProofFinal() {
  const [version, setVersion] = useState(0)
  const artifacts = useMemo(() => getArtifacts(), [version])
  const projectStatus = useMemo(() => getProjectStatus(), [version])
  const allTestsPassed = useMemo(() => getAllTestsPassed(), [version])

  const [errors, setErrors] = useState({
    lovableLink: null,
    githubLink: null,
    deployedLink: null,
  })

  const handleArtifactChange = (field, value) => {
    const validation = validateArtifact(field, value)
    setErrors((prev) => ({ ...prev, [field]: validation.error }))
    if (validation.valid || !value.trim()) {
      setArtifact(field, value)
      setVersion((v) => v + 1)
    }
  }

  const handleCopySubmission = useCallback(() => {
    const text = formatFinalSubmission(artifacts)
    navigator.clipboard.writeText(text).catch(() => {})
  }, [artifacts])

  const stepsCompleted = useMemo(() => {
    const artifactsProvided = artifacts.lovableLink && artifacts.githubLink && artifacts.deployedLink
    return allTestsPassed && artifactsProvided ? 8 : 7
  }, [allTestsPassed, artifacts])

  return (
    <div className="page-with-empty proof-final-page">
      <div className="proof-final-header">
        <h1>Project 1 — Job Notification Tracker</h1>
        <span className={`project-status-badge project-status-badge--${projectStatus.toLowerCase().replace(/\s+/g, "-")}`}>
          {projectStatus}
        </span>
      </div>

      {projectStatus === "Shipped" && (
        <div className="proof-final-shipped">
          <p className="proof-final-shipped__message">Project 1 Shipped Successfully.</p>
        </div>
      )}

      <section className="proof-final-section">
        <h2 className="proof-final-section__title">A) Step Completion Summary</h2>
        <div className="proof-final-steps kn-card">
          {STEPS.map((step, index) => {
            const completed = index < stepsCompleted
            return (
              <div key={step.id} className="proof-final-step">
                <span className={`proof-final-step__status ${completed ? "proof-final-step__status--completed" : "proof-final-step__status--pending"}`}>
                  {completed ? "✓" : "○"}
                </span>
                <span className="proof-final-step__label">{step.label}</span>
                <span className="proof-final-step__badge">
                  {completed ? "Completed" : "Pending"}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      <section className="proof-final-section">
        <h2 className="proof-final-section__title">B) Artifact Collection Inputs</h2>
        <div className="proof-final-artifacts kn-card">
          <div className="proof-final-artifact">
            <label className="proof-final-artifact__label" htmlFor="lovable-link">
              Lovable Project Link <span className="proof-final-artifact__required">*</span>
            </label>
            <input
              id="lovable-link"
              type="url"
              className={`kn-input ${errors.lovableLink ? "kn-input--error" : ""}`}
              placeholder="https://lovable.dev/project/..."
              value={artifacts.lovableLink}
              onChange={(e) => handleArtifactChange("lovableLink", e.target.value)}
              onBlur={(e) => {
                if (e.target.value.trim()) {
                  const validation = validateArtifact("lovableLink", e.target.value)
                  setErrors((prev) => ({ ...prev, lovableLink: validation.error }))
                }
              }}
            />
            {errors.lovableLink && (
              <span className="proof-final-artifact__error">{errors.lovableLink}</span>
            )}
          </div>

          <div className="proof-final-artifact">
            <label className="proof-final-artifact__label" htmlFor="github-link">
              GitHub Repository Link <span className="proof-final-artifact__required">*</span>
            </label>
            <input
              id="github-link"
              type="url"
              className={`kn-input ${errors.githubLink ? "kn-input--error" : ""}`}
              placeholder="https://github.com/username/repo"
              value={artifacts.githubLink}
              onChange={(e) => handleArtifactChange("githubLink", e.target.value)}
              onBlur={(e) => {
                if (e.target.value.trim()) {
                  const validation = validateArtifact("githubLink", e.target.value)
                  setErrors((prev) => ({ ...prev, githubLink: validation.error }))
                }
              }}
            />
            {errors.githubLink && (
              <span className="proof-final-artifact__error">{errors.githubLink}</span>
            )}
          </div>

          <div className="proof-final-artifact">
            <label className="proof-final-artifact__label" htmlFor="deployed-link">
              Deployed URL (Vercel or equivalent) <span className="proof-final-artifact__required">*</span>
            </label>
            <input
              id="deployed-link"
              type="url"
              className={`kn-input ${errors.deployedLink ? "kn-input--error" : ""}`}
              placeholder="https://your-app.vercel.app"
              value={artifacts.deployedLink}
              onChange={(e) => handleArtifactChange("deployedLink", e.target.value)}
              onBlur={(e) => {
                if (e.target.value.trim()) {
                  const validation = validateArtifact("deployedLink", e.target.value)
                  setErrors((prev) => ({ ...prev, deployedLink: validation.error }))
                }
              }}
            />
            {errors.deployedLink && (
              <span className="proof-final-artifact__error">{errors.deployedLink}</span>
            )}
          </div>
        </div>
      </section>

      <div className="proof-final-actions">
        <button
          type="button"
          className="kn-btn kn-btn--primary"
          onClick={handleCopySubmission}
        >
          Copy Final Submission
        </button>
      </div>
    </div>
  )
}
