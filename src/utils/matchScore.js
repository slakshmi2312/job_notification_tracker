/**
 * Deterministic match score for a job given user preferences.
 * Cap at 100. Rules:
 * +25 any roleKeyword in job.title (case-insensitive)
 * +15 any roleKeyword in job.description
 * +15 job.location in preferredLocations
 * +10 job.mode in preferredMode
 * +10 job.experience === experienceLevel
 * +15 any overlap job.skills ∩ user skills
 * +5 postedDaysAgo <= 2
 * +5 source === LinkedIn
 */

function normalizeKeywords(str) {
  return str
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
}

function normalizeSkills(str) {
  return str
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
}

export function computeMatchScore(job, preferences) {
  if (!job || !preferences) return 0
  let score = 0

  const roleKeywords = normalizeKeywords(preferences.roleKeywords || "")
  const userSkills = normalizeSkills(preferences.skills || "")
  const titleLower = (job.title || "").toLowerCase()
  const descLower = (job.description || "").toLowerCase()
  const preferredLocations = (preferences.preferredLocations || []).map((l) => (l || "").trim()).filter(Boolean)
  const preferredMode = (preferences.preferredMode || []).map((m) => (m || "").trim()).filter(Boolean)

  if (roleKeywords.length > 0) {
    const inTitle = roleKeywords.some((kw) => titleLower.includes(kw))
    if (inTitle) score += 25
    const inDesc = roleKeywords.some((kw) => descLower.includes(kw))
    if (inDesc) score += 15
  }

  if (preferredLocations.length > 0 && job.location) {
    const locMatch = preferredLocations.some((loc) => job.location.trim() === loc.trim())
    if (locMatch) score += 15
  }

  if (preferredMode.length > 0 && job.mode) {
    const modeMatch = preferredMode.some((m) => job.mode.trim() === m.trim())
    if (modeMatch) score += 10
  }

  if (preferences.experienceLevel && job.experience) {
    if (String(preferences.experienceLevel).trim() === String(job.experience).trim()) score += 10
  }

  if (userSkills.length > 0 && Array.isArray(job.skills) && job.skills.length > 0) {
    const jobSkillsLower = job.skills.map((s) => String(s).toLowerCase().trim())
    const overlap = userSkills.some((us) => jobSkillsLower.some((js) => js === us || js.includes(us) || us.includes(js)))
    if (overlap) score += 15
  }

  if (typeof job.postedDaysAgo === "number" && job.postedDaysAgo <= 2) score += 5
  if (job.source === "LinkedIn") score += 5

  return Math.min(100, score)
}

/** Extract first number from salaryRange for sorting (e.g. "3–5 LPA" -> 3, "₹40k" -> 40). */
export function salarySortValue(salaryRange) {
  if (!salaryRange || typeof salaryRange !== "string") return 0
  const match = salaryRange.match(/(\d+)/)
  return match ? parseInt(match[1], 10) : 0
}
