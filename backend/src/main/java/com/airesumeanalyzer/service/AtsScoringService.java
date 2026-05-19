package com.airesumeanalyzer.service;

import org.springframework.stereotype.Service;
import java.util.*;
import java.util.regex.Pattern;

@Service
public class AtsScoringService {

    public Map<String, Object> calculateDetailedScore(String resumeText, List<String> candidateSkills, int jdMatchPercentage) {
        if (resumeText == null) resumeText = "";
        String text = resumeText.toLowerCase();
        Map<String, Object> scoreBreakdown = new HashMap<>();
        
        // 1. Skill Match (40%)
        double skillScore = jdMatchPercentage * 0.4;
        
        // 2. Projects Quality (20%)
        double projectScore = 0;
        if (text.contains("project") || text.contains("portfolio")) projectScore += 10;
        if (text.contains("github.com") || text.contains("gitlab") || text.contains("live:")) projectScore += 10;
        
        // 3. Experience (15%)
        double expScore = 0;
        if (text.contains("experience") || text.contains("employment") || text.contains("work history")) expScore += 7.5;
        if (Pattern.compile("\\b(20[1-2][0-9]|19[9][0-9])\\s*-\\s*(present|current|20[1-2][0-9])\\b", Pattern.CASE_INSENSITIVE).matcher(text).find()) {
            expScore += 7.5;
        }
        
        // 4. Formatting Analysis (10%)
        Map<String, Object> formatAnalysis = analyzeFormatting(resumeText);
        double formattingScore = (int) formatAnalysis.get("score");
        
        // 5. Education (10%)
        double eduScore = 0;
        if (text.contains("education") || text.contains("degree") || text.contains("university") || text.contains("college")) eduScore = 10;
        
        // 6. Certifications (5%)
        double certScore = 0;
        if (text.contains("certification") || text.contains("certified") || text.contains("aws certified") || text.contains("coursera")) {
            certScore = 5;
        }

        double totalScore = skillScore + projectScore + expScore + (formattingScore * 0.1) + eduScore + certScore;
        int finalScore = (int) Math.min(95, Math.max(45, Math.round(totalScore)));

        scoreBreakdown.put("atsScore", finalScore);
        scoreBreakdown.put("skillMatchScore", (int)Math.round(jdMatchPercentage));
        scoreBreakdown.put("projectScore", (int)Math.round(projectScore * 5)); 
        scoreBreakdown.put("experienceScore", (int)Math.round(expScore * 6.67)); 
        scoreBreakdown.put("formattingScore", (int)formattingScore);
        scoreBreakdown.put("formattingAnalysis", formatAnalysis);
        
        return scoreBreakdown;
    }

    private Map<String, Object> analyzeFormatting(String text) {
        if (text == null) text = "";
        Map<String, Object> analysis = new HashMap<>();
        List<String> warnings = new ArrayList<>();
        List<String> tips = new ArrayList<>();
        int score = 100;

        // --- ENCODING & NOISE ---
        if (text.contains("\uFFFD")) {
            warnings.add("Corrupted character encoding detected. Some text segments may be unreadable.");
            score -= 15;
            tips.add("Re-save your resume as a standard PDF/DOCX to fix encoding anomalies.");
        }
        
        long nonPrintableCount = text.chars()
                .filter(c -> (c < 32 && c != 9 && c != 10 && c != 13) || c == 127)
                .count();
        if (nonPrintableCount > 10) {
            warnings.add("Resume contains non-standard binary characters that may hinder ATS parsing.");
            score -= 10;
            tips.add("Remove hidden formatting or symbols copied from rich-text editors.");
        }

        // --- CONTENT DENSITY ---
        if (text.trim().length() < 300) {
            warnings.add("Critically low text density. ATS may perceive this as a scanned image.");
            score -= 30;
            tips.add("Ensure your PDF is selectable text, not an image-only scan.");
        } else if (text.trim().length() < 800) {
            warnings.add("Resume content is concise. Consider adding more technical detail.");
            score -= 10;
            tips.add("Expand project descriptions with specific technical contributions.");
        } else {
            tips.add("Excellent content density for parsing.");
        }

        // --- STRUCTURAL CLARITY ---
        if (text.toLowerCase().contains("multi-column") || (text.toLowerCase().contains("table") && text.length() < 1500)) {
            warnings.add("Complex structural layout detected.");
            score -= 5;
            tips.add("Use a single-column layout to prevent reading-order confusion.");
        }

        // --- STRATEGIC OPTIMIZATIONS (Contextual) ---
        String lowerText = text.toLowerCase();
        if (!lowerText.contains("http") && !lowerText.contains("github") && !lowerText.contains("linkedin")) {
            tips.add("Add links to your LinkedIn or Portfolio to increase recruiter trust.");
        }
        if (!lowerText.contains("achieved") && !lowerText.contains("increased") && !lowerText.contains("reduced")) {
            tips.add("Use action-oriented verbs and quantify achievements with percentages.");
        }
        if (!lowerText.contains("aws") && !lowerText.contains("azure") && !lowerText.contains("cloud") && !lowerText.contains("docker")) {
            tips.add("Highlight cloud or containerization experience if applicable.");
        }
        
        // Ensure we always have at least 3 tips
        if (tips.size() < 3) {
            tips.add("Use standard section headings (Experience, Skills, Education).");
            tips.add("Avoid placing critical info in headers or footers.");
        }

        // --- CONFIDENCE LABEL ---
        String confidenceLabel;
        if (score >= 90) {
            confidenceLabel = "Excellent ATS Readability";
        } else if (score >= 70) {
            confidenceLabel = "Stable (Minor Optimizations Recommended)";
        } else {
            confidenceLabel = "Parsing Risk Detected";
        }

        analysis.put("score", score);
        analysis.put("warnings", warnings);
        analysis.put("isAtsCompatible", score >= 70);
        analysis.put("confidenceLabel", confidenceLabel);
        analysis.put("tips", tips);
        
        return analysis;
    }

    public int calculateAtsScore(String resumeText, List<String> candidateSkills, int jdMatchPercentage) {
        return (int) calculateDetailedScore(resumeText, candidateSkills, jdMatchPercentage).get("atsScore");
    }
}
