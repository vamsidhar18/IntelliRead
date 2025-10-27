package com.intelliread.userprofile.service;

import com.intelliread.userprofile.entity.UserProfile;
import com.intelliread.userprofile.repository.UserProfileRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class UserProfileService {
    
    private final UserProfileRepository userProfileRepository;
    
    @Cacheable(value = "userProfiles", key = "#id")
    public Optional<UserProfile> findById(Long id) {
        log.info("Fetching user profile with id: {}", id);
        return userProfileRepository.findById(id);
    }
    
    @Cacheable(value = "userProfiles", key = "#username")
    public Optional<UserProfile> findByUsername(String username) {
        log.info("Fetching user profile with username: {}", username);
        return userProfileRepository.findByUsername(username);
    }
    
    public Page<UserProfile> findAll(Pageable pageable) {
        log.info("Fetching all user profiles with pagination");
        return userProfileRepository.findAll(pageable);
    }
    
    public Page<UserProfile> findActiveUsersByGenre(String genre, Pageable pageable) {
        log.info("Fetching active users by genre: {}", genre);
        return userProfileRepository.findActiveUsersByGenre(genre, pageable);
    }
    
    @CacheEvict(value = "userProfiles", key = "#userProfile.id")
    public UserProfile save(UserProfile userProfile) {
        log.info("Saving user profile: {}", userProfile.getUsername());
        return userProfileRepository.save(userProfile);
    }
    
    @CacheEvict(value = "userProfiles", key = "#userProfile.id")
    public UserProfile update(UserProfile userProfile) {
        log.info("Updating user profile: {}", userProfile.getUsername());
        return userProfileRepository.save(userProfile);
    }
    
    @CacheEvict(value = "userProfiles", key = "#id")
    public void deleteById(Long id) {
        log.info("Deleting user profile with id: {}", id);
        userProfileRepository.deleteById(id);
    }
    
    public void incrementBooksRead(Long userId) {
        log.info("Incrementing books read count for user: {}", userId);
        Optional<UserProfile> userOpt = findById(userId);
        if (userOpt.isPresent()) {
            UserProfile user = userOpt.get();
            user.setBooksReadCount(user.getBooksReadCount() + 1);
            save(user);
        }
    }
    
    public void updateAverageRating(Long userId, Double newRating) {
        log.info("Updating average rating for user: {} with rating: {}", userId, newRating);
        Optional<UserProfile> userOpt = findById(userId);
        if (userOpt.isPresent()) {
            UserProfile user = userOpt.get();
            // Simple average calculation - in production, you'd want more sophisticated logic
            Double currentAvg = user.getAverageRating();
            Integer booksCount = user.getBooksReadCount();
            Double newAvg = ((currentAvg * booksCount) + newRating) / (booksCount + 1);
            user.setAverageRating(newAvg);
            save(user);
        }
    }
    
    public List<UserProfile> getTopReaders(Integer minBooks, Pageable pageable) {
        log.info("Fetching top readers with minimum {} books", minBooks);
        return userProfileRepository.findTopReaders(minBooks, pageable);
    }
    
    public Double getAverageReadingCount() {
        return userProfileRepository.getAverageReadingCount();
    }
    
    public Long countUsersReachedGoal(Integer goal) {
        return userProfileRepository.countUsersReachedGoal(goal);
    }
}