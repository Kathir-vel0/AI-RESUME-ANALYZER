package com.airesumeanalyzer.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalysisResponseDTO {
    private boolean success;
    private String message;
    private Long resumeId;
    private int atsScore;
    private int skillMatchScore;
    private int projectScore;
    private int experienceScore;
    private int formattingScore;
    private Map<String, Object> formattingAnalysis;
    private String targetRole;
    private Map<String, Integer> categoryMetrics;
    private List<String> strengths;
    private List<String> gaps;
    private List<String> skills;
    private List<String> matchingSkills;
    private List<String> missingKeywords;
    private List<String> recommendations;
    private String summary;
    private Map<String, List<String>> categorizedSkills;

    @com.fasterxml.jackson.annotation.JsonFormat(shape = com.fasterxml.jackson.annotation.JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private java.time.LocalDateTime analyzedAt;
}
