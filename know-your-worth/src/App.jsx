import React from 'react'
import { useState } from 'react'
import { getSalaryData } from './utils/salaryCalculator'
import AnimatedNumber from './components/AnimatedNumber'
import './index.css'

function App() {
  const [formData, setFormData] = useState({
    jobTitle: '',
    location: '',
    experience: 5
  })
  const [showResults, setShowResults] = useState(false)
  const [salaryResults, setSalaryResults] = useState(null)
  const [error, setError] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError(null)
    
    // Get salary data
    const results = getSalaryData(
      formData.jobTitle, 
      formData.location, 
      formData.experience
    )
    
    if (results.success) {
      setSalaryResults(results)
      setShowResults(true)
    } else {
      setError(results.error)
      setShowResults(false)
    }
  }

  const copyScript = () => {
    const experienceText = formData.experience > 0 
  ? ` and ${formData.experience} ${formData.experience === 1 ? 'year' : 'years'} of experience`
  : ''

const script = `Thank you so much for the offer. I'm really excited about this role.

Based on my research${experienceText} in ${formData.jobTitle.toLowerCase()}, the market rate for this position in ${formData.location} is $${salaryResults.min.toLocaleString()}-$${salaryResults.max.toLocaleString()}.

Given my track record of [specific achievement], I was hoping we could discuss a salary closer to $${Math.round((salaryResults.max * 0.9)).toLocaleString()}.

Is there flexibility in the budget?`
    
    navigator.clipboard.writeText(script)
    alert('Script copied to clipboard!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white">
      <div className="max-w-3xl mx-auto px-4 py-16">
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="text-6xl mb-6">💰</div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Know Your Worth
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find out what you should be earning—and what to say to get it.
          </p>
          <div className="mt-8 text-gray-400 animate-bounce">
            ↓ Start below ↓
          </div>
        </div>

        {/* Form Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Job Title */}
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                What's your job title?
              </label>
              <input
                type="text"
                placeholder="e.g., Marketing Manager"
                value={formData.jobTitle}
                onChange={(e) => setFormData({...formData, jobTitle: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-teal-500 focus:outline-none text-lg"
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                Try: Software Engineer, Marketing Manager, Product Manager, Data Analyst
              </p>
            </div>

            {/* Location */}
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Where are you located?
              </label>
              <input
                type="text"
                placeholder="e.g., Austin, TX"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-teal-500 focus:outline-none text-lg"
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                Try: San Francisco, Austin, New York, Seattle
              </p>
            </div>

            {/* Experience Slider */}
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Years of experience?
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="number"
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: parseInt(e.target.value)})}
                  className="w-20 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-teal-500 focus:outline-none text-lg text-center"
                  min="0"
                  max="20"
                />
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: parseInt(e.target.value)})}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-500"
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                <p className="text-red-700">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xl py-4 px-6 rounded-lg transition-colors duration-200 shadow-lg"
            >
              Show Me Fair Pay →
            </button>
          </form>
        </div>

        {/* Results Section */}
        {showResults && salaryResults && (
          <div className="space-y-8 animate-fadeIn">
            {/* Salary Range Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <p className="text-sm text-gray-500 mb-4">
                Based on {salaryResults.sampleSize} {salaryResults.matchedJob}s in {salaryResults.matchedLocation}
              </p>
              
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Market Rate for Your Experience:
              </h2>
              
             <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-xl p-8 text-center mb-6">
  <div className="text-5xl font-bold text-gray-900">
    <AnimatedNumber value={salaryResults.min} />
  </div>
  <div className="text-2xl text-gray-600 my-2">to</div>
  <div className="text-5xl font-bold text-gray-900">
    <AnimatedNumber value={salaryResults.max} />
  </div>
</div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <p className="font-semibold text-blue-900 mb-2">💡 Aim for the higher end if you:</p>
                <ul className="text-blue-800 space-y-1 ml-4">
                  <li>• Have specialized skills</li>
                  <li>• Consistently exceed expectations</li>
                  <li>• Have competing offers</li>
                </ul>
              </div>
            </div>

            {/* Script Section */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                📝 What to Say
              </h2>
              
              <div className="bg-gray-50 rounded-lg p-6 mb-6 text-gray-700 leading-relaxed">
                <p className="mb-4">
                  "Thank you so much for the offer. I'm really excited about this role.
                </p>
<p className="mb-4">
  Based on my research{formData.experience > 0 ? ` and ${formData.experience} ${formData.experience === 1 ? 'year' : 'years'} of experience` : ''} in {formData.jobTitle.toLowerCase()}, 
  the market rate for this position in {formData.location} is ${salaryResults.min.toLocaleString()}-${salaryResults.max.toLocaleString()}.
</p>
                <p className="mb-4">
                  Given my track record of <span className="bg-yellow-200 px-1">[specific achievement]</span>, 
                  I was hoping we could discuss a salary closer to ${Math.round(salaryResults.max * 0.9).toLocaleString()}.
                </p>
                <p>
                  Is there flexibility in the budget?"
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={copyScript}
                  className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  📋 Copy Script
                </button>
                <button
                  onClick={() => alert('Email feature coming soon!')}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  📧 Email to Myself
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default App