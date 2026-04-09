import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import ProjectSetup from './pages/ProjectSetup'
import ProjectBreakdown from './pages/ProjectBreakdown'
import ActiveStep from './pages/ActiveStep'
import StuckFlow from './pages/StuckFlow'
import MilestoneComplete from './pages/MilestoneComplete'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/setup" element={<ProjectSetup />} />
          <Route path="/breakdown" element={<ProjectBreakdown />} />
          <Route path="/step" element={<ActiveStep />} />
          <Route path="/stuck" element={<StuckFlow />} />
          <Route path="/complete" element={<MilestoneComplete />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
