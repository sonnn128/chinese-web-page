package com.sonnguyen.base.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sonnguyen.base.exception.CommonException;
import com.sonnguyen.base.model.LearningProgress;
import com.sonnguyen.base.model.User;
import com.sonnguyen.base.payload.request.LearningProgressPayload;
import com.sonnguyen.base.repository.LearningProgressRepository;
import com.sonnguyen.base.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class LearningProgressService {
    private final LearningProgressRepository learningProgressRepository;
    private final UserRepository userRepository;
    private final ObjectMapper objectMapper;

    @Transactional(readOnly = true)
    public LearningProgressPayload getProgress(String username) {
        User user = requireUser(username);
        return learningProgressRepository.findByUser_Id(user.getId())
                .map(this::deserialize)
                .orElse(null);
    }

    @Transactional
    public LearningProgressPayload saveProgress(String username, LearningProgressPayload payload) {
        User user = requireUser(username);
        LearningProgress progress = learningProgressRepository.findByUser_Id(user.getId())
                .orElseGet(LearningProgress::new);
        progress.setUser(user);
        progress.setProgressJson(serialize(payload));
        learningProgressRepository.save(progress);
        return payload;
    }

    private User requireUser(String username) {
        User user = userRepository.findByUsername(username);
        if (user == null) {
            throw new CommonException("Authenticated user was not found", HttpStatus.NOT_FOUND);
        }
        return user;
    }

    private String serialize(LearningProgressPayload payload) {
        try {
            return objectMapper.writeValueAsString(payload);
        } catch (JsonProcessingException exception) {
            throw new IllegalStateException("Unable to serialize learning progress", exception);
        }
    }

    private LearningProgressPayload deserialize(LearningProgress progress) {
        try {
            return objectMapper.readValue(progress.getProgressJson(), LearningProgressPayload.class);
        } catch (JsonProcessingException exception) {
            throw new IllegalStateException("Stored learning progress is invalid", exception);
        }
    }
}
