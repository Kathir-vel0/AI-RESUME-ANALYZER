package com.airesumeanalyzer.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    public GeminiService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
        this.objectMapper = new ObjectMapper();
    }

    public String enhanceAnalysis(String instructions, String resumeText) throws Exception {
        String prompt = "You are an expert ATS (Applicant Tracking System) and Career Coach.\n" +
                instructions + "\n\n" +
                "Respond ONLY with a 2-sentence professional executive summary followed by a blank line, then 3 bullet points with advanced actionable recommendations.\n"
                +
                "Do NOT use markdown headers or JSON formatting. Just plain text.\n" +
                "Resume Text snippet:\n" +
                (resumeText.length() > 2000 ? resumeText.substring(0, 2000) : resumeText);

        Map<String, Object> textMap = new HashMap<>();
        textMap.put("text", prompt);

        Map<String, Object> partMap = new HashMap<>();
        partMap.put("parts", new Object[] { textMap });

        Map<String, Object> generationConfig = new HashMap<>();
        // generationConfig.put("responseMimeType", "text/plain");

        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("contents", new Object[] { partMap });
        requestBody.put("generationConfig", generationConfig);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

        String finalUrl = apiUrl + "?key=" + apiKey;

        int maxRetries = 2;
        int delayMs = 1500;

        for (int i = 0; i < maxRetries; i++) {
            try {
                System.out.println("Calling Gemini API for enhancement (Attempt " + (i + 1) + ")");

                ResponseEntity<String> response = restTemplate.exchange(
                        finalUrl,
                        HttpMethod.POST,
                        entity,
                        String.class);

                JsonNode root = objectMapper.readTree(response.getBody());
                JsonNode candidates = root.path("candidates");
                if (candidates.isEmpty()) {
                    throw new Exception("Gemini returned empty candidates.");
                }

                return candidates
                        .get(0)
                        .path("content")
                        .path("parts")
                        .get(0)
                        .path("text")
                        .asText();

            } catch (HttpClientErrorException e) {
                if (e.getStatusCode().value() == 429) {
                    System.err.println("Gemini API Quota Exceeded (429). Retrying in " + delayMs + "ms...");
                    if (i == maxRetries - 1) {
                        throw new Exception("Gemini quota exceeded.");
                    }
                    Thread.sleep(delayMs);
                    delayMs *= 2;
                } else {
                    throw new Exception("Gemini API Error: " + e.getStatusCode());
                }
            } catch (Exception e) {
                System.err.println("Gemini API Error: " + e.getMessage());
                if (i == maxRetries - 1) {
                    throw new Exception("Failed to get response from Gemini API.");
                }
                Thread.sleep(delayMs);
                delayMs *= 2;
            }
        }
        throw new Exception("Gemini API failed.");
    }
}