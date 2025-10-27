package com.intelliread.common.events;

import java.time.LocalDateTime;
import java.util.Map;

public class BookEvent {
    private String eventId;
    private String eventType;
    private String userId;
    private String bookId;
    private String isbn;
    private String title;
    private Double rating;
    private Map<String, Object> metadata;
    private LocalDateTime timestamp;

    public BookEvent() {
        this.timestamp = LocalDateTime.now();
    }

    // Event types
    public static final String BOOK_VIEWED = "BOOK_VIEWED";
    public static final String BOOK_RATED = "BOOK_RATED";
    public static final String BOOK_REVIEWED = "BOOK_REVIEWED";
    public static final String BOOK_PURCHASED = "BOOK_PURCHASED";
    public static final String BOOK_ADDED_TO_WISHLIST = "BOOK_ADDED_TO_WISHLIST";
    public static final String RECOMMENDATION_GENERATED = "RECOMMENDATION_GENERATED";
    public static final String RECOMMENDATION_CLICKED = "RECOMMENDATION_CLICKED";
    public static final String USER_PREFERENCE_UPDATED = "USER_PREFERENCE_UPDATED";

    // Constructors
    public BookEvent(String eventType, String userId, String bookId) {
        this();
        this.eventType = eventType;
        this.userId = userId;
        this.bookId = bookId;
    }

    // Getters and setters
    public String getEventId() { return eventId; }
    public void setEventId(String eventId) { this.eventId = eventId; }
    
    public String getEventType() { return eventType; }
    public void setEventType(String eventType) { this.eventType = eventType; }
    
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    
    public String getBookId() { return bookId; }
    public void setBookId(String bookId) { this.bookId = bookId; }
    
    public String getIsbn() { return isbn; }
    public void setIsbn(String isbn) { this.isbn = isbn; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public Double getRating() { return rating; }
    public void setRating(Double rating) { this.rating = rating; }
    
    public Map<String, Object> getMetadata() { return metadata; }
    public void setMetadata(Map<String, Object> metadata) { this.metadata = metadata; }
    
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}