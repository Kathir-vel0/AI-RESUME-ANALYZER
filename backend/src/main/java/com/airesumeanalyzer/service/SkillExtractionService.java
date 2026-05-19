package com.airesumeanalyzer.service;

import org.springframework.stereotype.Service;

import java.util.*;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
public class SkillExtractionService {

    private static final Map<String, List<String>> SKILL_DICTIONARY = new HashMap<>();
    private static final Map<String, String> SKILL_ALIASES = new HashMap<>();

    static {
        // 1. Separate technologies by expertise domain (Do NOT mix categories)
        SKILL_DICTIONARY.put("Frontend", Arrays.asList(
                "React", "ReactJS", "Angular", "Vue.js", "Vue", "Next.js", "NextJS", "HTML", "HTML5", "CSS", "CSS3",
                "JavaScript", "JS", "TypeScript", "TS", "Tailwind", "Bootstrap", "Redux", "Sass", "Less"));
        SKILL_DICTIONARY.put("Backend", Arrays.asList(
                "Java", "Spring Boot", "SpringBoot", "Spring", "Node.js", "NodeJS", "Express.js", "Express", "Python",
                "Django", "Flask", "Go", "Golang", "C#", ".NET", "Microservices", "Hibernate", "MVC"));
        SKILL_DICTIONARY.put("Database", Arrays.asList(
                "MySQL", "PostgreSQL", "Postgres", "MongoDB", "Mongo", "Redis", "Oracle", "SQL Server", "SQLite",
                "Firebase", "DynamoDB", "Cassandra", "SQL"));
        SKILL_DICTIONARY.put("Version Control", Arrays.asList(
                "Git", "GitHub", "GitLab", "Bitbucket", "SVN"));
        SKILL_DICTIONARY.put("Deployment Platforms", Arrays.asList(
                "Vercel", "Netlify", "Railway", "Heroku"));
        SKILL_DICTIONARY.put("DevOps & Cloud", Arrays.asList(
                "AWS", "Azure", "GCP", "Google Cloud", "Docker", "Kubernetes", "K8s", "Jenkins", "Terraform", "Ansible",
                "CI/CD", "Linux"));
        SKILL_DICTIONARY.put("Testing", Arrays.asList(
                "Selenium", "JUnit", "TestNG", "Cucumber", "Cypress", "Appium", "Manual Testing", "Automation Testing",
                "Unit Testing", "TDD", "BDD", "STLC", "SDLC", "QA", "Quality Assurance"));
        SKILL_DICTIONARY.put("Soft Skills", Arrays.asList(
                "Communication", "Leadership", "Teamwork", "Problem Solving", "Agile", "Scrum", "Management",
                "Collaborated", "Worked with team", "Team coordination", "Debugging", "Troubleshooting", "Bug fixing",
                "Maintenance", "Frontend-backend integration"));
        SKILL_DICTIONARY.put("API & Integration", Arrays.asList(
                "REST API", "REST APIs", "RESTful API", "RESTful APIs", "API Integration", "REST Services", "GraphQL",
                "SOAP", "Swagger"));
        SKILL_DICTIONARY.put("Tools & IDEs", Arrays.asList(
                "VS Code", "IntelliJ", "Eclipse", "Jira", "Confluence", "Trello", "Webpack", "Babel", "npm", "yarn",
                "Postman"));
        SKILL_DICTIONARY.put("CMS / WordPress", Arrays.asList(
                "WordPress", "Shopify", "Magento", "Drupal", "Joomla", "Contentful", "Strapi"));

        // Semantic Mapping (Synonyms)
        SKILL_ALIASES.put("reactjs", "React");
        SKILL_ALIASES.put("react.js", "React");
        SKILL_ALIASES.put("nextjs", "Next.js");
        SKILL_ALIASES.put("js", "JavaScript");
        SKILL_ALIASES.put("ts", "TypeScript");
        SKILL_ALIASES.put("html5", "HTML");
        SKILL_ALIASES.put("css3", "CSS");
        SKILL_ALIASES.put("springboot", "Spring Boot");
        SKILL_ALIASES.put("node", "Node.js");
        SKILL_ALIASES.put("nodejs", "Node.js");
        SKILL_ALIASES.put("expressjs", "Express.js");
        SKILL_ALIASES.put("postgres", "PostgreSQL");
        SKILL_ALIASES.put("mongo", "MongoDB");
        SKILL_ALIASES.put("k8s", "Kubernetes");
        SKILL_ALIASES.put("gcp", "Google Cloud");
        SKILL_ALIASES.put("manual qa", "Manual Testing");
        SKILL_ALIASES.put("automation qa", "Automation Testing");
        SKILL_ALIASES.put("testing", "QA");

        // Advanced semantic normalization aliases
        SKILL_ALIASES.put("rest apis", "REST API");
        SKILL_ALIASES.put("restful api", "REST API");
        SKILL_ALIASES.put("restful apis", "REST API");
        SKILL_ALIASES.put("api integration", "REST API");
        SKILL_ALIASES.put("rest services", "REST API");

        SKILL_ALIASES.put("collaborated", "Teamwork");
        SKILL_ALIASES.put("worked with team", "Teamwork");
        SKILL_ALIASES.put("team coordination", "Teamwork");
        SKILL_ALIASES.put("frontend-backend integration", "Communication");

        SKILL_ALIASES.put("debugging", "Problem Solving");
        SKILL_ALIASES.put("troubleshooting", "Problem Solving");
        SKILL_ALIASES.put("bug fixing", "Problem Solving");
        SKILL_ALIASES.put("maintenance", "Problem Solving");
    }

    public Map<String, List<String>> extractAndCategorizeSkills(String text) {
        if (text == null || text.trim().isEmpty())
            return new HashMap<>();

        Map<String, List<String>> extractedCategorized = new HashMap<>();
        Set<String> foundSkillsNormalized = new HashSet<>();

        // Normalization
        String normalizedText = text.toLowerCase().replaceAll("[^a-z0-9\\s+#\\.]", " ");

        for (Map.Entry<String, List<String>> entry : SKILL_DICTIONARY.entrySet()) {
            String category = entry.getKey();
            List<String> skills = entry.getValue();
            List<String> foundInCategory = new ArrayList<>();

            for (String skill : skills) {
                // Phrase matching with boundaries
                String skillLower = skill.toLowerCase();
                String patternString = "\\b" + Pattern.quote(skillLower) + "\\b";

                if (Pattern.compile(patternString).matcher(normalizedText).find()) {
                    // Check for alias normalization
                    String finalSkill = SKILL_ALIASES.getOrDefault(skillLower, skill);
                    if (foundSkillsNormalized.add(finalSkill.toLowerCase())) {
                        foundInCategory.add(finalSkill);
                    }
                }
            }
            if (!foundInCategory.isEmpty()) {
                extractedCategorized.put(category, foundInCategory);
            }
        }

        return extractedCategorized;
    }

    public List<String> flattenSkills(Map<String, List<String>> categorizedSkills) {
        if (categorizedSkills == null)
            return new ArrayList<>();
        return categorizedSkills.values().stream()
                .filter(list -> list != null)
                .flatMap(List::stream)
                .filter(skill -> skill != null)
                .distinct()
                .collect(Collectors.toList());
    }

    public Map<String, Integer> calculateCategoryMatch(Map<String, List<String>> resumeSkills,
            Map<String, List<String>> jdSkills) {
        Map<String, Integer> categoryMetrics = new HashMap<>();

        Map<String, List<String>> safeResumeSkills = resumeSkills != null ? resumeSkills : new HashMap<>();
        Map<String, List<String>> safeJdSkills = jdSkills != null ? jdSkills : new HashMap<>();

        Set<String> allCategories = new HashSet<>(safeResumeSkills.keySet());
        allCategories.addAll(safeJdSkills.keySet());

        System.out.println("\n=== [AUDIT LOG] SEMANTIC SKILL ANALYSIS ===");
        for (String category : allCategories) {
            if (category == null)
                continue;
            List<String> skills = safeResumeSkills.getOrDefault(category, new ArrayList<>());

            if (skills == null || skills.isEmpty()) {
                categoryMetrics.put(category, 0);
                continue;
            }

            int score = calculateSemanticScore(category, skills, safeResumeSkills);
            categoryMetrics.put(category, score);
        }
        System.out.println("===========================================\n");

        return categoryMetrics;
    }

    private int calculateSemanticScore(String category, List<String> skills, Map<String, List<String>> resumeSkills) {
        if (category == null || skills == null)
            return 0;
        Map<String, List<String>> safeResumeSkills = resumeSkills != null ? resumeSkills : new HashMap<>();
        int advancedCount = 0;
        int intermediateCount = 0;
        int basicCount = 0;

        for (String skill : skills) {
            String lower = skill.toLowerCase();
            if (isAdvanced(lower)) {
                advancedCount++;
            } else if (isIntermediate(lower)) {
                intermediateCount++;
            } else {
                basicCount++;
            }
        }

        double baseScore = (advancedCount * 30) + (intermediateCount * 20) + (basicCount * 10);

        // 6. Role-aware semantic analysis
        if (category.equals("Backend") && safeResumeSkills.containsKey("Frontend")
                && safeResumeSkills.containsKey("Database")) {
            baseScore += 20; // Full Stack Developer Synergy
        }

        if (category.equals("Testing") && advancedCount == 0) {
            // QA Engineer: Postman alone should NOT imply automation expertise
            baseScore = Math.min(baseScore, 30);
        }

        if (category.equals("DevOps & Cloud")) {
            if (advancedCount == 0 && intermediateCount == 0) {
                // Minimal impact if no real DevOps tools (e.g. only Linux/basic concepts)
                baseScore = Math.min(baseScore, 15);
            } else if (advancedCount >= 1 && intermediateCount >= 1) {
                // e.g. Docker + AWS + CI/CD together = strong DevOps score
                baseScore += 20;
            }
        }

        if (category.equals("Version Control")) {
            // Git/GitHub = Version Control only
            baseScore = (basicCount + intermediateCount + advancedCount) * 45;
        }

        if (category.equals("Deployment Platforms")) {
            // Vercel = small deployment score only
            baseScore = (basicCount + intermediateCount + advancedCount) * 25;
            if (skills.size() == 1) {
                baseScore = Math.min(baseScore, 30);
            }
        }

        int finalScore = (int) Math.round(baseScore);

        // 4. Semantic Normalization & Caps (Avoid near-100% unless strong evidence
        // exists)
        if (!category.equals("Version Control") && !category.equals("Deployment Platforms")
                && !category.equals("Soft Skills")) {
            if (advancedCount == 0) {
                finalScore = Math.min(finalScore, 40); // Beginner exposure
            } else if (advancedCount == 1) {
                if (intermediateCount >= 3) {
                    finalScore = Math.min(finalScore, 75);
                } else {
                    finalScore = Math.min(finalScore, 65); // Intermediate familiarity
                }
            } else if (advancedCount == 2) {
                finalScore = Math.min(finalScore, 85); // Strong practical experience
            } else {
                finalScore = Math.min(finalScore, 92); // Near perfect only if highly experienced
            }
        } else {
            finalScore = Math.min(finalScore, 85); // Non-technical categories shouldn't falsely read 95%
        }

        // Prevent unrealistic dominance
        finalScore = Math.min(finalScore, 95);

        if (!skills.isEmpty()) {
            finalScore = Math.max(finalScore, 10);
        }

        String confidence = finalScore >= 70 ? "HIGH" : finalScore >= 40 ? "MEDIUM" : "LOW";

        // 7. Semantic debug logs
        System.out.println("Category: " + category);
        System.out.println("Detected Skills: " + skills);
        System.out.println("Semantic Confidence: " + confidence);
        System.out.println("Final Score: " + finalScore + "%");
        System.out.println("-");

        return finalScore;
    }

    private boolean isAdvanced(String skill) {
        List<String> advanced = Arrays.asList(
                "aws", "azure", "gcp", "google cloud", "kubernetes", "k8s", "terraform", "ansible",
                "react", "reactjs", "angular", "spring boot", "springboot", "node.js", "nodejs", "microservices",
                "selenium", "cypress", "appium", "automation testing", "graphql", "kafka", "rabbitmq", "rest api");
        return advanced.contains(skill);
    }

    private boolean isIntermediate(String skill) {
        List<String> intermediate = Arrays.asList(
                "docker", "jenkins", "ci/cd", "linux", "next.js", "nextjs", "vue.js", "vue",
                "java", "python", "javascript", "js", "typescript", "ts", "c#", ".net", "go", "golang",
                "mongodb", "mongo", "postgresql", "postgres", "redis", "dynamodb", "cassandra",
                "junit", "testng", "cucumber", "rest api", "restful api", "sql server", "mysql");
        return intermediate.contains(skill);
    }
}
