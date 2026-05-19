
package com.airesumeanalyzer.model;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonFormat;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "resumes")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Resume {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String phone;
    private String resumeUrl;
    private Integer atsScore;
    
    // Detailed Scores for Charts
    private Integer skillMatchScore;
    private Integer projectScore;
    private Integer experienceScore;
    private Integer formattingScore;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String jobDescription;

    private String targetRole;
    private Integer roleMatchPercentage;
    private Integer recruiterImpressionScore;
    private Integer keywordOptimizationScore;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String resumeSummary;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String topSkills;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String missingKeywords;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String keyStrengths;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String identifiedGaps;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String matchedSkills;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String actionableSteps;

    // Complex Analysis Objects (Stored as JSON Strings)
    @Lob
    @Column(columnDefinition = "TEXT")
    private String categoryMetricsJson;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String formattingAnalysisJson;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String categorizedSkillsJson;

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss")
    @Column(name = "analyzed_at", columnDefinition = "DATETIME DEFAULT CURRENT_TIMESTAMP")
    private LocalDateTime analyzedAt;

    @PrePersist
    protected void onCreate() {
        analyzedAt = LocalDateTime.now();
    }
    // Helper methods for Interview Simulator
    public String getTargetRole() {
        return targetRole;
    }

    public String getJobDescription() {
        return jobDescription;
    }

    public List<String> getSkills() {
        if (topSkills == null || topSkills.isEmpty()) return new ArrayList<>();
        return Arrays.asList(topSkills.split(", ?"));
    }

    public List<String> getProjects() {
        if (resumeSummary == null || resumeSummary.isEmpty()) return new ArrayList<>();
        // This is a placeholder: ideally, parse projects from a dedicated field or JSON
        return Arrays.asList(resumeSummary.split("[.\n]"));
    }

    public List<String> getMissingKeywordsList() {
        if (missingKeywords == null || missingKeywords.isEmpty()) return new ArrayList<>();
        return Arrays.asList(missingKeywords.split(", ?"));
    }
}
