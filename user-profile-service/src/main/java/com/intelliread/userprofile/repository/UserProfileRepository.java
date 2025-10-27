package com.intelliread.userprofile.repository;

import com.intelliread.userprofile.entity.UserProfile;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {
    
    Optional<UserProfile> findByUsername(String username);
    
    Optional<UserProfile> findByEmail(String email);
    
    List<UserProfile> findByIsActiveTrue();
    
    @Query("SELECT u FROM UserProfile u WHERE u.isActive = true AND " +
           "(:genre IS NULL OR :genre MEMBER OF u.preferredGenres)")
    Page<UserProfile> findActiveUsersByGenre(@Param("genre") String genre, Pageable pageable);
    
    @Query("SELECT u FROM UserProfile u WHERE u.booksReadCount >= :minBooks ORDER BY u.booksReadCount DESC")
    List<UserProfile> findTopReaders(@Param("minBooks") Integer minBooks, Pageable pageable);
    
    @Query("SELECT AVG(u.booksReadCount) FROM UserProfile u WHERE u.isActive = true")
    Double getAverageReadingCount();
    
    @Query("SELECT COUNT(u) FROM UserProfile u WHERE u.isActive = true AND u.booksReadCount >= :goal")
    Long countUsersReachedGoal(@Param("goal") Integer goal);
}