import { useMemo, useState } from "react"
import {
  getTestItems,
  setTestChecked,
  resetTestChecklist,
  getTestsPassedCount,
  getAllTestsPassed,
} from "../utils/testChecklist"

const TEST_TOOLTIPS = {
  "prefs-persist": "Go to Settings, set preferences, refresh page. Preferences should still be there.",
  "match-score": "Set preferences, check Dashboard. Jobs should show match scores. Verify scores make sense.",
  "toggle-matches": "Set preferences, toggle 'Show only jobs above my threshold' on Dashboard. Only matching jobs should show.",
  "save-persist": "Save a job on Dashboard, refresh page. Job should still be saved in Saved page.",
  "apply-new-tab": "Click Apply on any job card. Should open job URL in a new tab.",
  "status-persist": "Change job status on Dashboard, refresh page. Status should remain changed.",
  "status-filter": "Change a job status, use status filter dropdown on Dashboard. Only jobs with that status should show.",
  "digest-generate": "Set preferences, go to Digest, click Generate. Should show top 10 jobs sorted by match score.",
  "digest-persist": "Generate digest, refresh page. Same digest should appear (not regenerate).",
  "no-console-errors": "Navigate through Dashboard, Saved, Digest, Settings. Check browser console for errors.",
}

export default function Test() {
  const [version, setVersion] = useState(0)
  const testItems = useMemo(() => getTestItems(), [version])
  const passedCount = useMemo(() => getTestsPassedCount(), [version])
  const allPassed = useMemo(() => getAllTestsPassed(), [version])

  const handleToggle = (testId, checked) => {
    setTestChecked(testId, checked)
    setVersion((v) => v + 1)
  }

  const handleReset = () => {
    if (confirm("Reset all test checkboxes?")) {
      resetTestChecklist()
      setVersion((v) => v + 1)
    }
  }

  return (
    <div className="page-with-empty test-page">
      <h1>Test Checklist</h1>
      <div className="test-summary">
        <p className="test-summary__count">
          Tests Passed: <strong>{passedCount} / 10</strong>
        </p>
        {!allPassed && (
          <p className="test-summary__warning">
            Resolve all issues before shipping.
          </p>
        )}
        {allPassed && (
          <p className="test-summary__success">
            All tests passed. Ready to ship.
          </p>
        )}
      </div>
      <div className="test-checklist kn-card">
        <ul className="test-checklist__list">
          {testItems.map((item) => (
            <li key={item.id} className="test-checklist__item">
              <label className="test-checklist__label">
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => handleToggle(item.id, e.target.checked)}
                  className="test-checklist__checkbox"
                />
                <span className="test-checklist__text">{item.label}</span>
              </label>
              {TEST_TOOLTIPS[item.id] && (
                <span className="test-checklist__tooltip" title={TEST_TOOLTIPS[item.id]}>
                  ℹ️
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="test-actions">
        <button
          type="button"
          className="kn-btn kn-btn--secondary"
          onClick={handleReset}
        >
          Reset Test Status
        </button>
      </div>
    </div>
  )
}
