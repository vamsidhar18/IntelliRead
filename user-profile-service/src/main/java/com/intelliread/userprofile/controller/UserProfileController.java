package com.intelliread.userprofile.controller;

import com.intelliread.userprofile.entity.UserProfile;
import com.intelliread.userprofile.service.UserProfileService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class UserProfileController {
    
    private final UserProfileService userProfileService;
    
    @GetMapping
    public ResponseEntity<Page<UserProfile>> getAllUsers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir,
            @RequestParam(required = false) String genre) {
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<UserProfile> users;
        if (genre != null && !genre.isEmpty()) {
            users = userProfileService.findActiveUsersByGenre(genre, pageable);
        } else {
            users = userProfileService.findAll(pageable);
        }
        
        return ResponseEntity.ok(users);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<UserProfile> getUserById(@PathVariable Long id) {
        log.info("Fetching user profile with id: {}", id);
        Optional<UserProfile> user = userProfileService.findById(id);
        return user.map(ResponseEntity::ok)
                  .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/username/{username}")
    public ResponseEntity<UserProfile> getUserByUsername(@PathVariable String username) {
        log.info("Fetching user profile with username: {}", username);
        Optional<UserProfile> user = userProfileService.findByUsername(username);
        return user.map(ResponseEntity::ok)
                  .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<UserProfile> createUser(@Valid @RequestBody UserProfile userProfile) {
        log.info("Creating new user profile: {}", userProfile.getUsername());
        UserProfile savedUser = userProfileService.save(userProfile);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<UserProfile> updateUser(@PathVariable Long id, 
                                                 @Valid @RequestBody UserProfile userProfile) {
        log.info("Updating user profile with id: {}", id);
        Optional<UserProfile> existingUser = userProfileService.findById(id);
        if (existingUser.isPresent()) {
            userProfile.setId(id);
            UserProfile updatedUser = userProfileService.update(userProfile);
            return ResponseEntity.ok(updatedUser);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        log.info("Deleting user profile with id: {}", id);
        Optional<UserProfile> user = userProfileService.findById(id);
        if (user.isPresent()) {
            userProfileService.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
    
    @PostMapping("/{id}/increment-books")
    public ResponseEntity<Void> incrementBooksRead(@PathVariable Long id) {
        log.info("Incrementing books read for user: {}", id);
        userProfileService.incrementBooksRead(id);
        return ResponseEntity.ok().build();
    }
    
    @PostMapping("/{id}/update-rating")
    public ResponseEntity<Void> updateAverageRating(@PathVariable Long id, 
                                                   @RequestParam Double rating) {
        log.info("Updating average rating for user: {} with rating: {}", id, rating);
        userProfileService.updateAverageRating(id, rating);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/top-readers")
    public ResponseEntity<List<UserProfile>> getTopReaders(
            @RequestParam(defaultValue = "5") Integer minBooks,
            @RequestParam(defaultValue = "10") Integer limit) {
        
        Pageable pageable = PageRequest.of(0, limit);
        List<UserProfile> topReaders = userProfileService.getTopReaders(minBooks, pageable);
        return ResponseEntity.ok(topReaders);
    }
    
    @GetMapping("/stats/average-reading-count")
    public ResponseEntity<Double> getAverageReadingCount() {
        Double avgCount = userProfileService.getAverageReadingCount();
        return ResponseEntity.ok(avgCount != null ? avgCount : 0.0);
    }
    
    @GetMapping("/stats/goal-achievers")
    public ResponseEntity<Long> getGoalAchievers(@RequestParam Integer goal) {
        Long count = userProfileService.countUsersReachedGoal(goal);
        return ResponseEntity.ok(count);
    }
}