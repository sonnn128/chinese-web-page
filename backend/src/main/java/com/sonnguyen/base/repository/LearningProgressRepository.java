package com.sonnguyen.base.repository;

import com.sonnguyen.base.model.LearningProgress;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface LearningProgressRepository extends JpaRepository<LearningProgress, String> {
    Optional<LearningProgress> findByUser_Id(String userId);
}
