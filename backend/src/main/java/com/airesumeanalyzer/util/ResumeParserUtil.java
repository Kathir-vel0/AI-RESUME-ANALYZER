package com.airesumeanalyzer.util;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.usermodel.XWPFParagraph;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.stream.Collectors;

public class ResumeParserUtil {

    public static String extractText(MultipartFile file) throws IOException {
        String filename = file.getOriginalFilename();
        if (filename == null) {
            return "";
        }

        String rawText = "";

        if (filename.toLowerCase().endsWith(".pdf")) {
            try (PDDocument document = Loader.loadPDF(file.getBytes())) {
                PDFTextStripper stripper = new PDFTextStripper();
                stripper.setSortByPosition(true); // Preserve formatting better
                rawText = stripper.getText(document);
            }
        } else if (filename.toLowerCase().endsWith(".docx")) {
            try (XWPFDocument document = new XWPFDocument(file.getInputStream())) {
                rawText = document.getParagraphs()
                        .stream()
                        .map(XWPFParagraph::getText)
                        .collect(Collectors.joining("\n"));
            }
        }

        return cleanText(rawText);
    }

    public static String cleanText(String text) {
        if (text == null) return "";
        // Remove non-printable characters and extra whitespace
        text = text.replaceAll("[\\p{C}&&[^\\r\\n\\t]]", "");
        // Condense multiple spaces into one but preserve newlines
        text = text.replaceAll(" +", " ").trim();
        // Remove multiple empty lines
        text = text.replaceAll("(?m)^[ \t]*\r?\n", "\n");
        return text;
    }
}
