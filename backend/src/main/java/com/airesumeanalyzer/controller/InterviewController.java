package com.airesumeanalyzer.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.airesumeanalyzer.interview.InterviewAnswer;
import com.airesumeanalyzer.interview.InterviewAnswerRepository;
import com.airesumeanalyzer.interview.InterviewQuestion;
import com.airesumeanalyzer.interview.InterviewQuestionRepository;
import com.airesumeanalyzer.model.Resume;
import com.airesumeanalyzer.repository.ResumeRepository;
import com.airesumeanalyzer.service.interview.InterviewFeedbackService;
import com.airesumeanalyzer.service.interview.InterviewQuestionService;

@RestController
@RequestMapping("/api/interview")
@CrossOrigin(origins = "http://localhost:5173")
public class InterviewController {

    @Autowired
    private InterviewQuestionService questionService;

    @Autowired
    private InterviewFeedbackService feedbackService;

    @Autowired
    private InterviewQuestionRepository questionRepository;

    @Autowired
    private InterviewAnswerRepository answerRepository;

    @Autowired
    private ResumeRepository resumeRepository;

    @GetMapping("/{resumeId}/questions")
    public Map<String, Object> getQuestions(@PathVariable Long resumeId) {
        List<InterviewQuestion> questions = questionService.generateQuestions(resumeId);
        Optional<Resume> resumeOpt = resumeRepository.findById(resumeId);
        
        String role = "Software Developer";
        String difficulty = "Fresher";
        if (resumeOpt.isPresent()) {
            Resume resume = resumeOpt.get();
            if (resume.getTargetRole() != null && !resume.getTargetRole().isEmpty()) {
                role = resume.getTargetRole();
            }
            int atsScore = resume.getAtsScore() != null ? resume.getAtsScore() : 70;
            if (atsScore >= 85) {
                difficulty = "Lead / Senior";
            } else if (atsScore >= 65) {
                difficulty = "Mid-Level";
            }
        }

        Map<String, Object> response = new HashMap<>();
        response.put("resumeId", resumeId);
        response.put("targetRole", role);
        response.put("difficulty", difficulty);
        response.put("questions", questions);
        return response;
    }

    @PostMapping("/feedback")
    public Map<String, Object> getFeedback(@RequestBody Map<String, Object> payload) {
        Long resumeId = Long.valueOf(payload.get("resumeId").toString());
        Long questionId = Long.valueOf(payload.get("questionId").toString());
        String answer = payload.get("answer").toString();
        
        List<String> expectedKeywords = (List<String>) payload.get("expectedKeywords");
        Map<String, Object> feedback = feedbackService.generateFeedback(answer, expectedKeywords);
        
        InterviewAnswer ans = new InterviewAnswer();
        ans.setResumeId(resumeId);
        ans.setQuestionId(questionId);
        ans.setUserAnswer(answer);
        ans.setScore((int) feedback.get("score"));
        ans.setFeedback(feedback.get("feedback").toString());
        ans.setCreatedAt(java.time.LocalDateTime.now());
        answerRepository.save(ans);
        
        return feedback;
    }
}
