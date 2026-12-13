import salaryData from '../data/salaryData.json'

// Simple function to normalize strings for matching
function normalize(str) {
  return str.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '') // remove special chars
    .replace(/\s+/g, '-')         // replace spaces with hyphens
    .trim()
}

// Find closest matching job title
function findBestJobMatch(userInput) {
  const normalized = normalize(userInput)
  const jobTitles = Object.keys(salaryData)
  
  // Try exact match first
  if (jobTitles.includes(normalized)) {
    return normalized
  }
  
  // Try partial match
  for (let job of jobTitles) {
    if (job.includes(normalized) || normalized.includes(job)) {
      return job
    }
  }
  
  // Default fallback
  return null
}

// Find closest matching location
function findBestLocationMatch(userInput) {
  const normalized = normalize(userInput)
  const allLocations = new Set()
  
  // Collect all unique locations from the data
  Object.values(salaryData).forEach(jobData => {
    Object.keys(jobData).forEach(loc => allLocations.add(loc))
  })
  
  const locations = Array.from(allLocations)
  
  // Try exact match
  if (locations.includes(normalized)) {
    return normalized
  }
  
  // Try partial match
  for (let loc of locations) {
    if (loc.includes(normalized) || normalized.includes(loc)) {
      return loc
    }
  }
  
  return null
}

// Calculate salary based on experience (simple linear adjustment)
function adjustForExperience(baseMin, baseMax, years) {
  // 0-2 years: lower end
  // 3-7 years: mid range
  // 8+ years: higher end
  
  let multiplier = 1.0
  
  if (years <= 2) {
    multiplier = 0.85
  } else if (years >= 8) {
    multiplier = 1.15
  }
  
  return {
    min: Math.round(baseMin * multiplier),
    max: Math.round(baseMax * multiplier)
  }
}

// Main function to get salary data
export function getSalaryData(jobTitle, location, experience) {
  const job = findBestJobMatch(jobTitle)
  const loc = findBestLocationMatch(location)
  
  if (!job || !loc) {
    return {
      success: false,
      error: 'Could not find matching data. Try a broader job title like "Software Engineer" or location like "Austin"'
    }
  }
  
  const data = salaryData[job][loc]
  
  if (!data) {
    return {
      success: false,
      error: 'No salary data available for this combination'
    }
  }
  
  const adjusted = adjustForExperience(data.min, data.max, experience)
  
  return {
    success: true,
    min: adjusted.min,
    max: adjusted.max,
    median: data.median,
    sampleSize: data.sample_size,
    matchedJob: job.replace(/-/g, ' '),
    matchedLocation: loc.replace(/-/g, ' ')
  }
}