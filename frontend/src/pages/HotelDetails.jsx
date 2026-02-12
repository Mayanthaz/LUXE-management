import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HotelDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated, user } = useAuth();
    const [hotel, setHotel] = useState(null);
    const [booking, setBooking] = useState({
        checkInDate: '',
        checkOutDate: '',
        numberOfRooms: 1,
        numberOfGuests: 2,
        specialRequests: ''
    });

    useEffect(() => {
        fetch(`http://localhost:8080/api/hotels/${id}`)
            .then(res => res.json())
            .then(data => setHotel(data));
    }, [id]);

    const handleBooking = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) return navigate('/login');

        try {
            const response = await fetch('http://localhost:8080/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user: { id: user.id },
                    hotel: { id: hotel.id },
                    ...booking
                })
            });

            if (response.ok) {
                const data = await response.json();
                navigate(`/payment/${data.id}`);
            }
        } catch (err) {
            console.error('Booking failed:', err);
        }
    };

    if (!hotel) return <div>Loading...</div>;

    return (
        <div className="container hotel-details-page">
            <div className="details-header">
                <h1 className="details-title">{hotel.name}</h1>
                <p className="details-location">{hotel.location}</p>
                <img
                    src={hotel.imageUrl || 'https://picsum.photos/800/600'}
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://picsum.photos/800/600';
                    }}
                    alt={hotel.name}
                    className="details-image"
                />
            </div>

            <div className="details-grid">
                <div className="details-info">
                    <h2>About this stay</h2>
                    <p className="details-description">{hotel.description}</p>

                    <div className="amenities-grid">
                        <div className="amenity-item">✓ Free Wi-Fi</div>
                        <div className="amenity-item">✓ Swimming Pool</div>
                        <div className="amenity-item">✓ Room Service</div>
                        <div className="amenity-item">✓ Gym</div>
                    </div>
                </div>

                <div className="booking-card">
                    <div className="price-tag">
                        <span>${hotel.pricePerNight}</span>
                        <span className="price-period"> / night</span>
                    </div>

                    <form onSubmit={handleBooking}>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Check-in</label>
                                <input
                                    type="date"
                                    className="form-input"
                                    onChange={e => setBooking({ ...booking, checkInDate: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Check-out</label>
                                <input
                                    type="date"
                                    className="form-input"
                                    onChange={e => setBooking({ ...booking, checkOutDate: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Guests</label>
                            <input
                                type="number"
                                min="1"
                                className="form-input"
                                value={booking.numberOfGuests}
                                onChange={e => setBooking({ ...booking, numberOfGuests: parseInt(e.target.value) })}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary btn-block">
                            {isAuthenticated ? 'Reserve' : 'Log in to Reserve'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default HotelDetails;
