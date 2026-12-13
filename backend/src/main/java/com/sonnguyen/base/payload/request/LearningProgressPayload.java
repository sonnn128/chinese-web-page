package com.sonnguyen.base.payload.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
public class LearningProgressPayload {
    @NotNull
    @Size(max = 20000)
    private List<@NotNull @Size(max = 120) String> learned = new ArrayList<>();

    @PositiveOrZero
    private int streak;

    @PositiveOrZero
    private int minutes;

    @NotNull
    private Map<@Size(max = 20) String, @PositiveOrZero Integer> skills = new HashMap<>();

    @NotNull
    private Map<@Size(max = 20) String, @Min(0) @Max(100) Integer> lessons = new HashMap<>();

    @NotNull
    private Map<@Size(max = 20) String, List<@Size(max = 20) String>> lessonSkills = new HashMap<>();

    @NotNull
    @Size(max = 20000)
    private List<@Valid LearningNotePayload> notes = new ArrayList<>();

    @Size(max = 10)
    private String lastStudyDate;

    @Size(max = 10)
    private String minutesDate;
}
