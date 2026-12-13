package com.sonnguyen.base.payload.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class LearningNotePayload {
    @NotBlank
    @Size(max = 120)
    private String wordId;

    @Size(max = 2000)
    private String text;
}
