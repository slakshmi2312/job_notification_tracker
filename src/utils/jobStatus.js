/**
 * Job status: Not Applied | Applied | Rejected | Selected
 * Stored in localStorage. History for digest "Recent Status Updates".
 */

const STATUS_KEY = "jobTrackerStatus"
const HISTORY_KEY = "jobTrackerStatusHistory"
const HISTORY_MAX = 50

const DEFAULT_STATUS = "Not Applied"

export function getStatus(jobId) {
  try {
    const raw = localStorage.getItem(STATUS_KEY)
    if (!raw) return DEFAULT_STATUS
    const obj = JSON.parse(raw)
    const s = obj[String(jobId)]
    return s === "Applied" || s === "Rejected" || s === "Selected" ? s : DEFAULT_STATUS
  } catch {
    return DEFAULT_STATUS
  }
}

export function getAllStatuses() {
  try {
    const raw = localStorage.getItem(STATUS_KEY)
    if (!raw) return {}
    const obj = JSON.parse(raw)
    return typeof obj === "object" && obj !== null ? obj : {}
  } catch {
    return {}
  }
}

export function setStatus(jobId, status) {
  const normalized =
    status === "Applied" || status === "Rejected" || status === "Selected"
      ? status
      : DEFAULT_STATUS
  const all = getAllStatuses()
  all[String(jobId)] = normalized
  localStorage.setItem(STATUS_KEY, JSON.stringify(all))

  if (normalized !== DEFAULT_STATUS) {
    const history = getStatusHistoryRaw()
    history.unshift({
      jobId: String(jobId),
      status: normalized,
      changedAt: new Date().toISOString(),
    })
    const capped = history.slice(0, HISTORY_MAX)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(capped))
  }
}

function getStatusHistoryRaw() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    if (!raw) return []
    const arr = JSON.parse(raw)
    return Array.isArray(arr) ? arr : []
  } catch {
    return []
  }
}

/** Last N entries, newest first. For digest "Recent Status Updates". */
export function getStatusHistory(limit = 10) {
  return getStatusHistoryRaw().slice(0, limit)
}
