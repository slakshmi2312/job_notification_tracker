/**
 * Test checklist: 10 items stored in localStorage.
 * Used to lock /jt/08-ship until all tests pass.
 */

const STORAGE_KEY = "jobTrackerTestChecklist"

const TEST_ITEMS = [
  { id: "prefs-persist", label: "Preferences persist after refresh" },
  { id: "match-score", label: "Match score calculates correctly" },
  { id: "toggle-matches", label: '"Show only matches" toggle works' },
  { id: "save-persist", label: "Save job persists after refresh" },
  { id: "apply-new-tab", label: "Apply opens in new tab" },
  { id: "status-persist", label: "Status update persists after refresh" },
  { id: "status-filter", label: "Status filter works correctly" },
  { id: "digest-generate", label: "Digest generates top 10 by score" },
  { id: "digest-persist", label: "Digest persists for the day" },
  { id: "no-console-errors", label: "No console errors on main pages" },
]

export function getTestChecklist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const obj = JSON.parse(raw)
    return typeof obj === "object" && obj !== null ? obj : {}
  } catch {
    return {}
  }
}

export function setTestChecked(testId, checked) {
  const checklist = getTestChecklist()
  checklist[testId] = checked === true
  localStorage.setItem(STORAGE_KEY, JSON.stringify(checklist))
}

export function resetTestChecklist() {
  localStorage.removeItem(STORAGE_KEY)
}

export function getAllTestsPassed() {
  const checklist = getTestChecklist()
  return TEST_ITEMS.every((item) => checklist[item.id] === true)
}

export function getTestsPassedCount() {
  const checklist = getTestChecklist()
  return TEST_ITEMS.filter((item) => checklist[item.id] === true).length
}

export function getTestItems() {
  return TEST_ITEMS.map((item) => ({
    ...item,
    checked: getTestChecklist()[item.id] === true,
  }))
}
