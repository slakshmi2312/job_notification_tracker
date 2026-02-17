import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { getAllTestsPassed } from "../utils/testChecklist"

export default function Ship() {
  const navigate = useNavigate()
  const allPassed = getAllTestsPassed()

  useEffect(() => {
    if (!allPassed) {
      navigate("/jt/07-test", { replace: true })
    }
  }, [allPassed, navigate])

  if (!allPassed) {
    return null
  }

  return (
    <div className="page-with-empty ship-page">
      <h1>Ship</h1>
      <div className="ship-content kn-card">
        <p className="ship-content__message">
          All tests passed. Ready to ship.
        </p>
        <p className="ship-content__hint">
          This page is only accessible when all 10 test checklist items are checked.
        </p>
      </div>
    </div>
  )
}
