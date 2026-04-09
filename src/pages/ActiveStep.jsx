import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'

export default function ActiveStep() {
  const navigate = useNavigate()
  const [hintOpen, setHintOpen] = useState(false)
  const [done, setDone] = useState(false)

  return (
    <>
      {/* FIX 3: Progress bar pinned below nav */}
      <div className="-mx-6 -mt-10 px-6 pt-4 pb-5 mb-8 border-b border-gray-100">
        <div className="max-w-lg">
          <div className="text-xs text-[#6B7280] mb-2">
            Step 2 of 4 — Milestone 1: Core Functionality
          </div>
          <ProgressBar value={50} />
        </div>
      </div>

      {/* Main content — extra bottom padding to clear fixed button */}
      <div className="max-w-lg pb-24">
        <div className="text-xs text-[#6B7280] mb-4 uppercase tracking-wide">Milestone 1 · Step 2</div>
        <h1 className="text-xl font-semibold text-[#1F2937] mb-2">Add state for the task list</h1>

        <p className="text-sm text-[#6B7280] mb-6">
          Use useState to store an array of tasks in your component. This will let React re-render the list whenever a task is added or removed.
        </p>

        <div className="bg-[#F9FAFB] border border-gray-200 rounded-lg px-4 py-3 mb-6">
          <div className="text-xs font-medium text-[#6B7280] uppercase tracking-wide mb-1">Tutorial concept</div>
          <div className="text-sm text-[#1F2937]">useState for managing your task list</div>
        </div>

        <div className="mb-6">
          <button
            onClick={() => setHintOpen((v) => !v)}
            className="flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#1F2937] transition-colors"
          >
            <span className="text-xs">{hintOpen ? '▼' : '▶'}</span>
            Hint
          </button>
          {hintOpen && (
            <div className="mt-2 bg-[#F9FAFB] border border-gray-200 rounded-lg px-4 py-3 text-sm text-[#6B7280]">
              Try declaring your state at the top of the component, before the return statement. Think about what initial value makes sense for an empty list.
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 mb-6">
          <input
            type="checkbox"
            id="done"
            checked={done}
            onChange={(e) => setDone(e.target.checked)}
            className="accent-[#2563EB]"
          />
          <label htmlFor="done" className="text-sm text-[#1F2937]">Mark this step as complete</label>
        </div>

        {done && (
          <button
            onClick={() => navigate('/complete')}
            className="bg-[#10B981] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-emerald-600 transition-colors"
          >
            Continue to next step
          </button>
        )}
      </div>

      {/* FIX 1: Fixed "I'm Stuck" button */}
      <div className="fixed bottom-0 left-0 right-0 flex justify-center pointer-events-none">
        <div className="w-full max-w-4xl px-6 pb-6 pointer-events-auto">
          <button
            onClick={() => navigate('/stuck')}
            className="w-full bg-[#F59E0B] text-white text-sm font-medium py-3 rounded-lg hover:bg-amber-500 transition-colors shadow-sm"
          >
            I'm Stuck
          </button>
        </div>
      </div>
    </>
  )
}
