import { Link } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'

const projects = [
  { name: 'To-Do App', stack: 'React', progress: 40, milestone: 'Milestone 1 of 4' },
  { name: 'Weather App', stack: 'React', progress: 10, milestone: 'Milestone 1 of 4' },
]

export default function Dashboard() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-[#1F2937]">Your Projects</h1>
          <p className="text-sm text-[#6B7280] mt-1">Pick up where you left off.</p>
        </div>
        <div className="text-sm font-medium text-[#F59E0B]">3 day streak</div>
      </div>

      <div className="grid gap-4 mb-8">
        {projects.map((project) => (
          <Link
            key={project.name}
            to="/breakdown"
            className="block bg-[#F9FAFB] border border-gray-200 rounded-lg p-5 hover:border-[#2563EB] transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-medium text-[#1F2937]">{project.name}</div>
                <div className="text-xs text-[#6B7280] mt-0.5">{project.stack} · {project.milestone}</div>
              </div>
              <span className="text-sm font-medium text-[#10B981]">{project.progress}%</span>
            </div>
            <ProgressBar value={project.progress} />
          </Link>
        ))}
      </div>

      <Link
        to="/setup"
        className="inline-block bg-[#2563EB] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Start New Project
      </Link>
    </div>
  )
}
