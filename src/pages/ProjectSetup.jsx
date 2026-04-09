import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProjectSetup() {
  const navigate = useNavigate()
  const [idea, setIdea] = useState('')
  const [stack, setStack] = useState('React')
  const [difficulty, setDifficulty] = useState(0)
  const [error, setError] = useState(false)

  const difficultyLabels = ['Beginner', 'Intermediate', 'Advanced']

  function handleGenerate() {
    if (idea.trim().length < 20) {
      setError(true)
      return
    }
    navigate('/breakdown')
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-semibold text-[#1F2937] mb-1">New Project</h1>
      <p className="text-sm text-[#6B7280] mb-8">Tell us what you want to build.</p>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
            Project idea
          </label>
          <textarea
            value={idea}
            onChange={(e) => {
              setIdea(e.target.value)
              if (error && e.target.value.trim().length >= 20) setError(false)
            }}
            placeholder="e.g., A to-do app where I can add, delete, and mark tasks complete using React"
            rows={4}
            className={`w-full border rounded px-3 py-2 text-sm text-[#1F2937] placeholder-[#6B7280] focus:outline-none resize-none transition-colors ${
              error ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-[#2563EB]'
            }`}
          />
          <div className="flex items-start justify-between mt-1">
            <div className="flex-1">
              {error && (
                <p className="text-xs text-red-500">
                  Try being more specific — what features do you want to build?
                </p>
              )}
            </div>
            <span className={`text-xs ml-3 flex-shrink-0 ${idea.length < 20 ? 'text-[#6B7280]' : 'text-[#10B981]'}`}>
              {idea.length} characters
            </span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
            Tech stack
          </label>
          <select
            value={stack}
            onChange={(e) => setStack(e.target.value)}
            className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-[#1F2937] focus:outline-none focus:border-[#2563EB] bg-white"
          >
            <option>React</option>
            <option>Python</option>
            <option>Node.js</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#1F2937] mb-3">
            Difficulty
            <span className="ml-2 font-normal text-[#6B7280]">{difficultyLabels[difficulty]}</span>
          </label>
          <input
            type="range"
            min={0}
            max={2}
            step={1}
            value={difficulty}
            onChange={(e) => setDifficulty(Number(e.target.value))}
            className="w-full accent-[#2563EB]"
          />
          <div className="flex justify-between text-xs text-[#6B7280] mt-1">
            <span>Beginner</span>
            <span>Intermediate</span>
            <span>Advanced</span>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          className="bg-[#2563EB] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Generate Plan
        </button>
      </div>
    </div>
  )
}
