import { Routes, Route } from 'react-router-dom'
import TopNav from './components/TopNav'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Saved from './pages/Saved'
import Digest from './pages/Digest'
import Settings from './pages/Settings'
import Proof from './pages/Proof'
import ProofFinal from './pages/ProofFinal'
import Test from './pages/Test'
import Ship from './pages/Ship'

export default function App() {
  return (
    <div className="app-shell">
      <TopNav />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/digest" element={<Digest />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/proof" element={<Proof />} />
          <Route path="/jt/proof" element={<ProofFinal />} />
          <Route path="/jt/07-test" element={<Test />} />
          <Route path="/jt/08-ship" element={<Ship />} />
        </Routes>
      </main>
    </div>
  )
}
