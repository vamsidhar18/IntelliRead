package com.intelliread.analytics.controller;

import com.intelliread.analytics.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class AnalyticsController {
    
    private final AnalyticsService analyticsService;
    
    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        log.info("Fetching dashboard analytics");
        Map<String, Object> stats = analyticsService.getDashboardStats();
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/user-growth")
    public ResponseEntity<List<Map<String, Object>>> getUserGrowthData() {
        log.info("Fetching user growth analytics");
        List<Map<String, Object>> growthData = analyticsService.getUserGrowthData();
        return ResponseEntity.ok(growthData);
    }
    
    @GetMapping("/reading-trends")
    public ResponseEntity<Map<String, Object>> getReadingTrends() {
        log.info("Fetching reading trends analytics");
        Map<String, Object> trends = analyticsService.getReadingTrends();
        return ResponseEntity.ok(trends);
    }
    
    @GetMapping("/recommendation-performance")
    public ResponseEntity<Map<String, Object>> getRecommendationPerformance() {
        log.info("Fetching recommendation performance analytics");
        Map<String, Object> performance = analyticsService.getRecommendationPerformance();
        return ResponseEntity.ok(performance);
    }
    
    @GetMapping("/system-health")
    public ResponseEntity<Map<String, Object>> getSystemHealth() {
        log.info("Fetching system health analytics");
        Map<String, Object> health = analyticsService.getSystemHealth();
        return ResponseEntity.ok(health);
    }
    
    @GetMapping("/realtime")
    public ResponseEntity<Map<String, Object>> getRealtimeMetrics() {
        Map<String, Object> metrics = analyticsService.getRealtimeMetrics();
        return ResponseEntity.ok(metrics);
    }
}