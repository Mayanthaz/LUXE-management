package com.hotel.management.service;

import com.hotel.management.entity.Booking;
import com.hotel.management.entity.Hotel;
import com.hotel.management.entity.User;
import com.hotel.management.repository.BookingRepository;
import com.hotel.management.repository.HotelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private HotelRepository hotelRepository;

    @Autowired
    private com.hotel.management.repository.UserRepository userRepository;

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Optional<Booking> getBookingById(Long id) {
        return bookingRepository.findById(id);
    }

    public List<Booking> getBookingsByUser(User user) {
        return bookingRepository.findByUser(user);
    }

    public List<Booking> getBookingsByUserId(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
        return bookingRepository.findByUser(user);
    }

    public List<Booking> getBookingsByHotel(Hotel hotel) {
        return bookingRepository.findByHotel(hotel);
    }

    public List<Booking> getBookingsByHotelId(Long hotelId) {
        Hotel hotel = hotelRepository.findById(hotelId)
                .orElseThrow(() -> new RuntimeException("Hotel not found with id: " + hotelId));
        return bookingRepository.findByHotel(hotel);
    }

    public List<Booking> getBookingsByStatus(Booking.BookingStatus status) {
        return bookingRepository.findByStatus(status);
    }

    public Booking createBooking(Booking booking) {
        // Check room availability
        Integer bookedRooms = bookingRepository.countBookedRoomsByHotelAndDateRange(
            booking.getHotel().getId(),
            booking.getCheckInDate(),
            booking.getCheckOutDate()
        );

        if (bookedRooms == null) {
            bookedRooms = 0;
        }

        Hotel hotel = hotelRepository.findById(booking.getHotel().getId())
                .orElseThrow(() -> new RuntimeException("Hotel not found"));

        int availableRooms = hotel.getAvailableRooms() - bookedRooms;

        if (availableRooms < booking.getNumberOfRooms()) {
            throw new RuntimeException("Not enough rooms available. Only " + availableRooms + " rooms available.");
        }

        // Calculate total price
        long numberOfNights = ChronoUnit.DAYS.between(booking.getCheckInDate(), booking.getCheckOutDate());
        if (numberOfNights < 1) numberOfNights = 1;
        double totalPrice = numberOfNights * hotel.getPricePerNight() * booking.getNumberOfRooms();
        booking.setTotalPrice(totalPrice);

        return bookingRepository.save(booking);
    }

    public Booking updateBooking(Long id, Booking bookingDetails) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));

        booking.setCheckInDate(bookingDetails.getCheckInDate());
        booking.setCheckOutDate(bookingDetails.getCheckOutDate());
        booking.setNumberOfRooms(bookingDetails.getNumberOfRooms());
        booking.setNumberOfGuests(bookingDetails.getNumberOfGuests());
        booking.setStatus(bookingDetails.getStatus());
        booking.setSpecialRequests(bookingDetails.getSpecialRequests());

        // Recalculate total price
        long numberOfNights = ChronoUnit.DAYS.between(booking.getCheckInDate(), booking.getCheckOutDate());
        if (numberOfNights < 1) numberOfNights = 1;
        double totalPrice = numberOfNights * booking.getHotel().getPricePerNight() * booking.getNumberOfRooms();
        booking.setTotalPrice(totalPrice);

        return bookingRepository.save(booking);
    }

    public void deleteBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));
        bookingRepository.delete(booking);
    }

    public Booking updateBookingStatus(Long id, Booking.BookingStatus status) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));
        booking.setStatus(status);
        return bookingRepository.save(booking);
    }

    public Integer getAvailableRooms(Long hotelId, LocalDate checkIn, LocalDate checkOut) {
        Integer bookedRooms = bookingRepository.countBookedRoomsByHotelAndDateRange(hotelId, checkIn, checkOut);
        if (bookedRooms == null) {
            bookedRooms = 0;
        }

        Hotel hotel = hotelRepository.findById(hotelId)
                .orElseThrow(() -> new RuntimeException("Hotel not found"));

        return hotel.getAvailableRooms() - bookedRooms;
    }
}
