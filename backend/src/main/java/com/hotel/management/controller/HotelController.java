package com.hotel.management.controller;

import com.hotel.management.entity.Hotel;
import com.hotel.management.service.HotelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hotels")
@CrossOrigin(origins = "http://localhost:5173")
public class HotelController {

    @Autowired
    private HotelService hotelService;

    // Get all hotels
    @GetMapping
    public ResponseEntity<List<Hotel>> getAllHotels() {
        return ResponseEntity.ok(hotelService.getAllHotels());
    }

    // Get hotel by ID
    @GetMapping("/{id}")
    public ResponseEntity<Hotel> getHotelById(@PathVariable Long id) {
        return hotelService.getHotelById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Create new hotel
    @PostMapping
    public ResponseEntity<Hotel> createHotel(@RequestBody Hotel hotel) {
        Hotel createdHotel = hotelService.createHotel(hotel);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdHotel);
    }

    // Update hotel
    @PutMapping("/{id}")
    public ResponseEntity<Hotel> updateHotel(@PathVariable Long id, @RequestBody Hotel hotel) {
        try {
            Hotel updatedHotel = hotelService.updateHotel(id, hotel);
            return ResponseEntity.ok(updatedHotel);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Delete hotel
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteHotel(@PathVariable Long id) {
        try {
            hotelService.deleteHotel(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Search by location
    @GetMapping("/search")
    public ResponseEntity<List<Hotel>> searchByLocation(@RequestParam String location) {
        return ResponseEntity.ok(hotelService.searchByLocation(location));
    }

    // Filter by category
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Hotel>> filterByCategory(@PathVariable String category) {
        return ResponseEntity.ok(hotelService.filterByCategory(category));
    }

    // Filter by max price
    @GetMapping("/price")
    public ResponseEntity<List<Hotel>> filterByMaxPrice(@RequestParam Double maxPrice) {
        return ResponseEntity.ok(hotelService.filterByMaxPrice(maxPrice));
    }

    // Filter by min rating
    @GetMapping("/rating")
    public ResponseEntity<List<Hotel>> filterByMinRating(@RequestParam Double minRating) {
        return ResponseEntity.ok(hotelService.filterByMinRating(minRating));
    }
}
