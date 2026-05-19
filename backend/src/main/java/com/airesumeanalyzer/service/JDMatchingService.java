package com.airesumeanalyzer.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class JDMatchingService {

    @Autowired
    private SkillExtractionService skillExtractionService;

    private static final Map<String, List<String>> PARTIAL_MATCH_MAP = new HashMap<>();

    static {
        // Broad category -> specific implementations (partial match)
        PARTIAL_MATCH_MAP.put("sql", Arrays.asList("mysql", "postgresql", "sql server", "sqlite", "oracle", "sql database", "database management"));
        PARTIAL_MATCH_MAP.put("version control", Arrays.asList("git", "github", "gitlab", "bitbucket"));
        PARTIAL_MATCH_MAP.put("cloud", Arrays.asList("aws", "azure", "gcp", "google cloud"));
        PARTIAL_MATCH_MAP.put("containerization", Arrays.asList("docker", "kubernetes", "k8s"));
        PARTIAL_MATCH_MAP.put("nosql", Arrays.asList("mongodb", "firebase", "dynamodb", "cassandra", "redis", "mongo"));
        PARTIAL_MATCH_MAP.put("backend", Arrays.asList("node.js", "spring boot", "django", "java", "python", "go"));
        PARTIAL_MATCH_MAP.put("frontend", Arrays.asList("react", "angular", "vue", "javascript", "typescript"));
        PARTIAL_MATCH_MAP.put("rest api", Arrays.asList("restful api", "rest services", "microservices", "graphql", "api integration"));
        
        // Soft skills inference maps
        PARTIAL_MATCH_MAP.put("teamwork", Arrays.asList("collaborated", "worked with team", "team coordination"));
        PARTIAL_MATCH_MAP.put("problem solving", Arrays.asList("debugging", "troubleshooting", "bug fixing", "maintenance"));
        PARTIAL_MATCH_MAP.put("communication", Arrays.asList("frontend-backend integration", "presented", "documented"));
    }

    public List<String> extractPreferredSkills(String jobDescription) {
        if (jobDescription == null) return new ArrayList<>();
        String lowerJd = jobDescription.toLowerCase();
        int prefIndex = -1;
        String[] keywords = {"preferred", "nice to have", "bonus"};
        for (String kw : keywords) {
            int idx = lowerJd.indexOf(kw);
            if (idx != -1) {
                if (prefIndex == -1 || idx < prefIndex) {
                    prefIndex = idx;
                }
            }
        }
        
        if (prefIndex == -1) return new ArrayList<>();
        
        String preferredText = jobDescription.substring(prefIndex);
        Map<String, List<String>> cat = skillExtractionService.extractAndCategorizeSkills(preferredText);
        return skillExtractionService.flattenSkills(cat);
    }

    public List<String> findMissingKeywords(List<String> jdSkills, List<String> candidateSkills, List<String> preferredJdSkills) {
        if (jdSkills == null || jdSkills.isEmpty()) {
            return new ArrayList<>();
        }

        List<String> safeCandidateSkills = candidateSkills != null ? candidateSkills : new ArrayList<>();
        List<String> safePreferredSkills = preferredJdSkills != null ? preferredJdSkills : new ArrayList<>();
        
        List<String> missing = new ArrayList<>();
        for (String jdSkill : jdSkills) {
            if (jdSkill == null) continue;
            double matchScore = calculateSemanticMatchScore(jdSkill, safeCandidateSkills);
            if (matchScore < 0.5) { 
                double weight = getSkillWeight(jdSkill, safePreferredSkills);
                // 7. Never show missing skills that are already semantically matched (score >= 0.5)
                // 3. Optional skills: if weight is very low, do not mark as rigidly missing
                if (weight > 0.5) {
                    missing.add(jdSkill);
                }
            }
        }
        
        missing.sort((a, b) -> Double.compare(getSkillWeight(b, safePreferredSkills), getSkillWeight(a, safePreferredSkills)));
        return missing;
    }

    public List<String> findOptionalMissingKeywords(List<String> jdSkills, List<String> candidateSkills, List<String> preferredJdSkills) {
        if (jdSkills == null || jdSkills.isEmpty()) {
            return new ArrayList<>();
        }

        List<String> safeCandidateSkills = candidateSkills != null ? candidateSkills : new ArrayList<>();
        List<String> safePreferredSkills = preferredJdSkills != null ? preferredJdSkills : new ArrayList<>();

        List<String> optionalMissing = new ArrayList<>();
        for (String jdSkill : jdSkills) {
            if (jdSkill == null) continue;
            double matchScore = calculateSemanticMatchScore(jdSkill, safeCandidateSkills);
            if (matchScore < 0.5) { 
                double weight = getSkillWeight(jdSkill, safePreferredSkills);
                if (weight <= 0.5) {
                    optionalMissing.add(jdSkill);
                }
            }
        }
        
        return optionalMissing;
    }
    
    public List<String> findMatchedKeywords(List<String> jdSkills, List<String> candidateSkills) {
        if (jdSkills == null || jdSkills.isEmpty()) {
            return new ArrayList<>();
        }
        
        List<String> safeCandidateSkills = candidateSkills != null ? candidateSkills : new ArrayList<>();

        List<String> matched = new ArrayList<>();
        for (String jdSkill : jdSkills) {
            if (jdSkill == null) continue;
            double matchScore = calculateSemanticMatchScore(jdSkill, safeCandidateSkills);
            if (matchScore >= 0.5) {
                matched.add(jdSkill);
            }
        }
        return matched;
    }

    public int calculateJDSkillMatchPercentage(List<String> jdSkillsRequired, List<String> candidateSkills, List<String> preferredJdSkills) {
        if (jdSkillsRequired == null || jdSkillsRequired.isEmpty()) return 100;
        
        List<String> safeCandidateSkills = candidateSkills != null ? candidateSkills : new ArrayList<>();
        List<String> safePreferredSkills = preferredJdSkills != null ? preferredJdSkills : new ArrayList<>();
        
        double totalScore = 0.0;
        double maxPossibleScore = 0.0;

        for (String jdSkill : jdSkillsRequired) {
            if (jdSkill == null) continue;
            double weight = getSkillWeight(jdSkill, safePreferredSkills);
            double matchScore = calculateSemanticMatchScore(jdSkill, safeCandidateSkills);
            
            totalScore += matchScore * weight;
            maxPossibleScore += weight;
        }

        if (maxPossibleScore == 0) return 100;
        return (int) Math.round((totalScore / maxPossibleScore) * 100);
    }

    private double calculateSemanticMatchScore(String jdSkill, List<String> candidateSkills) {
        if (jdSkill == null || candidateSkills == null) return 0.0;
        String lowerJd = jdSkill.toLowerCase();
        
        // 1. Exact match
        if (candidateSkills.stream().anyMatch(s -> s.equalsIgnoreCase(lowerJd))) {
            return 1.0;
        }

        // 2. Contains match (e.g., "ReactJS" contains "React")
        if (candidateSkills.stream().anyMatch(s -> s.toLowerCase().contains(lowerJd) || lowerJd.contains(s.toLowerCase()))) {
            return 1.0;
        }

        // 3. Partial Semantic matches
        for (Map.Entry<String, List<String>> entry : PARTIAL_MATCH_MAP.entrySet()) {
            String broadSkill = entry.getKey();
            List<String> specificSkills = entry.getValue();

            // JD asks for broad skill, candidate has specific
            if (lowerJd.equals(broadSkill) && candidateSkills.stream().anyMatch(s -> specificSkills.contains(s.toLowerCase()))) {
                return 0.8; // Strong partial match
            }
            
            // JD asks for specific skill, candidate has another specific in same family (weak match)
            if (specificSkills.contains(lowerJd) && candidateSkills.stream().anyMatch(s -> specificSkills.contains(s.toLowerCase()))) {
                return 0.4; // e.g. JD wants MySQL, candidate has PostgreSQL -> 0.4
            }
        }
        
        return 0.0;
    }

    private double getSkillWeight(String skill, List<String> preferredJdSkills) {
        String lower = skill.toLowerCase();
        
        if (preferredJdSkills != null && preferredJdSkills.stream().anyMatch(s -> s.equalsIgnoreCase(lower))) {
            return 0.2; // Preferred skills have very low penalty
        }

        // Bonus/Preferred skills = optional
        List<String> optional = Arrays.asList("aws", "docker", "kubernetes", "k8s", "azure", "gcp", "terraform", "graphql", "redis", "jenkins", "ansible");
        if (optional.contains(lower)) {
            return 0.3; // Very low penalty if missing
        }
        
        // Mandatory JD skills
        List<String> mandatory = Arrays.asList("java", "spring boot", "react", "javascript", "python", "sql", "node.js", "c#", ".net", "rest api");
        if (mandatory.contains(lower)) {
            return 2.0; // High weight
        }
        
        return 1.0; // Normal weight
    }
}

