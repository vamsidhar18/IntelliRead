package com.intelliread.recommendation.entity;

import com.intelliread.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Entity
@Table(name = "recommendations")
@Data
@EqualsAndHashCode(callSuper = true)
public class Recommendation extends BaseEntity {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "book_id", nullable = false)
    private Long bookId;
    
    @Column(name = "confidence_score")
    private Double confidenceScore;
    
    @Column(name = "recommendation_type")
    @Enumerated(EnumType.STRING)
    private RecommendationType type;
    
    @Column(name = "reason")
    private String reason;
    
    @Column(name = "is_clicked")
    private Boolean isClicked = false;
    
    @Column(name = "is_purchased")
    private Boolean isPurchased = false;
    
    @Column(name = "is_rated")
    private Boolean isRated = false;
    
    public enum RecommendationType {
        COLLABORATIVE_FILTERING,
        CONTENT_BASED,
        HYBRID,
        TRENDING,
        GENRE_BASED,
        AUTHOR_BASED
    }
}