package com.airesumeanalyzer.controller;

import com.airesumeanalyzer.dto.AnalysisResponseDTO;
import com.airesumeanalyzer.model.Resume;
import com.airesumeanalyzer.repository.ResumeRepository;
import com.airesumeanalyzer.service.AnalysisService;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/resumes")
@CrossOrigin(origins = "http://localhost:5173")
public class ResumeController {

    private final String UPLOAD_DIR = "uploads/";

    @Autowired
    private ResumeRepository resumeRepository;

    @Autowired
    private AnalysisService analysisService;

    @Autowired
    private ObjectMapper objectMapper;

    @PostMapping("/upload")
    public ResponseEntity<AnalysisResponseDTO> uploadResume(
            @RequestParam("file") MultipartFile file,
            @RequestParam("name") String name,
            @RequestParam("email") String email,
            @RequestParam("phone") String phone,
            @RequestParam("jobDescription") String jobDescription) {

        if (file.isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(AnalysisResponseDTO.builder().success(false).message("File is empty").build());
        }

        String contentType = file.getContentType();
        if (contentType == null || !(contentType.equals("application/pdf") || contentType.equals("application/vnd.openxmlformats-officedocument.wordprocessingml.document"))) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(AnalysisResponseDTO.builder().success(false).message("Unsupported file type. Only PDF and DOCX are allowed.").build());
        }

        try {
            Path uploadPath = Paths.get(UPLOAD_DIR);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            String uniqueFileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path filePath = uploadPath.resolve(uniqueFileName);
            Files.write(filePath, file.getBytes());

            String resumeText = analysisService.extractText(file);
            Map<String, Object> results = analysisService.analyze(resumeText, jobDescription);

            // Extract scores
            int atsScore = getSafeInt(results, "atsScore");
            int skillMatch = getSafeInt(results, "skillMatchScore");
            int projectScore = getSafeInt(results, "projectScore");
            int experienceScore = getSafeInt(results, "experienceScore");
            int formattingScore = getSafeInt(results, "formattingScore");
            
            String targetRole = results.getOrDefault("targetRole", "Software Developer").toString();
            String summary = results.getOrDefault("summary", "").toString();
            
            List<String> skills = getSafeList(results, "skills");
            List<String> matching = getSafeList(results, "matchingSkills");
            List<String> missing = getSafeList(results, "missingKeywords");
            List<String> strengths = getSafeList(results, "strengths");
            List<String> gaps = getSafeList(results, "gaps");
            List<String> recommendations = getSafeList(results, "recommendations");

            Map<String, List<String>> categorized = (Map<String, List<String>>) results.getOrDefault("categorizedSkills", new HashMap<>());
            Map<String, Object> formatting = (Map<String, Object>) results.getOrDefault("formattingAnalysis", new HashMap<>());
            Map<String, Integer> metrics = (Map<String, Integer>) results.getOrDefault("categoryMetrics", new HashMap<>());

            // Save to DB with full persistence
            Resume resume = new Resume();
            resume.setName(name);
            resume.setEmail(email);
            resume.setPhone(phone);
            resume.setResumeUrl(filePath.toString());
            resume.setJobDescription(jobDescription);
            
            resume.setAtsScore(atsScore);
            resume.setSkillMatchScore(skillMatch);
            resume.setProjectScore(projectScore);
            resume.setExperienceScore(experienceScore);
            resume.setFormattingScore(formattingScore);
            
            resume.setTargetRole(targetRole);
            resume.setResumeSummary(summary);
            
            resume.setTopSkills(String.join(", ", skills));
            resume.setMatchedSkills(String.join(", ", matching));
            resume.setMissingKeywords(String.join(", ", missing));
            resume.setKeyStrengths(String.join("|", strengths));
            resume.setIdentifiedGaps(String.join("|", gaps));
            resume.setActionableSteps(String.join("|", recommendations));

            // Serialize complex objects
            resume.setCategoryMetricsJson(objectMapper.writeValueAsString(metrics));
            resume.setFormattingAnalysisJson(objectMapper.writeValueAsString(formatting));
            resume.setCategorizedSkillsJson(objectMapper.writeValueAsString(categorized));

            resume.setAnalyzedAt(java.time.LocalDateTime.now());
            Resume saved = resumeRepository.save(resume);

            return ResponseEntity.ok(AnalysisResponseDTO.builder()
                    .success(true)
                    .message("Neural analysis complete")
                    .resumeId(saved.getId())
                    .atsScore(atsScore)
                    .skillMatchScore(skillMatch)
                    .projectScore(projectScore)
                    .experienceScore(experienceScore)
                    .formattingScore(formattingScore)
                    .targetRole(targetRole)
                    .summary(summary)
                    .skills(skills)
                    .matchingSkills(matching)
                    .missingKeywords(missing)
                    .strengths(strengths)
                    .gaps(gaps)
                    .recommendations(recommendations)
                    .categorizedSkills(categorized)
                    .formattingAnalysis(formatting)
                    .categoryMetrics(metrics)
                    .analyzedAt(saved.getAnalyzedAt())
                    .build());

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(AnalysisResponseDTO.builder().success(false).message("System Error: " + e.getMessage()).build());
        }
    }

    @GetMapping("/history")
    public ResponseEntity<?> getHistory(@RequestParam("email") String email) {
        try {
            List<Resume> history = resumeRepository.findByEmailOrderByAnalyzedAtDesc(email);
            List<AnalysisResponseDTO> detailedHistory = history.stream().map(this::convertToDTO).collect(Collectors.toList());
            return ResponseEntity.ok(detailedHistory);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("error", e.getMessage()));
        }
    }

    private AnalysisResponseDTO convertToDTO(Resume r) {
        try {
            return AnalysisResponseDTO.builder()
                    .success(true)
                    .resumeId(r.getId())
                    .atsScore(r.getAtsScore())
                    .skillMatchScore(r.getSkillMatchScore() != null ? r.getSkillMatchScore() : 0)
                    .projectScore(r.getProjectScore() != null ? r.getProjectScore() : 0)
                    .experienceScore(r.getExperienceScore() != null ? r.getExperienceScore() : 0)
                    .formattingScore(r.getFormattingScore() != null ? r.getFormattingScore() : 0)
                    .targetRole(r.getTargetRole())
                    .summary(r.getResumeSummary())
                    .skills(parseList(r.getTopSkills(), ", "))
                    .matchingSkills(parseList(r.getMatchedSkills(), ", "))
                    .missingKeywords(parseList(r.getMissingKeywords(), ", "))
                    .strengths(parseList(r.getKeyStrengths(), "\\|"))
                    .gaps(parseList(r.getIdentifiedGaps(), "\\|"))
                    .recommendations(parseList(r.getActionableSteps(), "\\|"))
                    .categoryMetrics(objectMapper.readValue(r.getCategoryMetricsJson(), new TypeReference<Map<String, Integer>>() {}))
                    .formattingAnalysis(objectMapper.readValue(r.getFormattingAnalysisJson(), new TypeReference<Map<String, Object>>() {}))
                    .categorizedSkills(objectMapper.readValue(r.getCategorizedSkillsJson(), new TypeReference<Map<String, List<String>>>() {}))
                    .analyzedAt(r.getAnalyzedAt())
                    .build();
        } catch (Exception e) {
            // Return partial DTO if JSON parsing fails for old records
            return AnalysisResponseDTO.builder()
                    .resumeId(r.getId())
                    .atsScore(r.getAtsScore())
                    .targetRole(r.getTargetRole())
                    .build();
        }
    }

    private List<String> parseList(String s, String sep) {
        if (s == null || s.isEmpty()) return new ArrayList<>();
        return Arrays.asList(s.split(sep));
    }

    private int getSafeInt(Map<String, Object> map, String key) {
        Object val = map.get(key);
        if (val instanceof Number) return ((Number) val).intValue();
        try { return Integer.parseInt(val.toString()); } catch (Exception e) { return 0; }
    }

    private List<String> getSafeList(Map<String, Object> map, String key) {
        Object val = map.get(key);
        if (val instanceof List) return (List<String>) val;
        return new ArrayList<>();
    }
}
