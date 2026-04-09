import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const skills = ['useState', 'event handling', 'list rendering']

export default function MilestoneComplete() {
  const navigate = useNavigate()
  const [confidence, setConfidence] = useState(null)

  return (
    <div className="max-w-lg">
      <div className="bg-[#F9FAFB] border border-gray-200 rounded-lg px-6 py-8 mb-6">
        <div className="text-xs font-medium text-[#10B981] uppercase tracking-wide mb-3">Complete</div>
        <h1 className="text-2xl font-semibold text-[#1F2937] mb-2">Milestone 1 Complete!</h1>
        <p className="text-sm text-[#6B7280]">Core Functionality is done. Nice work.</p>
      </div>

      <div className="bg-[#F9FAFB] border border-gray-200 rounded-lg px-5 py-4 mb-6">
        <div className="text-xs font-medium text-[#6B7280] uppercase tracking-wide mb-3">Skills you practiced</div>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="text-xs bg-white border border-gray-200 text-[#1F2937] px-2.5 py-1 rounded"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-[#F9FAFB] border border-gray-200 rounded-lg px-5 py-4 mb-8">
        <div className="text-sm font-medium text-[#1F2937] mb-3">How confident do you feel?</div>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setConfidence(n)}
              className={`w-10 h-10 rounded-lg text-sm font-medium border transition-colors ${
                confidence === n
                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                  : 'bg-white text-[#1F2937] border-gray-200 hover:border-[#2563EB]'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
        <div className="flex justify-between text-xs text-[#6B7280] mt-1.5 px-0.5">
          <span>Not at all</span>
          <span>Very confident</span>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => navigate('/breakdown')}
          className="bg-[#2563EB] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Next Milestone
        </button>
        <Link
          to="/"
          className="border border-gray-200 text-[#1F2937] text-sm font-medium px-5 py-2.5 rounded-lg hover:border-gray-300 transition-colors"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}
