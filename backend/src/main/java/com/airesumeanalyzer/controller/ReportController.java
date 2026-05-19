package com.airesumeanalyzer.controller;

import com.airesumeanalyzer.model.Resume;
import com.airesumeanalyzer.repository.ResumeRepository;
import com.airesumeanalyzer.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:5173")
public class ReportController {

    @Autowired
    private ReportService reportService;

    @Autowired
    private ResumeRepository resumeRepository;

    @GetMapping("/{resumeId}/download")
    public ResponseEntity<byte[]> downloadReport(@PathVariable Long resumeId) {
        Optional<Resume> resumeOpt = resumeRepository.findById(resumeId);
        if (resumeOpt.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        Resume resume = resumeOpt.get();
        byte[] pdfBytes = reportService.generatePdfReport(resume);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDisposition(
            ContentDisposition.attachment()
                .filename("resume-analysis-report-" + resumeId + ".pdf")
                .build()
        );

        return new ResponseEntity<>(pdfBytes, headers, HttpStatus.OK);
    }
}
