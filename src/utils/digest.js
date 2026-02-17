/**
 * Daily digest: top 10 jobs by matchScore desc, then postedDaysAgo asc.
 * Stored per day as jobTrackerDigest_{YYYY-MM-DD}.
 */

import { jobs } from "../data/jobs"
import { getPreferences } from "./preferences"
import { computeMatchScore } from "./matchScore"

export function getDigestKey(date) {
  const d = typeof date === "string" ? new Date(date) : date
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `jobTrackerDigest_${y}-${m}-${day}`
}

export function getDigest(date = new Date()) {
  const key = getDigestKey(date)
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || !Array.isArray(parsed.items)) return null
    return parsed
  } catch {
    return null
  }
}

export function saveDigest(date, digest) {
  const key = getDigestKey(date)
  localStorage.setItem(key, JSON.stringify(digest))
}

/**
 * Generate top 10: sort by matchScore desc, then postedDaysAgo asc.
 * Returns { date, generatedAt, items: [ { job, matchScore } ] }.
 */
export function generateDigest(date = new Date()) {
  const preferences = getPreferences()
  const dateStr = typeof date === "string" ? date : date.toISOString().slice(0, 10)
  const withScores = jobs.map((job) => ({
    job,
    matchScore: computeMatchScore(job, preferences),
  }))
  const sorted = [...withScores].sort((a, b) => {
    if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore
    return a.job.postedDaysAgo - b.job.postedDaysAgo
  })
  const top10 = sorted.slice(0, 10)
  const digest = {
    date: dateStr,
    generatedAt: new Date().toISOString(),
    items: top10.map(({ job, matchScore }) => ({ jobId: job.id, matchScore })),
  }
  return digest
}

/**
 * Resolve digest items to full job objects (for display).
 * Digest stores only jobId + matchScore; we need to look up job from data.
 */
export function getDigestJobs(digest) {
  if (!digest || !digest.items || !digest.items.length) return []
  const jobMap = new Map(jobs.map((j) => [j.id, j]))
  return digest.items
    .map((item) => {
      const job = jobMap.get(item.jobId)
      if (!job) return null
      return { job, matchScore: item.matchScore }
    })
    .filter(Boolean)
}

export function getOrCreateTodayDigest() {
  const today = new Date()
  const existing = getDigest(today)
  if (existing) return existing
  const digest = generateDigest(today)
  saveDigest(today, digest)
  return digest
}
