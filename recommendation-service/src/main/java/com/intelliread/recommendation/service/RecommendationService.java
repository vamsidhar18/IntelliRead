package com.intelliread.recommendation.service;

import com.intelliread.recommendation.entity.Recommendation;
import com.intelliread.recommendation.repository.RecommendationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Random;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class RecommendationService {
    
    private final RecommendationRepository recommendationRepository;
    private final Random random = new Random();
    
    @Cacheable(value = "recommendations", key = "#userId")
    public List<Recommendation> getRecommendationsForUser(Long userId, int limit) {
        log.info("Generating recommendations for user: {}", userId);
        
        // In a real implementation, this would use ML algorithms
        // For demo purposes, we'll generate mock recommendations
        return generateMockRecommendations(userId, limit);
    }
    
    public Page<Recommendation> getAllRecommendations(Pageable pageable) {
        return recommendationRepository.findAll(pageable);
    }
    
    public List<Recommendation> getRecommendationsByType(Recommendation.RecommendationType type, Pageable pageable) {
        return recommendationRepository.findByType(type, pageable);
    }
    
    public Recommendation save(Recommendation recommendation) {
        return recommendationRepository.save(recommendation);
    }
    
    public void markAsClicked(Long recommendationId) {
        recommendationRepository.findById(recommendationId).ifPresent(rec -> {
            rec.setIsClicked(true);
            recommendationRepository.save(rec);
        });
    }
    
    public void markAsPurchased(Long recommendationId) {
        recommendationRepository.findById(recommendationId).ifPresent(rec -> {
            rec.setIsPurchased(true);
            recommendationRepository.save(rec);
        });
    }
    
    public Double getClickThroughRate(Long userId) {
        List<Recommendation> userRecs = recommendationRepository.findByUserId(userId);
        if (userRecs.isEmpty()) return 0.0;
        
        long clickedCount = userRecs.stream().mapToLong(rec -> rec.getIsClicked() ? 1 : 0).sum();
        return (double) clickedCount / userRecs.size() * 100;
    }
    
    public Double getConversionRate(Long userId) {
        List<Recommendation> userRecs = recommendationRepository.findByUserId(userId);
        if (userRecs.isEmpty()) return 0.0;
        
        long purchasedCount = userRecs.stream().mapToLong(rec -> rec.getIsPurchased() ? 1 : 0).sum();
        return (double) purchasedCount / userRecs.size() * 100;
    }
    
    private List<Recommendation> generateMockRecommendations(Long userId, int limit) {
        // Mock recommendation generation for demo
        List<Recommendation> recommendations = new java.util.ArrayList<>();
        
        String[] reasons = {
            "Based on your reading history",
            "Popular in your preferred genre",
            "Recommended by similar readers",
            "Trending this week",
            "From your favorite author",
            "High-rated in your genre"
        };
        
        Recommendation.RecommendationType[] types = Recommendation.RecommendationType.values();
        
        for (int i = 0; i < limit; i++) {
            Recommendation rec = new Recommendation();
            rec.setUserId(userId);
            rec.setBookId((long) (random.nextInt(1000) + 1)); // Mock book IDs
            rec.setConfidenceScore(0.7 + (random.nextDouble() * 0.3)); // 0.7-1.0
            rec.setType(types[random.nextInt(types.length)]);
            rec.setReason(reasons[random.nextInt(reasons.length)]);
            rec.setIsClicked(random.nextBoolean());
            rec.setIsPurchased(random.nextBoolean() && rec.getIsClicked());
            
            recommendations.add(save(rec));
        }
        
        return recommendations;
    }
}