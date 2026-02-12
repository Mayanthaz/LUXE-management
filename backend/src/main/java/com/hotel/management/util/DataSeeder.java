package com.hotel.management.util;

import com.hotel.management.entity.Hotel;
import com.hotel.management.entity.User;
import com.hotel.management.repository.HotelRepository;
import com.hotel.management.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private HotelRepository hotelRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        seedUsers();
        seedHotels();
    }

    private void seedUsers() {
        if (userRepository.findByUsername("admin").isEmpty()) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@luxe.com");
            admin.setPassword("admin123");
            admin.setFullName("System Administrator");
            admin.setRole(User.UserRole.ADMIN);
            admin.setPhoneNumber("+1234567890");
            admin.setActive(true);
            userRepository.save(admin);
            System.out.println("Admin user seeded successfully!");
        }

        if (userRepository.findByUsername("user").isEmpty()) {
            User user = new User();
            user.setUsername("user");
            user.setEmail("user@luxe.com");
            user.setPassword("user123");
            user.setFullName("John Doe");
            user.setRole(User.UserRole.USER);
            user.setPhoneNumber("+0987654321");
            user.setActive(true);
            userRepository.save(user);
            System.out.println("Standard user seeded successfully!");
        }
    }

    private void seedHotels() {
        createOrUpdateHotel(
            "The Grand Luxe", 
            "New York, USA",
            "Experience unparalleled luxury in the heart of Manhattan. Featuring panoramic city views and world-class dining.",
            450.00, 50, "Luxury", 4.8,
            "https://picsum.photos/seed/grandluxe/800/600"
        );

        createOrUpdateHotel(
            "Urban Retreat", 
            "Tokyo, Japan",
            "A modern sanctuary in the bustling district of Shinjuku. Minimalist design meets traditional Japanese hospitality.",
            180.00, 30, "Business", 4.5,
            "https://picsum.photos/seed/urbanretreat/800/600"
        );

        createOrUpdateHotel(
            "Coastal Haven", 
            "Sydney, Australia",
            "Breathtaking ocean views and direct beach access. Perfect for a relaxing getaway with family or friends.",
            220.00, 25, "Budget", 4.2,
            "https://picsum.photos/seed/coastalhaven/800/600"
        );

        createOrUpdateHotel(
            "Mountain View Lodge", 
            "Swiss Alps, Switzerland",
            "Cozy wooden lodge surrounded by snow-capped peaks. Ideal for skiing enthusiasts and nature lovers.",
            350.00, 15, "Luxury", 4.9,
            "https://picsum.photos/seed/mountainview/800/600"
        );
        
        System.out.println("Hotels seeded/updated successfully!");
    }

    private void createOrUpdateHotel(String name, String location, String description, Double price, Integer rooms, String category, Double rating, String imageUrl) {
        Hotel hotel = hotelRepository.findByName(name).orElse(new Hotel());
        
        hotel.setName(name);
        hotel.setLocation(location);
        hotel.setDescription(description);
        hotel.setPricePerNight(price);
        hotel.setAvailableRooms(rooms);
        hotel.setCategory(category);
        hotel.setRating(rating);
        hotel.setImageUrl(imageUrl);
        
        // Ensure timestamps are set if new
        if (hotel.getId() == null) {
            hotel.setCreatedAt(LocalDateTime.now());
        }
        hotel.setUpdatedAt(LocalDateTime.now());
        
        hotelRepository.save(hotel);
    }
}
