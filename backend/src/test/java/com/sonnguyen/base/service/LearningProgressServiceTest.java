package com.sonnguyen.base.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.sonnguyen.base.model.CustomUserDetails;
import com.sonnguyen.base.model.LearningProgress;
import com.sonnguyen.base.model.User;
import com.sonnguyen.base.payload.request.LearningProgressPayload;
import com.sonnguyen.base.repository.LearningProgressRepository;
import com.sonnguyen.base.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class LearningProgressServiceTest {
    @Mock
    private LearningProgressRepository learningProgressRepository;

    @Mock
    private UserRepository userRepository;

    private LearningProgressService learningProgressService;

    @BeforeEach
    void setUp() {
        learningProgressService = new LearningProgressService(
                learningProgressRepository,
                userRepository,
                new ObjectMapper()
        );
    }

    @Test
    void savesProgressUnderTheAuthenticatedUsersAccount() throws Exception {
        User user = new User();
        user.setId("learner-1");
        user.setUsername("alice");
        when(userRepository.findByUsername("alice")).thenReturn(user);
        when(learningProgressRepository.findByUser_Id("learner-1")).thenReturn(Optional.empty());
        when(learningProgressRepository.save(any(LearningProgress.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        LearningProgressPayload payload = new LearningProgressPayload();
        payload.getLessons().put("1", 25);
        payload.getLearned().add("h1-nihao");

        learningProgressService.saveProgress("alice", payload);

        ArgumentCaptor<LearningProgress> captor = ArgumentCaptor.forClass(LearningProgress.class);
        verify(learningProgressRepository).save(captor.capture());
        assertEquals("learner-1", captor.getValue().getUser().getId());
        assertEquals(25, new ObjectMapper()
                .readTree(captor.getValue().getProgressJson())
                .get("lessons").get("1").asInt());
    }

    @Test
    void allowsNewAccountsWithoutAssignedRolesToAuthenticate() {
        User user = new User();
        user.setUsername("alice");

        assertTrue(new CustomUserDetails(user).getAuthorities().isEmpty());
    }
}
