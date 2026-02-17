const STORAGE_KEY = "jobTrackerPreferences"

const DEFAULTS = {
  roleKeywords: "",
  preferredLocations: [],
  preferredMode: [],
  experienceLevel: "",
  skills: "",
  minMatchScore: 40,
}

export function getPreferences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULTS }
    const parsed = JSON.parse(raw)
    return {
      roleKeywords: typeof parsed.roleKeywords === "string" ? parsed.roleKeywords : DEFAULTS.roleKeywords,
      preferredLocations: Array.isArray(parsed.preferredLocations) ? parsed.preferredLocations : DEFAULTS.preferredLocations,
      preferredMode: Array.isArray(parsed.preferredMode) ? parsed.preferredMode : DEFAULTS.preferredMode,
      experienceLevel: typeof parsed.experienceLevel === "string" ? parsed.experienceLevel : DEFAULTS.experienceLevel,
      skills: typeof parsed.skills === "string" ? parsed.skills : DEFAULTS.skills,
      minMatchScore: typeof parsed.minMatchScore === "number" && parsed.minMatchScore >= 0 && parsed.minMatchScore <= 100
        ? parsed.minMatchScore
        : DEFAULTS.minMatchScore,
    }
  } catch {
    return { ...DEFAULTS }
  }
}

export function savePreferences(prefs) {
  const payload = {
    roleKeywords: prefs.roleKeywords ?? DEFAULTS.roleKeywords,
    preferredLocations: prefs.preferredLocations ?? DEFAULTS.preferredLocations,
    preferredMode: prefs.preferredMode ?? DEFAULTS.preferredMode,
    experienceLevel: prefs.experienceLevel ?? DEFAULTS.experienceLevel,
    skills: prefs.skills ?? DEFAULTS.skills,
    minMatchScore: Math.min(100, Math.max(0, prefs.minMatchScore ?? DEFAULTS.minMatchScore)),
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  return payload
}

export function hasPreferencesSet() {
  const p = getPreferences()
  return (
    p.roleKeywords.trim() !== "" ||
    p.preferredLocations.length > 0 ||
    p.preferredMode.length > 0 ||
    p.experienceLevel !== "" ||
    p.skills.trim() !== ""
  )
}
