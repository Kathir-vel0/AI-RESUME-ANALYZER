package com.airesumeanalyzer.exception;

import com.airesumeanalyzer.dto.AnalysisResponseDTO;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.multipart.MaxUploadSizeExceededException;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MaxUploadSizeExceededException.class)
    public ResponseEntity<AnalysisResponseDTO> handleMaxSizeException(MaxUploadSizeExceededException exc) {
        return ResponseEntity.status(HttpStatus.PAYLOAD_TOO_LARGE)
                .body(AnalysisResponseDTO.builder()
                        .success(false)
                        .message("File is too large! Maximum allowed size is 10MB.")
                        .build());
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<AnalysisResponseDTO> handleGlobalException(Exception exc) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(AnalysisResponseDTO.builder()
                        .success(false)
                        .message("An unexpected error occurred: " + exc.getMessage())
                        .build());
    }
}
