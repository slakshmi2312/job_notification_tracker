import { useEffect, useState } from "react"
import { jobs } from "../data/jobs"
import { getPreferences, savePreferences } from "../utils/preferences"

const MODES = ["Remote", "Hybrid", "Onsite"]
const EXPERIENCE_OPTIONS = [
  { value: "", label: "Select" },
  { value: "Fresher", label: "Fresher" },
  { value: "0-1", label: "0-1" },
  { value: "1-3", label: "1-3" },
  { value: "3-5", label: "3-5" },
]

function getUniqueLocations() {
  return [...new Set(jobs.map((j) => j.location))].sort()
}

export default function Settings() {
  const [roleKeywords, setRoleKeywords] = useState("")
  const [preferredLocations, setPreferredLocations] = useState([])
  const [preferredMode, setPreferredMode] = useState([])
  const [experienceLevel, setExperienceLevel] = useState("")
  const [skills, setSkills] = useState("")
  const [minMatchScore, setMinMatchScore] = useState(40)
  const [saved, setSaved] = useState(false)

  const locations = getUniqueLocations()

  useEffect(() => {
    const p = getPreferences()
    setRoleKeywords(p.roleKeywords)
    setPreferredLocations(p.preferredLocations)
    setPreferredMode(p.preferredMode)
    setExperienceLevel(p.experienceLevel)
    setSkills(p.skills)
    setMinMatchScore(p.minMatchScore)
  }, [])

  const handleLocationChange = (e) => {
    const selected = Array.from(e.target.selectedOptions, (o) => o.value)
    setPreferredLocations(selected)
  }

  const handleModeToggle = (mode) => {
    setPreferredMode((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    savePreferences({
      roleKeywords,
      preferredLocations,
      preferredMode,
      experienceLevel,
      skills,
      minMatchScore,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="settings-page">
      <header className="page-header">
        <h1>Settings</h1>
        <p className="page-header__subtext">
          Configure your job preferences. Saved to this device.
        </p>
      </header>
      <form className="settings-form kn-card" onSubmit={handleSubmit}>
        <div className="settings-field">
          <label className="settings-field__label" htmlFor="role-keywords">
            Role keywords
          </label>
          <input
            id="role-keywords"
            type="text"
            className="kn-input"
            placeholder="e.g. Frontend, React, Product Manager"
            value={roleKeywords}
            onChange={(e) => setRoleKeywords(e.target.value)}
          />
        </div>
        <div className="settings-field">
          <label className="settings-field__label" htmlFor="locations">
            Preferred locations
          </label>
          <select
            id="locations"
            className="kn-input kn-select kn-select--multi"
            multiple
            value={preferredLocations}
            onChange={handleLocationChange}
            aria-label="Preferred locations (hold Ctrl to select multiple)"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          <span className="settings-field__hint">Hold Ctrl (Windows) or Cmd (Mac) to select multiple.</span>
        </div>
        <div className="settings-field">
          <span className="settings-field__label">Preferred mode</span>
          <div className="settings-checkboxes">
            {MODES.map((m) => (
              <label key={m} className="settings-checkbox">
                <input
                  type="checkbox"
                  checked={preferredMode.includes(m)}
                  onChange={() => handleModeToggle(m)}
                />
                <span>{m}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="settings-field">
          <label className="settings-field__label" htmlFor="experience">
            Experience level
          </label>
          <select
            id="experience"
            className="kn-input kn-select"
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
          >
            {EXPERIENCE_OPTIONS.map((opt) => (
              <option key={opt.value || "empty"} value={opt.value} disabled={!opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="settings-field">
          <label className="settings-field__label" htmlFor="skills">
            Skills
          </label>
          <input
            id="skills"
            type="text"
            className="kn-input"
            placeholder="e.g. React, Java, Python"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />
        </div>
        <div className="settings-field">
          <label className="settings-field__label" htmlFor="min-score">
            Minimum match score: {minMatchScore}
          </label>
          <input
            id="min-score"
            type="range"
            min={0}
            max={100}
            value={minMatchScore}
            onChange={(e) => setMinMatchScore(Number(e.target.value))}
            className="settings-slider"
          />
        </div>
        <div className="settings-form__actions">
          <button type="submit" className="kn-btn kn-btn--primary">
            Save preferences
          </button>
          {saved && <span className="settings-form__saved">Saved.</span>}
        </div>
      </form>
    </div>
  )
}
