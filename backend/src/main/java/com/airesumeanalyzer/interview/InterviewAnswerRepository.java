package com.airesumeanalyzer.interview;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface InterviewAnswerRepository extends JpaRepository<InterviewAnswer, Long> {
    List<InterviewAnswer> findByResumeId(Long resumeId);
}
