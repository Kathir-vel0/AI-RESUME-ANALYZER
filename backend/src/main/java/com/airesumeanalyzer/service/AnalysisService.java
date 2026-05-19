package com.airesumeanalyzer.service;

import com.airesumeanalyzer.util.ResumeParserUtil;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AnalysisService {

    @Autowired
    private GeminiService geminiService;

    @Autowired
    private SkillExtractionService skillExtractionService;

    @Autowired
    private JDMatchingService jdMatchingService;

    @Autowired
    private AtsScoringService atsScoringService;

    @Autowired
    private RecommendationService recommendationService;

    public String extractText(MultipartFile file) throws IOException {
        return ResumeParserUtil.extractText(file);
    }

    public Map<String, Object> analyze(String resumeText, String jobDescription) {
        Map<String, Object> result = new HashMap<>();

        try {
            System.out.println("=== [AUDIT LOG] START ANALYSIS ===");
            System.out.println("Resume Text Size: " + (resumeText != null ? resumeText.length() : 0) + " chars");

            // 1. Semantic Skill Extraction
            Map<String, List<String>> resumeCategorized = skillExtractionService.extractAndCategorizeSkills(resumeText);
            List<String> resumeFlat = skillExtractionService.flattenSkills(resumeCategorized);

            Map<String, List<String>> jdCategorized = skillExtractionService.extractAndCategorizeSkills(jobDescription);
            List<String> jdFlat = skillExtractionService.flattenSkills(jdCategorized);

            // 2. Advanced Matching Logic
            List<String> preferredJdSkills = jdMatchingService.extractPreferredSkills(jobDescription);
            List<String> matchedSkills = jdMatchingService.findMatchedKeywords(jdFlat, resumeFlat);
            List<String> missingKeywords = jdMatchingService.findMissingKeywords(jdFlat, resumeFlat, preferredJdSkills);
            List<String> optionalMissingSkills = jdMatchingService.findOptionalMissingKeywords(jdFlat, resumeFlat,
                    preferredJdSkills);

            // 3. Category Analytics
            Map<String, Integer> categoryMetrics = skillExtractionService.calculateCategoryMatch(resumeCategorized,
                    jdCategorized);

            // 4. Weighted Scoring
            int jdMatchPercentage = jdMatchingService.calculateJDSkillMatchPercentage(jdFlat, resumeFlat,
                    preferredJdSkills);
            Map<String, Object> detailedScores = atsScoringService.calculateDetailedScore(resumeText, resumeFlat,
                    jdMatchPercentage);
            int atsScore = (int) detailedScores.get("atsScore");

            // 5. Role Detection & Recommendations
            String detectedRole = recommendationService.detectRole(resumeFlat, jobDescription);
            List<String> baseRecommendations = recommendationService.generateRecommendations(resumeText,
                    missingKeywords, atsScore);
            List<String> baseStrengths = recommendationService.generateStrengths(resumeText, atsScore);

            // Match Status
            String matchStatus;
            if (atsScore >= 85) {
                matchStatus = "Excellent match with the Job Description.";
            } else if (atsScore >= 70) {
                matchStatus = "Strong candidate with good alignment.";
            } else if (atsScore >= 55) {
                matchStatus = "Moderate match. Consider improving missing skills.";
            } else if (atsScore >= 40) {
                matchStatus = "Weak match. Significant skill gaps detected.";
            } else {
                matchStatus = "Critical gaps. Resume does not align well with the Job Description.";
            }

            result.put("targetRole", detectedRole);
            result.putAll(detailedScores);
            result.put("categoryMetrics", categoryMetrics);
            result.put("skills", resumeFlat);
            result.put("matchingSkills", matchedSkills);
            result.put("missingKeywords", missingKeywords);
            result.put("optionalSkills", optionalMissingSkills);
            result.put("categorizedSkills", resumeCategorized);
            result.put("strengths", baseStrengths);
            result.put("recommendations", baseRecommendations);
            result.put("summary",
                    "A " + detectedRole + " candidate with an ATS score of " + atsScore + "%. " + matchStatus);

            System.out.println("=== [AUDIT LOG] END ANALYSIS ===");

            // 2. Enhance with Gemini IF AVAILABLE (Optional)
            try {
                String miniPrompt = String.format(
                        "The candidate's detected role is: %s. Their ATS Score is: %d. " +
                                "Write a professional 2-sentence executive summary explicitly mentioning the role as '%s'. "
                                +
                                "Then provide 3 advanced career recommendations.",
                        detectedRole, atsScore, detectedRole);
                String aiEnhancement = geminiService.enhanceAnalysis(miniPrompt, resumeText);

                if (aiEnhancement != null && !aiEnhancement.trim().isEmpty()) {
                    result.put("summary", aiEnhancement);
                    result.put("enhancedByAi", true);
                    System.out.println("AI Enhancement Successful");
                }
            } catch (Exception e) {
                System.err.println("Gemini enhancement skipped: " + e.getMessage());
                result.put("enhancedByAi", false);
            }
        } catch (Exception e) {
            System.err.println("CRITICAL ERROR during semantic analysis: " + e.getMessage());
            e.printStackTrace();

            result.put("atsScore", 0);
            result.put("score", 0);
            result.put("matchedSkills", new java.util.ArrayList<>());
            result.put("matchingSkills", new java.util.ArrayList<>());
            result.put("missingKeywords", new java.util.ArrayList<>());
            result.put("recommendations",
                    java.util.Arrays.asList("Analysis temporarily unavailable due to a server error."));
            result.put("strengths", new java.util.ArrayList<>());
            result.put("keyStrengths", new java.util.ArrayList<>());
            result.put("actionableSteps", new java.util.ArrayList<>());
            result.put("optionalSkills", new java.util.ArrayList<>());
            result.put("targetRole", "Unknown");
            result.put("summary", "Analysis failed.");
            result.put("categoryMetrics", new java.util.HashMap<>());
            result.put("categorizedSkills", new java.util.HashMap<>());
            result.put("skills", new java.util.ArrayList<>());
        }

        return result;
    }
}