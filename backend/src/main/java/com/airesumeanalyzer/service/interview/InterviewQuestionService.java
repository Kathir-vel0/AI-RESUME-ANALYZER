package com.airesumeanalyzer.service.interview;

import com.airesumeanalyzer.interview.InterviewQuestion;
import com.airesumeanalyzer.interview.InterviewQuestionRepository;
import com.airesumeanalyzer.model.Resume;
import com.airesumeanalyzer.repository.ResumeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class InterviewQuestionService {
    @Autowired
    private InterviewQuestionRepository questionRepository;
    @Autowired
    private ResumeRepository resumeRepository;

    public List<InterviewQuestion> generateQuestions(Long resumeId) {
        // 1. Check if we already have questions generated for this resume
        List<InterviewQuestion> existingQuestions = questionRepository.findByResumeId(resumeId);
        if (existingQuestions != null && !existingQuestions.isEmpty()) {
            return existingQuestions;
        }

        // 2. Otherwise generate new ones
        Optional<Resume> resumeOpt = resumeRepository.findById(resumeId);
        if (resumeOpt.isEmpty()) return Collections.emptyList();
        Resume resume = resumeOpt.get();
        List<InterviewQuestion> questions = new ArrayList<>();
        
        String role = resume.getTargetRole();
        List<String> skills = resume.getSkills();
        String jobDescription = resume.getJobDescription();
        List<String> missingKeywords = resume.getMissingKeywordsList();
        List<String> projects = resume.getProjects();
        
        // Generate subsets
        questions.addAll(generateTechnicalQuestions(role, skills));
        questions.addAll(generateProjectQuestions(projects));
        questions.addAll(generateJDQuestions(jobDescription));
        questions.addAll(generateGapQuestions(missingKeywords));
        
        // Ensure we have at least 5-10 fallback questions if the dynamic list is too small
        if (questions.size() < 5) {
            questions.addAll(generateFallbackQuestions(role, skills));
        }

        // Shuffle and limit to 8 questions to keep it structured and fast
        Collections.shuffle(questions);
        List<InterviewQuestion> selected = questions.stream().limit(8).collect(Collectors.toList());
        selected.forEach(q -> { q.setResumeId(resumeId); });
        
        return questionRepository.saveAll(selected);
    }

    public List<InterviewQuestion> generateTechnicalQuestions(String role, List<String> skills) {
        List<InterviewQuestion> list = new ArrayList<>();
        if (role == null) role = "Software Developer";
        String roleLower = role.toLowerCase();
        
        // Java & Spring Boot Full Stack Templates
        if (roleLower.contains("java") || roleLower.contains("spring") || roleLower.contains("backend") || containsSkill(skills, Arrays.asList("Java", "Spring", "SpringBoot"))) {
            InterviewQuestion q1 = new InterviewQuestion();
            q1.setCategory("Technical");
            q1.setQuestion("Explain Object-Oriented Programming (OOP) concepts in Java and how they improve code reusability.");
            q1.setExpectedKeywords(Arrays.asList("class", "object", "inheritance", "polymorphism", "encapsulation", "abstraction"));
            q1.setDifficulty("Easy");
            list.add(q1);

            InterviewQuestion q2 = new InterviewQuestion();
            q2.setCategory("Technical");
            q2.setQuestion("What is Exception Handling in Java? Explain the difference between Checked and Unchecked Exceptions.");
            q2.setExpectedKeywords(Arrays.asList("exception", "try", "catch", "finally", "throw", "checked", "unchecked", "RuntimeException"));
            q2.setDifficulty("Easy");
            list.add(q2);

            InterviewQuestion q3 = new InterviewQuestion();
            q3.setCategory("Technical");
            q3.setQuestion("What is the difference between an Interface and an Abstract Class in Java, and when should you use each?");
            q3.setExpectedKeywords(Arrays.asList("interface", "abstract class", "multiple inheritance", "default method", "extends", "implements"));
            q3.setDifficulty("Medium");
            list.add(q3);

            InterviewQuestion q4 = new InterviewQuestion();
            q4.setCategory("Technical");
            q4.setQuestion("What is Dependency Injection in Spring Boot, and what annotations are used to implement it?");
            q4.setExpectedKeywords(Arrays.asList("dependency injection", "IoC", "Autowired", "Component", "Service", "Bean"));
            q4.setDifficulty("Medium");
            list.add(q4);

            InterviewQuestion q5 = new InterviewQuestion();
            q5.setCategory("Technical");
            q5.setQuestion("How do you create RESTful APIs using Spring Boot? What are the key HTTP methods and annotations involved?");
            q5.setExpectedKeywords(Arrays.asList("RestController", "RequestMapping", "GetMapping", "PostMapping", "REST", "HTTP methods", "ResponseEntity"));
            q5.setDifficulty("Medium");
            list.add(q5);
        }

        // React & Frontend Web Templates
        if (roleLower.contains("react") || roleLower.contains("frontend") || roleLower.contains("javascript") || roleLower.contains("web") || containsSkill(skills, Arrays.asList("React", "JavaScript", "HTML", "CSS", "TypeScript"))) {
            InterviewQuestion q1 = new InterviewQuestion();
            q1.setCategory("Technical");
            q1.setQuestion("What is the difference between props and state in React, and how is data flow handled?");
            q1.setExpectedKeywords(Arrays.asList("props", "state", "immutable", "data flow", "unidirectional", "component"));
            q1.setDifficulty("Easy");
            list.add(q1);

            InterviewQuestion q2 = new InterviewQuestion();
            q2.setCategory("Technical");
            q2.setQuestion("Explain the useEffect hook in React. How do you handle its dependency array and cleanups?");
            q2.setExpectedKeywords(Arrays.asList("useEffect", "dependency array", "lifecycle", "cleanup", "side effects", "componentDidMount"));
            q2.setDifficulty("Medium");
            list.add(q2);

            InterviewQuestion q3 = new InterviewQuestion();
            q3.setCategory("Technical");
            q3.setQuestion("How do you perform and handle API calls (asynchronous operations) in React components?");
            q3.setExpectedKeywords(Arrays.asList("fetch", "axios", "async", "await", "promise", "state", "catch", "loading"));
            q3.setDifficulty("Medium");
            list.add(q3);
        }

        // Testing / QA Templates
        if (roleLower.contains("test") || roleLower.contains("qa") || roleLower.contains("quality") || containsSkill(skills, Arrays.asList("Selenium", "Testing", "Postman", "JUnit"))) {
            InterviewQuestion q1 = new InterviewQuestion();
            q1.setCategory("Technical");
            q1.setQuestion("Explain the Software Testing Life Cycle (STLC) and its key phases.");
            q1.setExpectedKeywords(Arrays.asList("STLC", "requirements", "test plan", "test design", "test execution", "closure", "defect"));
            q1.setDifficulty("Easy");
            list.add(q1);

            InterviewQuestion q2 = new InterviewQuestion();
            q2.setCategory("Technical");
            q2.setQuestion("What is the difference between manual testing and automated testing? When should automation be introduced?");
            q2.setExpectedKeywords(Arrays.asList("manual", "automation", "regression", "scripts", "ROI", "cost", "speed", "accuracy"));
            q2.setDifficulty("Easy");
            list.add(q2);

            InterviewQuestion q3 = new InterviewQuestion();
            q3.setCategory("Technical");
            q3.setQuestion("How do you perform REST API testing? What tools do you use, and how do you validate status codes?");
            q3.setExpectedKeywords(Arrays.asList("REST API", "Postman", "status codes", "GET", "POST", "assertions", "JSON"));
            q3.setDifficulty("Medium");
            list.add(q3);

            InterviewQuestion q4 = new InterviewQuestion();
            q4.setCategory("Technical");
            q4.setQuestion("What is Regression Testing, and how is it different from Retesting?");
            q4.setExpectedKeywords(Arrays.asList("regression", "retesting", "defect", "impact analysis", "automation", "existing functionality"));
            q4.setDifficulty("Medium");
            list.add(q4);

            InterviewQuestion q5 = new InterviewQuestion();
            q5.setCategory("Technical");
            q5.setQuestion("What is Selenium used for, and what are the main locators used to find elements on a web page?");
            q5.setExpectedKeywords(Arrays.asList("Selenium", "automation", "locators", "XPath", "CSS selector", "id", "class name", "driver"));
            q5.setDifficulty("Medium");
            list.add(q5);
        }

        // Generic Database / SQL Templates
        if (containsSkill(skills, Arrays.asList("MySQL", "SQL", "Database", "Oracle", "PostgreSQL"))) {
            InterviewQuestion q = new InterviewQuestion();
            q.setCategory("Technical");
            q.setQuestion("How do you establish a database connection in Spring Boot using MySQL, and how do you configure your datasource parameters?");
            q.setExpectedKeywords(Arrays.asList("MySQL", "Spring Boot", "JPA", "Hibernate", "datasource", "application.properties", "url", "username", "password"));
            q.setDifficulty("Medium");
            list.add(q);
        }

        return list;
    }

    public List<InterviewQuestion> generateProjectQuestions(List<String> projects) {
        List<InterviewQuestion> list = new ArrayList<>();
        if (projects == null) return list;

        List<String> validProjects = projects.stream()
            .map(String::trim)
            .filter(p -> p.length() > 25 && (p.toLowerCase().contains("develop") || p.toLowerCase().contains("built") || p.toLowerCase().contains("implement") || p.toLowerCase().contains("system") || p.toLowerCase().contains("project") || p.toLowerCase().contains("design")))
            .collect(Collectors.toList());

        if (validProjects.isEmpty()) {
            InterviewQuestion q = new InterviewQuestion();
            q.setCategory("Project-Based");
            q.setQuestion("Explain your main academic or professional project. What was its core architecture and your role in it?");
            q.setExpectedKeywords(Arrays.asList("architecture", "role", "database", "backend", "frontend", "technologies"));
            q.setDifficulty("Medium");
            list.add(q);
        } else {
            for (int i = 0; i < Math.min(validProjects.size(), 2); i++) {
                String projectSummary = validProjects.get(i);
                InterviewQuestion q = new InterviewQuestion();
                q.setCategory("Project-Based");
                q.setQuestion("In your resume, you highlighted: \"" + projectSummary + "\". Explain the primary technical challenges you faced in this implementation.");
                q.setExpectedKeywords(Arrays.asList("challenges", "solution", "architecture", "deployment", "scaling"));
                q.setDifficulty("Hard");
                list.add(q);
            }
        }
        return list;
    }

    public List<InterviewQuestion> generateJDQuestions(String jobDescription) {
        List<InterviewQuestion> list = new ArrayList<>();
        if (jobDescription == null || jobDescription.isEmpty()) return list;
        
        String jdLower = jobDescription.toLowerCase();
        if (jdLower.contains("docker") || jdLower.contains("container")) {
            InterviewQuestion q = new InterviewQuestion();
            q.setCategory("Job Description");
            q.setQuestion("The job description mentions containerization. Explain the difference between a Docker image and a Docker container, and how you deploy them.");
            q.setExpectedKeywords(Arrays.asList("Docker", "image", "container", "layer", "Dockerfile", "Kubernetes"));
            q.setDifficulty("Medium");
            list.add(q);
        }
        if (jdLower.contains("cicd") || jdLower.contains("ci/cd") || jdLower.contains("jenkins") || jdLower.contains("pipeline")) {
            InterviewQuestion q = new InterviewQuestion();
            q.setCategory("Job Description");
            q.setQuestion("Continuous Integration and Deployment are key requirements here. What is your experience with CI/CD pipelines, and how do you configure automatic build stages?");
            q.setExpectedKeywords(Arrays.asList("CI/CD", "pipeline", "Jenkins", "GitLab", "GitHub Actions", "automation", "build"));
            q.setDifficulty("Medium");
            list.add(q);
        }
        if (jdLower.contains("cloud") || jdLower.contains("aws") || jdLower.contains("azure")) {
            InterviewQuestion q = new InterviewQuestion();
            q.setCategory("Job Description");
            q.setQuestion("How do you design a secure, auto-scaling deployment pipeline on cloud platforms like AWS or Azure?");
            q.setExpectedKeywords(Arrays.asList("AWS", "Azure", "EC2", "S3", "IAM", "VPC", "scaling", "security"));
            q.setDifficulty("Hard");
            list.add(q);
        }
        if (jdLower.contains("test") || jdLower.contains("quality") || jdLower.contains("qa")) {
            InterviewQuestion q = new InterviewQuestion();
            q.setCategory("Job Description");
            q.setQuestion("The target profile outlines quality assurance goals. What is the difference between regression testing and smoke testing, and when would you perform them?");
            q.setExpectedKeywords(Arrays.asList("regression", "smoke", "testing", "stability", "deployment", "build"));
            q.setDifficulty("Easy");
            list.add(q);
        }
        return list;
    }

    public List<InterviewQuestion> generateGapQuestions(List<String> missingKeywords) {
        List<InterviewQuestion> list = new ArrayList<>();
        if (missingKeywords == null) return list;
        
        List<String> validGaps = missingKeywords.stream()
            .map(String::trim)
            .filter(g -> g.length() > 1)
            .collect(Collectors.toList());

        for (int i = 0; i < Math.min(validGaps.size(), 2); i++) {
            String gap = validGaps.get(i);
            InterviewQuestion q = new InterviewQuestion();
            q.setCategory("Gap-Based");
            q.setQuestion("Your resume does not list \"" + gap + "\", which is frequently desired for this role. How familiar are you with its core concepts or workflows?");
            q.setExpectedKeywords(Arrays.asList(gap.toLowerCase(), "workflow", "concept", "experience", "learning"));
            q.setDifficulty("Medium");
            list.add(q);
        }
        return list;
    }

    public List<InterviewQuestion> generateFallbackQuestions(String role, List<String> skills) {
        List<InterviewQuestion> list = new ArrayList<>();
        
        InterviewQuestion q1 = new InterviewQuestion();
        q1.setCategory("Behavioral");
        q1.setQuestion("Explain a situation where you had to work under a tight deadline. How did you organize your tasks and deliver quality work?");
        q1.setExpectedKeywords(Arrays.asList("deadline", "organization", "prioritization", "communication", "delivery", "quality"));
        q1.setDifficulty("Easy");
        list.add(q1);

        InterviewQuestion q2 = new InterviewQuestion();
        q2.setCategory("Behavioral");
        q2.setQuestion("What is your approach to learning new technologies or adapting when introduced to a completely unfamiliar stack?");
        q2.setExpectedKeywords(Arrays.asList("learning", "documentation", "adaptation", "curiosity", "experimentation", "mentorship"));
        q2.setDifficulty("Easy");
        list.add(q2);

        InterviewQuestion q3 = new InterviewQuestion();
        q3.setCategory("General Technical");
        q3.setQuestion("What is Git, and what branching strategies do you deploy when working in a collaborative team environment?");
        q3.setExpectedKeywords(Arrays.asList("Git", "branch", "merge", "pull request", "rebase", "conflict", "GitHub", "GitLab"));
        q3.setDifficulty("Medium");
        list.add(q3);

        return list;
    }

    private boolean containsSkill(List<String> skills, List<String> targets) {
        if (skills == null || targets == null) return false;
        for (String target : targets) {
            for (String skill : skills) {
                if (skill.toLowerCase().contains(target.toLowerCase())) {
                    return true;
                }
            }
        }
        return false;
    }
}
