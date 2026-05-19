/**
 * AISync Data Normalization v2.1
 * Restores the complete analytical state from both fresh responses and historical records.
 */
export const normalizeAnalysisResult = (data) => {
  if (!data) return null;

  // Track the source and versioning
  const schemaVersion = data.schemaVersion || (data.categoryMetricsJson ? "2.1" : "2.0");
  console.log(`[AISync] Processing Analysis (Schema: ${schemaVersion}, ID: ${data.resumeId || data.id})`);

  const ensureArray = (val, delimiter = ',') => {
    if (Array.isArray(val)) return val;
    if (typeof val === 'string' && val.length > 0) {
      const sep = val.includes('|') ? '|' : (val.includes(',') ? ',' : null);
      if (sep) return val.split(sep).map(s => s.trim()).filter(s => s.length > 0);
      return [val];
    }
    return [];
  };

  const ensureNumber = (val, fallback = 0) => {
    const num = parseInt(val);
    return isNaN(num) ? fallback : num;
  };

  const ensureObject = (val) => {
    if (val && typeof val === 'object' && !Array.isArray(val)) return val;
    try {
      if (typeof val === 'string') return JSON.parse(val);
    } catch (e) { }
    return null;
  };

  // Build the normalized versioned object
  const normalized = {
    schemaVersion: "2.1",
    resumeId: data.resumeId || data.id,
    timestamp: data.analyzedAt || data.uploadedAt || data.timestamp || new Date().toISOString(),

    // Primary Metrics
    atsScore: ensureNumber(data.atsScore),
    skillMatchScore: ensureNumber(data.skillMatchScore),
    projectScore: ensureNumber(data.projectScore),
    experienceScore: ensureNumber(data.experienceScore),
    formattingScore: ensureNumber(data.formattingScore),

    // Core Identity
    targetRole: data.targetRole || "AI Specialist",
    summary: data.summary || data.resumeSummary || "",

    // Detailed Lists
    skills: ensureArray(data.skills),
    matchingSkills: ensureArray(data.matchingSkills || data.matchedSkills),
    missingKeywords: ensureArray(data.missingKeywords),
    strengths: ensureArray(data.strengths || data.keyStrengths),
    gaps: ensureArray(data.gaps || data.identifiedGaps),
    recommendations: ensureArray(data.recommendations || data.actionableSteps),

    // Analytical Structures
    categoryMetrics: ensureObject(data.categoryMetrics) || ensureObject(data.categoryMetricsJson) || {
      "Technical": ensureNumber(data.skillMatchScore, 70),
      "Experience": ensureNumber(data.experienceScore, 65),
      "Complexity": ensureNumber(data.projectScore, 60),
      "Formatting": ensureNumber(data.formattingScore, 85),
      "Strategy": 75
    },
    categorizedSkills: ensureObject(data.categorizedSkills) || ensureObject(data.categorizedSkillsJson) || {},
    formattingAnalysis: ensureObject(data.formattingAnalysis) || ensureObject(data.formattingAnalysisJson) || {
      score: ensureNumber(data.formattingScore, 85),
      warnings: [],
      tips: [],
      isAtsCompatible: true
    }
  };

  // Post-normalization checks for nested arrays
  normalized.formattingAnalysis.warnings = ensureArray(normalized.formattingAnalysis.warnings);
  normalized.formattingAnalysis.tips = ensureArray(normalized.formattingAnalysis?.tips);

  console.log("[AISync] Result Synchronized Successfully.");
  return normalized;
};

/**
 * Formats ISO date strings into AI-themed display dates
 * Example: "May 11, 2026 • 2:45 PM"
 */
export const formatNeuralDate = (dateString) => {
  if (!dateString) return "Recently Analyzed";

  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return "Recently Analyzed";

    return d.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  } catch (e) {
    return "Recently Analyzed";
  }
};
