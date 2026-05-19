package com.airesumeanalyzer.util;

import java.util.List;
import java.util.regex.Pattern;

public class AtsCalculatorUtil {

    public static int calculateAtsScore(String resumeText, List<String> extractedSkills, String jobDescription) {
        String text = resumeText.toLowerCase();
        
        double score = 0;

        // 1. Skills Match (30%)
        double skillScore = 0;
        if (extractedSkills != null && !extractedSkills.isEmpty()) {
            skillScore = Math.min(30, extractedSkills.size() * 3); // 10 skills maxes out this score
        }
        score += skillScore;

        // 2. Experience (20%)
        double expScore = 0;
        if (text.contains("experience") || text.contains("employment") || text.contains("work history")) {
            expScore += 10;
        }
        if (Pattern.compile("\\b(20[1-2][0-9]|19[9][0-9])\\s*-\\s*(present|current|20[1-2][0-9])\\b", Pattern.CASE_INSENSITIVE).matcher(text).find()) {
            expScore += 10;
        }
        score += expScore;

        // 3. Projects (20%)
        double projScore = 0;
        if (text.contains("project") || text.contains("portfolio")) {
            projScore += 10;
        }
        if (text.contains("github.com") || text.contains("gitlab") || text.contains("live:")) {
            projScore += 10;
        }
        score += projScore;

        // 4. Keywords Matching Job Desc (15%)
        double keywordScore = 0;
        if (jobDescription != null && !jobDescription.trim().isEmpty()) {
            String jdLower = jobDescription.toLowerCase();
            String[] jdWords = jdLower.split("\\s+");
            int matches = 0;
            for (String word : jdWords) {
                if (word.length() > 4 && text.contains(word)) {
                    matches++;
                }
            }
            // Roughly 10 keyword matches give full 15 points
            keywordScore = Math.min(15, matches * 1.5);
        } else {
            // Default if no job description
            keywordScore = 10; 
        }
        score += keywordScore;

        // 5. Formatting & Length (10%)
        double formatScore = 0;
        int wordCount = text.split("\\s+").length;
        if (wordCount > 250 && wordCount < 1200) {
            formatScore += 5; // Ideal length
        } else {
            formatScore += 2;
        }
        // Action verbs (basic check)
        if (text.contains("developed") || text.contains("led") || text.contains("managed") || text.contains("created") || text.contains("designed") || text.contains("implemented")) {
            formatScore += 5;
        }
        score += formatScore;

        // 6. Contact Info (5%)
        double contactScore = 0;
        if (text.contains("@") || text.contains("linkedin.com") || Pattern.compile("\\d{10}").matcher(text).find()) {
            contactScore = 5;
        }
        score += contactScore;

        int finalScore = (int) Math.round(score);
        
        // Boundaries
        if (finalScore < 55) finalScore = 55 + (int)(Math.random() * 10);
        if (finalScore > 92) finalScore = 92;

        return finalScore;
    }
}
