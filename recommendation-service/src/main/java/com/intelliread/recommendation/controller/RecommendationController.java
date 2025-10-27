package com.intelliread.recommendation.controller;

import com.intelliread.recommendation.entity.Recommendation;
import com.intelliread.recommendation.service.RecommendationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class RecommendationController {
    
    private final RecommendationService recommendationService;
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Recommendation>> getRecommendationsForUser(
            @PathVariable Long userId,
            @RequestParam(defaultValue = "10") int limit) {
        
        log.info("Fetching recommendations for user: {}", userId);
        List<Recommendation> recommendations = recommendationService.getRecommendationsForUser(userId, limit);
        return ResponseEntity.ok(recommendations);
    }
    
    @GetMapping
    public ResponseEntity<Page<Recommendation>> getAllRecommendations(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        Page<Recommendation> recommendations = recommendationService.getAllRecommendations(pageable);
        return ResponseEntity.ok(recommendations);
    }
    
    @GetMapping("/type/{type}")
    public ResponseEntity<List<Recommendation>> getRecommendationsByType(
            @PathVariable Recommendation.RecommendationType type,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        List<Recommendation> recommendations = recommendationService.getRecommendationsByType(type, pageable);
        return ResponseEntity.ok(recommendations);
    }
    
    @PostMapping("/{id}/click")
    public ResponseEntity<Void> markAsClicked(@PathVariable Long id) {
        log.info("Marking recommendation as clicked: {}", id);
        recommendationService.markAsClicked(id);
        return ResponseEntity.ok().build();
    }
    
    @PostMapping("/{id}/purchase")
    public ResponseEntity<Void> markAsPurchased(@PathVariable Long id) {
        log.info("Marking recommendation as purchased: {}", id);
        recommendationService.markAsPurchased(id);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/user/{userId}/click-through-rate")
    public ResponseEntity<Double> getClickThroughRate(@PathVariable Long userId) {
        Double ctr = recommendationService.getClickThroughRate(userId);
        return ResponseEntity.ok(ctr);
    }
    
    @GetMapping("/user/{userId}/conversion-rate")
    public ResponseEntity<Double> getConversionRate(@PathVariable Long userId) {
        Double conversionRate = recommendationService.getConversionRate(userId);
        return ResponseEntity.ok(conversionRate);
    }
}