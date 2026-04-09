import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const steps = [
  { id: 1, title: 'Set up the component structure', description: 'Create the main App component and render it to the DOM.', time: '20 min' },
  { id: 2, title: 'Add state for the task list', description: 'Use useState to store an array of tasks.', time: '15 min' },
  { id: 3, title: 'Render tasks from state', description: 'Map over the tasks array and display each one.', time: '20 min' },
  { id: 4, title: 'Handle adding new tasks', description: 'Wire up an input and button to push new tasks into state.', time: '25 min' },
]

const milestones = [
  { id: 1, title: 'Core Functionality', steps },
  { id: 2, title: 'Styling & UI' },
  { id: 3, title: 'Data Persistence' },
  { id: 4, title: 'Polish & Deploy' },
]

export default function ProjectBreakdown() {
  const navigate = useNavigate()
  const [checked, setChecked] = useState({})
  const [expanded, setExpanded] = useState({ 1: true })

  function toggleStep(stepId) {
    setChecked((prev) => ({ ...prev, [stepId]: !prev[stepId] }))
  }

  function toggleMilestone(id) {
    if (id === 1) return
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold text-[#1F2937] mb-1">Project Breakdown</h1>
      <p className="text-sm text-[#6B7280] mb-8">Your project is broken into 4 milestones.</p>

      <div className="space-y-3">
        {milestones.map((milestone, idx) => {
          const isFirst = milestone.id === 1
          const isExpanded = expanded[milestone.id]

          return (
            <div key={milestone.id} className="relative flex gap-4">
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-semibold flex-shrink-0 ${isFirst ? 'border-[#2563EB] text-[#2563EB]' : 'border-gray-300 text-[#6B7280]'}`}>
                  {milestone.id}
                </div>
                {idx < milestones.length - 1 && (
                  <div className="w-px bg-gray-200 flex-1 mt-1 min-h-4" />
                )}
              </div>

              {/* Card */}
              <div className="flex-1 mb-3">
                <button
                  onClick={() => toggleMilestone(milestone.id)}
                  className={`w-full text-left bg-[#F9FAFB] border border-gray-200 rounded-lg px-4 py-3 ${!isFirst ? 'hover:border-gray-300 cursor-pointer' : 'cursor-default'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-medium text-sm ${isFirst ? 'text-[#1F2937]' : 'text-[#6B7280]'}`}>
                      {milestone.title}
                    </span>
                    {!isFirst && (
                      <span className="text-xs text-[#6B7280]">{isExpanded ? '−' : '+'}</span>
                    )}
                  </div>
                </button>

                {isExpanded && milestone.steps && (
                  <div className="mt-2 space-y-2">
                    {milestone.steps.map((step) => (
                      <div key={step.id} className="bg-white border border-gray-200 rounded-lg px-4 py-3">
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={!!checked[step.id]}
                            onChange={() => toggleStep(step.id)}
                            className="mt-0.5 accent-[#2563EB] flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-[#1F2937]">{step.title}</div>
                            <div className="text-xs text-[#6B7280] mt-0.5">{step.description}</div>
                            <div className="text-xs text-[#F59E0B] mt-1">{step.time}</div>
                          </div>
                        </div>
                      </div>
                    ))}

                    <button
                      onClick={() => navigate('/step')}
                      className="mt-2 bg-[#2563EB] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Start Step 1
                    </button>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
