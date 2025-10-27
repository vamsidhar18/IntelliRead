package com.intelliread.recommendation.repository;

import com.intelliread.recommendation.entity.Recommendation;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RecommendationRepository extends JpaRepository<Recommendation, Long> {
    
    List<Recommendation> findByUserId(Long userId);
    
    List<Recommendation> findByUserIdOrderByConfidenceScoreDesc(Long userId, Pageable pageable);
    
    List<Recommendation> findByType(Recommendation.RecommendationType type, Pageable pageable);
    
    @Query("SELECT r FROM Recommendation r WHERE r.userId = :userId AND r.isClicked = true")
    List<Recommendation> findClickedRecommendationsByUser(@Param("userId") Long userId);
    
    @Query("SELECT r FROM Recommendation r WHERE r.userId = :userId AND r.isPurchased = true")
    List<Recommendation> findPurchasedRecommendationsByUser(@Param("userId") Long userId);
    
    @Query("SELECT AVG(r.confidenceScore) FROM Recommendation r WHERE r.userId = :userId")
    Double getAverageConfidenceScoreForUser(@Param("userId") Long userId);
    
    @Query("SELECT COUNT(r) FROM Recommendation r WHERE r.isClicked = true")
    Long getTotalClickedRecommendations();
    
    @Query("SELECT COUNT(r) FROM Recommendation r WHERE r.isPurchased = true")
    Long getTotalPurchasedRecommendations();
}