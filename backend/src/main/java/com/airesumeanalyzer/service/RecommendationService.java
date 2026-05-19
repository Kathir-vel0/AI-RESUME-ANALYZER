package com.airesumeanalyzer.service;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class RecommendationService {

    public List<String> generateRecommendations(String resumeText, List<String> missingKeywords, int atsScore) {
        if (resumeText == null) resumeText = "";
        List<String> recommendations = new ArrayList<>();
        String text = resumeText.toLowerCase();

        if (missingKeywords != null && !missingKeywords.isEmpty()) {
            recommendations.add("Incorporate missing mandatory skills naturally into your experience section: " + String.join(", ", missingKeywords.subList(0, Math.min(4, missingKeywords.size()))) + ".");
        }

        if (!text.contains("github.com") && !text.contains("gitlab") && !text.contains("bitbucket")) {
            recommendations.add("Add a link to your Git repository (GitHub/GitLab) to showcase your code.");
        }

        if (!text.contains("linkedin.com")) {
            recommendations.add("Include your LinkedIn profile URL in the contact section.");
        }

        if (!text.matches(".*\\d+%.*") && !text.matches(".*\\$\\d+.*") && !text.matches(".*increased by \\d+.*")) {
            recommendations.add("Quantify your achievements using metrics (e.g., 'improved performance by 20%', 'managed $50k budget').");
        }

        if (atsScore < 65) {
            recommendations.add("Your ATS score is low. Consider restructuring your resume using a standard single-column format.");
        }

        if (recommendations.isEmpty()) {
            recommendations.add("Your resume is well structured. Keep tailoring it specifically for each job description.");
        }

        return recommendations;
    }

    public List<String> generateStrengths(String resumeText, int atsScore) {
        if (resumeText == null) resumeText = "";
        List<String> strengths = new ArrayList<>();
        String text = resumeText.toLowerCase();

        if (atsScore >= 80) {
            strengths.add("Strong overall ATS compatibility and keyword optimization.");
        }

        if (text.contains("project") || text.contains("portfolio")) {
            strengths.add("Good visibility of practical projects/portfolio.");
        }

        if (text.split("\\s+").length > 300) {
            strengths.add("Adequate detail in experience descriptions.");
        }

        if (strengths.isEmpty()) {
            strengths.add("Clean resume structure detected.");
        }

        return strengths;
    }

    public String detectRole(List<String> skills, String jobDescription) {
        String jdLower = jobDescription != null ? jobDescription.toLowerCase() : "";
        List<String> safeSkills = skills != null ? skills : new ArrayList<>();
        
        List<String> frontendKeywords = List.of("React", "HTML", "CSS", "JavaScript", "TypeScript", "Angular", "Vue", "Next.js", "Tailwind");
        List<String> backendKeywords = List.of("Java", "Spring Boot", "Spring", "Node.js", "Express.js", "MySQL", "PostgreSQL", "MongoDB", "REST API", "Microservices", "Python");
        List<String> testingKeywords = List.of("Selenium", "Manual Testing", "Automation Testing", "QA", "STLC", "SDLC", "Postman", "JUnit", "Cypress");

        long frontendScore = safeSkills.stream().filter(s -> frontendKeywords.stream().anyMatch(fk -> fk.equalsIgnoreCase(s))).count();
        long backendScore = safeSkills.stream().filter(s -> backendKeywords.stream().anyMatch(bk -> bk.equalsIgnoreCase(s))).count();
        long testingScore = safeSkills.stream().filter(s -> testingKeywords.stream().anyMatch(tk -> tk.equalsIgnoreCase(s))).count();

        if (jdLower.contains("data engineer") || safeSkills.contains("Hadoop") || safeSkills.contains("Spark")) return "Data Engineer";
        if (jdLower.contains("data scientist") || safeSkills.contains("Machine Learning") || safeSkills.contains("Pandas")) return "Data Scientist";
        if (jdLower.contains("devops") || safeSkills.contains("Kubernetes") || safeSkills.contains("Terraform")) return "DevOps Engineer";

        if (frontendScore >= 2 && backendScore >= 2) {
            return "Full Stack Developer";
        } else if (testingScore > frontendScore && testingScore > backendScore) {
            return "Software Testing Engineer";
        } else if (backendScore > frontendScore) {
            return "Backend Developer";
        } else if (frontendScore > 0) {
            return "Frontend Developer";
        }

        if (jdLower.contains("testing") || jdLower.contains("qa")) return "Software Testing Engineer";
        if (jdLower.contains("frontend")) return "Frontend Developer";
        if (jdLower.contains("backend")) return "Backend Developer";
        if (jdLower.contains("full stack") || jdLower.contains("fullstack")) return "Full Stack Developer";

        return "Software Engineer";
    }
}
