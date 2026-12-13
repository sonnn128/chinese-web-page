package com.sonnguyen.base.controller;

import com.sonnguyen.base.payload.request.LearningProgressPayload;
import com.sonnguyen.base.payload.response.ApiResponse;
import com.sonnguyen.base.service.LearningProgressService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/learning/progress")
public class LearningProgressController {
    private final LearningProgressService learningProgressService;

    @GetMapping
    public ResponseEntity<ApiResponse<LearningProgressPayload>> getProgress(
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        LearningProgressPayload progress = learningProgressService.getProgress(userDetails.getUsername());
        if (progress == null) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(ApiResponse.<LearningProgressPayload>builder()
                .success(true)
                .message("Learning progress loaded")
                .data(progress)
                .build());
    }

    @PutMapping
    public ResponseEntity<ApiResponse<LearningProgressPayload>> saveProgress(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody LearningProgressPayload payload
    ) {
        LearningProgressPayload saved = learningProgressService.saveProgress(userDetails.getUsername(), payload);
        return ResponseEntity.ok(ApiResponse.<LearningProgressPayload>builder()
                .success(true)
                .message("Learning progress saved")
                .data(saved)
                .build());
    }
}
