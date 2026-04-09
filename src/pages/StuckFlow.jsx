import { useState } from 'react'
import { Link } from 'react-router-dom'

const hint = "Which React hook would you use to store a list of items? Think about how useState works with arrays — you'll need to initialize it as an empty array and use the setter function to add new items."

export default function StuckFlow() {
  const [trying, setTrying] = useState('')
  const [tried, setTried] = useState('')
  const [error, setError] = useState('')

  const showStep2 = trying.trim().length > 0
  const showStep3 = showStep2 && tried.trim().length > 0
  const showHint = showStep3 && error.trim().length > 0

  return (
    <div className="max-w-lg">
      <h1 className="text-xl font-semibold text-[#1F2937] mb-1">I'm Stuck</h1>
      <p className="text-sm text-[#6B7280] mb-8">Let's work through it together.</p>

      <div className="space-y-6">
        {/* Step 1 */}
        <div>
          <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
            What are you trying to do?
          </label>
          <textarea
            value={trying}
            onChange={(e) => setTrying(e.target.value)}
            rows={3}
            placeholder="Describe what you're trying to accomplish..."
            className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-[#1F2937] placeholder-[#6B7280] focus:outline-none focus:border-[#2563EB] resize-none"
          />
        </div>

        {/* Step 2 */}
        {showStep2 && (
          <div>
            <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
              What have you tried so far?
            </label>
            <textarea
              value={tried}
              onChange={(e) => setTried(e.target.value)}
              rows={3}
              placeholder="Describe what you've already attempted..."
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-[#1F2937] placeholder-[#6B7280] focus:outline-none focus:border-[#2563EB] resize-none"
            />
          </div>
        )}

        {/* Step 3 */}
        {showStep3 && (
          <div>
            <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
              What error or issue are you seeing?
            </label>
            <textarea
              value={error}
              onChange={(e) => setError(e.target.value)}
              rows={3}
              placeholder="Paste the error message or describe the issue..."
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-[#1F2937] placeholder-[#6B7280] focus:outline-none focus:border-[#2563EB] resize-none"
            />
          </div>
        )}

        {/* Step 4: Hint */}
        {showHint && (
          <div className="bg-[#F9FAFB] border border-gray-200 rounded-lg px-4 py-4">
            <div className="text-xs font-medium text-[#6B7280] uppercase tracking-wide mb-2">A thought</div>
            <p className="text-sm text-[#1F2937]">{hint}</p>
          </div>
        )}
      </div>

      <div className="mt-8">
        <Link
          to="/step"
          className="inline-block border border-gray-200 text-[#1F2937] text-sm font-medium px-5 py-2.5 rounded-lg hover:border-gray-300 transition-colors"
        >
          Back to Step
        </Link>
      </div>
    </div>
  )
}
