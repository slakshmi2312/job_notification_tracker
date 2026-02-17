/**
 * Artifact collection: Lovable, GitHub, Deployed URLs.
 * Stored in localStorage with validation.
 */

const STORAGE_KEY = "jobTrackerArtifacts"

const DEFAULT_ARTIFACTS = {
  lovableLink: "",
  githubLink: "",
  deployedLink: "",
}

function isValidUrl(str) {
  if (!str || typeof str !== "string") return false
  try {
    const url = new URL(str)
    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}

export function getArtifacts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_ARTIFACTS }
    const parsed = JSON.parse(raw)
    return {
      lovableLink: typeof parsed.lovableLink === "string" ? parsed.lovableLink : DEFAULT_ARTIFACTS.lovableLink,
      githubLink: typeof parsed.githubLink === "string" ? parsed.githubLink : DEFAULT_ARTIFACTS.githubLink,
      deployedLink: typeof parsed.deployedLink === "string" ? parsed.deployedLink : DEFAULT_ARTIFACTS.deployedLink,
    }
  } catch {
    return { ...DEFAULT_ARTIFACTS }
  }
}

export function setArtifact(field, value) {
  const artifacts = getArtifacts()
  artifacts[field] = value || ""
  localStorage.setItem(STORAGE_KEY, JSON.stringify(artifacts))
  return artifacts
}

export function validateArtifact(field, value) {
  if (!value || !value.trim()) return { valid: false, error: "URL is required" }
  if (!isValidUrl(value.trim())) return { valid: false, error: "Invalid URL format" }
  return { valid: true, error: null }
}

export function getAllArtifactsProvided() {
  const artifacts = getArtifacts()
  return (
    artifacts.lovableLink.trim() !== "" &&
    artifacts.githubLink.trim() !== "" &&
    artifacts.deployedLink.trim() !== "" &&
    isValidUrl(artifacts.lovableLink) &&
    isValidUrl(artifacts.githubLink) &&
    isValidUrl(artifacts.deployedLink)
  )
}
