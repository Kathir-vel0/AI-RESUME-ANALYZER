package com.airesumeanalyzer.service.interview;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class InterviewFeedbackService {
    public Map<String, Object> generateFeedback(String answer, List<String> expectedKeywords) {
        int matched = 0;
        List<String> matchedPoints = new ArrayList<>();
        List<String> missing = new ArrayList<>();
        
        if (expectedKeywords != null && !expectedKeywords.isEmpty()) {
            String answerLower = answer != null ? answer.toLowerCase() : "";
            for (String keyword : expectedKeywords) {
                if (answerLower.contains(keyword.toLowerCase())) {
                    matched++;
                    matchedPoints.add(keyword);
                } else {
                    missing.add(keyword);
                }
            }
        }
        
        int total = expectedKeywords != null ? expectedKeywords.size() : 0;
        int score = total == 0 ? 0 : (int) Math.round((matched * 10.0) / total);
        
        // Ensure score is within 0 to 10 bounds
        score = Math.max(0, Math.min(10, score));
        
        String feedback;
        if (score == 0) {
            feedback = "The response did not capture any of the expected key technical concepts. Try to structure your answer by defining the terms and outlining their direct applications.";
        } else if (score <= 3) {
            feedback = "Weak answer. While you touched on " + String.join(", ", matchedPoints) + ", you missed critical architectural elements. Elevate your response by explaining how these constructs fit together in real environments.";
        } else if (score <= 6) {
            feedback = "Average response. Good effort in discussing " + String.join(", ", matchedPoints) + ". To secure a top rating, explain the underlying design patterns, performance considerations, and how you deploy or test these methodologies.";
        } else if (score <= 8) {
            feedback = "Strong answer! You successfully demonstrated knowledge of " + String.join(", ", matchedPoints) + ". To reach absolute excellence, provide a concrete project example where you applied these concepts.";
        } else {
            feedback = "Excellent answer! You achieved complete coverage of all core technical parameters (" + String.join(", ", matchedPoints) + "). Your explanation is clear, detailed, and highlights professional mastery.";
        }
        
        String suggestedAnswer = "A comprehensive, high-scoring answer should clearly define the core concept, elaborate on the significance of " + 
            String.join(", ", expectedKeywords) + ", and provide a practical development, deployment, or testing use-case demonstrating these components in action.";
            
        Map<String, Object> result = new HashMap<>();
        result.put("score", score);
        result.put("feedback", feedback);
        result.put("missingPoints", missing);
        result.put("suggestedAnswer", suggestedAnswer);
        return result;
    }
}
