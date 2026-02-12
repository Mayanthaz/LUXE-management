package com.hotel.management.repository;

import com.hotel.management.entity.Hotel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface HotelRepository extends JpaRepository<Hotel, Long> {
    
    List<Hotel> findByLocationContainingIgnoreCase(String location);
    
    List<Hotel> findByCategory(String category);
    
    List<Hotel> findByPricePerNightLessThanEqual(Double maxPrice);
    
    List<Hotel> findByRatingGreaterThanEqual(Double minRating);

    java.util.Optional<Hotel> findByName(String name);
}
