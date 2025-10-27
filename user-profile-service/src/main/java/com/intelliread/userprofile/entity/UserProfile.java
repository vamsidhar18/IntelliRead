package com.intelliread.userprofile.entity;

import com.intelliread.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;

import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "user_profiles")
@Data
@EqualsAndHashCode(callSuper = true)
public class UserProfile extends BaseEntity {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String username;
    
    @Column(nullable = false)
    private String email;
    
    @Column(name = "first_name")
    private String firstName;
    
    @Column(name = "last_name")
    private String lastName;
    
    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;
    
    @Column(name = "reading_level")
    @Enumerated(EnumType.STRING)
    private ReadingLevel readingLevel;
    
    @ElementCollection
    @CollectionTable(name = "user_preferred_genres", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "genre")
    private List<String> preferredGenres;
    
    @ElementCollection
    @CollectionTable(name = "user_preferred_authors", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "author")
    private List<String> preferredAuthors;
    
    @Column(name = "books_read_count")
    private Integer booksReadCount = 0;
    
    @Column(name = "average_rating")
    private Double averageRating = 0.0;
    
    @Column(name = "reading_goal")
    private Integer yearlyReadingGoal;
    
    @Column(name = "is_active")
    private Boolean isActive = true;
    
    public enum ReadingLevel {
        BEGINNER, INTERMEDIATE, ADVANCED, EXPERT
    }
}