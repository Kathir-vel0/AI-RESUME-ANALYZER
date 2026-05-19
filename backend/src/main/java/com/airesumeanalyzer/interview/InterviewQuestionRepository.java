package com.airesumeanalyzer.interview;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface InterviewQuestionRepository extends JpaRepository<InterviewQuestion, Long> {
    List<InterviewQuestion> findByResumeId(Long resumeId);
}
