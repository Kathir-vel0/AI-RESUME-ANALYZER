package com.airesumeanalyzer.service;

import com.airesumeanalyzer.model.Resume;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;
import java.io.ByteArrayOutputStream;
import java.awt.Color;

@Service
public class ReportService {

    public byte[] generatePdfReport(Resume resume) {
        Document document = new Document(PageSize.A4, 50, 50, 50, 50);
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        
        try {
            PdfWriter.getInstance(document, out);
            document.open();
            
            // Set up clean Helvetica fonts
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 22, Color.DARK_GRAY);
            Font subtitleFont = FontFactory.getFont(FontFactory.HELVETICA, 10, Color.GRAY);
            Font sectionTitleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 13, new Color(0, 120, 150));
            Font boldFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9.5f, Color.BLACK);
            Font regularFont = FontFactory.getFont(FontFactory.HELVETICA, 9.5f, Color.DARK_GRAY);
            Font scoreFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 42, new Color(0, 120, 150));

            // Title
            Paragraph title = new Paragraph("AI RESUME DIAGNOSTICS REPORT", titleFont);
            title.setAlignment(Element.ALIGN_CENTER);
            title.setSpacingAfter(5);
            document.add(title);

            // Subtitle
            Paragraph subtitle = new Paragraph("Neural ATS Matching Summary Sequence", subtitleFont);
            subtitle.setAlignment(Element.ALIGN_CENTER);
            subtitle.setSpacingAfter(20);
            document.add(subtitle);

            // Divider Line
            Paragraph divider = new Paragraph("__________________________________________________________________", subtitleFont);
            divider.setAlignment(Element.ALIGN_CENTER);
            divider.setSpacingAfter(20);
            document.add(divider);

            // Metadata Row
            Paragraph metadata = new Paragraph();
            metadata.add(new Chunk("Candidate: ", boldFont));
            metadata.add(new Chunk((resume.getName() != null && !resume.getName().isEmpty()) ? resume.getName() : "N/A", regularFont));
            metadata.add(new Chunk("   |   Email: ", boldFont));
            metadata.add(new Chunk((resume.getEmail() != null && !resume.getEmail().isEmpty()) ? resume.getEmail() : "N/A", regularFont));
            metadata.add(new Chunk("   |   Target Role: ", boldFont));
            metadata.add(new Chunk((resume.getTargetRole() != null && !resume.getTargetRole().isEmpty()) ? resume.getTargetRole() : "N/A", regularFont));
            metadata.setAlignment(Element.ALIGN_CENTER);
            metadata.setSpacingAfter(25);
            document.add(metadata);

            // Metrics Table
            Table scoreTable = new Table(2);
            scoreTable.setBorderWidth(1);
            scoreTable.setBorderColor(new Color(230, 230, 230));
            scoreTable.setPadding(12);
            scoreTable.setWidth(100);
            scoreTable.setCellsFitPage(true);

            Cell scoreCell = new Cell();
            scoreCell.setHorizontalAlignment(Element.ALIGN_CENTER);
            scoreCell.setVerticalAlignment(Element.ALIGN_MIDDLE);
            scoreCell.setBackgroundColor(new Color(245, 250, 252));
            
            Paragraph scoreLabel = new Paragraph("ATS SCORE", boldFont);
            scoreLabel.setAlignment(Element.ALIGN_CENTER);
            Paragraph scoreVal = new Paragraph(String.valueOf(resume.getAtsScore() != null ? resume.getAtsScore() : 0), scoreFont);
            scoreVal.setAlignment(Element.ALIGN_CENTER);
            scoreCell.add(scoreLabel);
            scoreCell.add(scoreVal);
            scoreTable.addCell(scoreCell);

            Cell metricsCell = new Cell();
            metricsCell.setVerticalAlignment(Element.ALIGN_MIDDLE);
            
            Paragraph m1 = new Paragraph();
            m1.add(new Chunk("Skill Match: ", boldFont));
            m1.add(new Chunk((resume.getSkillMatchScore() != null ? resume.getSkillMatchScore() : 0) + "/100\n", regularFont));
            
            Paragraph m2 = new Paragraph();
            m2.add(new Chunk("Experience Fit: ", boldFont));
            m2.add(new Chunk((resume.getExperienceScore() != null ? resume.getExperienceScore() : 0) + "/100\n", regularFont));
            
            Paragraph m3 = new Paragraph();
            m3.add(new Chunk("Formatting Score: ", boldFont));
            m3.add(new Chunk((resume.getFormattingScore() != null ? resume.getFormattingScore() : 0) + "/100\n", regularFont));
            
            Paragraph m4 = new Paragraph();
            m4.add(new Chunk("Recruiter Impression: ", boldFont));
            m4.add(new Chunk((resume.getRecruiterImpressionScore() != null ? resume.getRecruiterImpressionScore() : 0) + "/100\n", regularFont));
            
            metricsCell.add(m1);
            metricsCell.add(m2);
            metricsCell.add(m3);
            metricsCell.add(m4);
            scoreTable.addCell(metricsCell);
            
            document.add(scoreTable);

            // Spacing
            Paragraph spacer = new Paragraph(" ");
            spacer.setSpacingAfter(10);
            document.add(spacer);

            // 1. Executive Summary
            Paragraph summaryTitle = new Paragraph("1. Executive Summary", sectionTitleFont);
            summaryTitle.setSpacingBefore(15);
            summaryTitle.setSpacingAfter(6);
            document.add(summaryTitle);
            
            Paragraph summaryText = new Paragraph(resume.getResumeSummary() != null ? resume.getResumeSummary() : "No summary available.", regularFont);
            summaryText.setSpacingAfter(15);
            document.add(summaryText);

            // 2. Technical Skills & Keywords
            Paragraph skillsTitle = new Paragraph("2. Technical Skills & Keywords", sectionTitleFont);
            skillsTitle.setSpacingBefore(15);
            skillsTitle.setSpacingAfter(6);
            document.add(skillsTitle);

            Paragraph skillsText = new Paragraph();
            skillsText.add(new Chunk("Top Listed Skills: ", boldFont));
            skillsText.add(new Chunk((resume.getTopSkills() != null && !resume.getTopSkills().isEmpty()) ? resume.getTopSkills() : "None detected", regularFont));
            skillsText.add(new Chunk("\nMatched Job Description Skills: ", boldFont));
            skillsText.add(new Chunk((resume.getMatchedSkills() != null && !resume.getMatchedSkills().isEmpty()) ? resume.getMatchedSkills() : "None matched", regularFont));
            skillsText.add(new Chunk("\nMissing Job Description Keywords: ", boldFont));
            skillsText.add(new Chunk((resume.getMissingKeywords() != null && !resume.getMissingKeywords().isEmpty()) ? resume.getMissingKeywords() : "None missing", regularFont));
            skillsText.setSpacingAfter(15);
            document.add(skillsText);

            // 3. Performance Analysis
            Paragraph strengthsTitle = new Paragraph("3. Performance Gaps & Strengths", sectionTitleFont);
            strengthsTitle.setSpacingBefore(15);
            strengthsTitle.setSpacingAfter(6);
            document.add(strengthsTitle);

            Paragraph strengthsText = new Paragraph();
            strengthsText.add(new Chunk("Key Strengths:\n", boldFont));
            strengthsText.add(new Chunk((resume.getKeyStrengths() != null && !resume.getKeyStrengths().isEmpty()) ? resume.getKeyStrengths() : "None detected.", regularFont));
            strengthsText.add(new Chunk("\n\nIdentified Gaps:\n", boldFont));
            strengthsText.add(new Chunk((resume.getIdentifiedGaps() != null && !resume.getIdentifiedGaps().isEmpty()) ? resume.getIdentifiedGaps() : "None detected.", regularFont));
            strengthsText.setSpacingAfter(15);
            document.add(strengthsText);

            // 4. Actionable Steps & Recommendations
            Paragraph recsTitle = new Paragraph("4. Actionable Steps & Recommendations", sectionTitleFont);
            recsTitle.setSpacingBefore(15);
            recsTitle.setSpacingAfter(6);
            document.add(recsTitle);

            Paragraph recsText = new Paragraph(resume.getActionableSteps() != null ? resume.getActionableSteps() : "No recommendations available.", regularFont);
            recsText.setSpacingAfter(15);
            document.add(recsText);

            document.close();
        } catch (Exception e) {
            e.printStackTrace();
        }

        return out.toByteArray();
    }
}
