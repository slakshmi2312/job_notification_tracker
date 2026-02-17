/**
 * Project status: Not Started | In Progress | Shipped
 * Shipped only when: all artifacts provided + all tests passed
 */

import { getAllTestsPassed } from "./testChecklist"
import { getAllArtifactsProvided } from "./artifacts"

export function getProjectStatus() {
  const testsPassed = getAllTestsPassed()
  const artifactsProvided = getAllArtifactsProvided()

  if (testsPassed && artifactsProvided) {
    return "Shipped"
  }
  if (artifactsProvided || testsPassed) {
    return "In Progress"
  }
  return "Not Started"
}
