package com.hotel.management.service;

import com.hotel.management.entity.Hotel;
import com.hotel.management.repository.HotelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class HotelService {

    @Autowired
    private HotelRepository hotelRepository;

    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    public Optional<Hotel> getHotelById(Long id) {
        return hotelRepository.findById(id);
    }

    public Hotel createHotel(Hotel hotel) {
        if (hotel.getRating() == null) {
            hotel.setRating(5.0); // Default rating for new hotels
        }
        return hotelRepository.save(hotel);
    }

    public Hotel updateHotel(Long id, Hotel hotelDetails) {
        Hotel hotel = hotelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hotel not found with id: " + id));

        if (hotelDetails.getName() != null) hotel.setName(hotelDetails.getName());
        if (hotelDetails.getLocation() != null) hotel.setLocation(hotelDetails.getLocation());
        if (hotelDetails.getDescription() != null) hotel.setDescription(hotelDetails.getDescription());
        if (hotelDetails.getPricePerNight() != null) hotel.setPricePerNight(hotelDetails.getPricePerNight());
        if (hotelDetails.getAvailableRooms() != null) hotel.setAvailableRooms(hotelDetails.getAvailableRooms());
        if (hotelDetails.getCategory() != null) hotel.setCategory(hotelDetails.getCategory());
        if (hotelDetails.getImageUrl() != null) hotel.setImageUrl(hotelDetails.getImageUrl());
        
        // Only update rating if provided (it's non-nullable in DB)
        if (hotelDetails.getRating() != null) hotel.setRating(hotelDetails.getRating());

        return hotelRepository.save(hotel);
    }

    public void deleteHotel(Long id) {
        Hotel hotel = hotelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hotel not found with id: " + id));
        hotelRepository.delete(hotel);
    }

    public List<Hotel> searchByLocation(String location) {
        return hotelRepository.findByLocationContainingIgnoreCase(location);
    }

    public List<Hotel> filterByCategory(String category) {
        return hotelRepository.findByCategory(category);
    }

    public List<Hotel> filterByMaxPrice(Double maxPrice) {
        return hotelRepository.findByPricePerNightLessThanEqual(maxPrice);
    }

    public List<Hotel> filterByMinRating(Double minRating) {
        return hotelRepository.findByRatingGreaterThanEqual(minRating);
    }
}
