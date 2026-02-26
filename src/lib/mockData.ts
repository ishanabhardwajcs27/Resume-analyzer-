export const cognitiveSkills = [
  { skill: "Analytical", value: 87, confidence: 92 },
  { skill: "Creative", value: 72, confidence: 85 },
  { skill: "Strategic", value: 81, confidence: 88 },
  { skill: "Leadership", value: 65, confidence: 78 },
  { skill: "Collaboration", value: 90, confidence: 94 },
];

export const interviewProbability = {
  probability: 63,
  margin: 8,
  features: [
    { name: "Skills Match", importance: 28 },
    { name: "Experience Relevance", importance: 22 },
    { name: "Education", importance: 18 },
    { name: "Keyword Density", importance: 15 },
    { name: "Project Depth", importance: 12 },
    { name: "Certifications", importance: 5 },
  ],
};

export const industryTrends = [
  { skill: "Python", current: 85, trend: 12, risk: "low" },
  { skill: "Machine Learning", current: 78, trend: 18, risk: "low" },
  { skill: "React", current: 72, trend: 8, risk: "low" },
  { skill: "SQL", current: 68, trend: -2, risk: "medium" },
  { skill: "Docker", current: 55, trend: 15, risk: "low" },
  { skill: "PHP", current: 30, trend: -12, risk: "high" },
  { skill: "jQuery", current: 20, trend: -18, risk: "high" },
];

export const careerDNA = [
  { axis: "Technical", value: 82 },
  { axis: "Management", value: 45 },
  { axis: "Research", value: 68 },
  { axis: "Startup", value: 76 },
  { axis: "Corporate", value: 52 },
];

export const recruiterSim = {
  scanTime: 6.2,
  sections: [
    { name: "Header / Contact", attention: 95, time: 1.2 },
    { name: "Summary", attention: 82, time: 1.5 },
    { name: "Experience", attention: 78, time: 2.1 },
    { name: "Skills", attention: 65, time: 0.8 },
    { name: "Education", attention: 40, time: 0.4 },
    { name: "Projects", attention: 35, time: 0.2 },
  ],
  dropoffProbability: 22,
};

export const benchmarkData = {
  percentile: 34,
  domain: "ML Engineering",
  level: "Fresher",
  comparison: [
    { metric: "Technical Skills", user: 78, avg: 65 },
    { metric: "Experience", user: 45, avg: 58 },
    { metric: "Projects", user: 82, avg: 55 },
    { metric: "Education", user: 70, avg: 72 },
    { metric: "Certifications", user: 60, avg: 48 },
  ],
};

export const evolutionData = [
  { version: "v1.0", date: "Jan 2024", score: 52, skills: 8, maturity: 35 },
  { version: "v1.1", date: "Mar 2024", score: 58, skills: 10, maturity: 42 },
  { version: "v2.0", date: "Jun 2024", score: 67, skills: 13, maturity: 55 },
  { version: "v2.1", date: "Sep 2024", score: 74, skills: 15, maturity: 64 },
  { version: "v3.0", date: "Jan 2025", score: 82, skills: 18, maturity: 76 },
];

export const portfolioData = {
  commitConsistency: 72,
  repoDiversity: 65,
  techStackBreadth: 78,
  overallScore: 71,
  repos: [
    { name: "ml-pipeline", language: "Python", stars: 12, commits: 145 },
    { name: "react-dashboard", language: "TypeScript", stars: 8, commits: 89 },
    { name: "data-viz", language: "JavaScript", stars: 5, commits: 56 },
  ],
};

export const riskForecast = [
  { year: "2025", automation: 12, layoff: 8, saturation: 15 },
  { year: "2026", automation: 18, layoff: 12, saturation: 22 },
  { year: "2027", automation: 25, layoff: 15, saturation: 28 },
  { year: "2028", automation: 32, layoff: 18, saturation: 35 },
  { year: "2029", automation: 38, layoff: 22, saturation: 40 },
];

export const overviewStats = [
  { label: "Resume Score", value: "82/100", change: "+12%" },
  { label: "Interview Probability", value: "63%", change: "+5%" },
  { label: "Industry Rank", value: "Top 34%", change: "+8%" },
  { label: "Risk Level", value: "Low", change: "Stable" },
];
