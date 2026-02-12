import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, MapPin } from 'lucide-react';

const MyBookings = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetch(`http://localhost:8080/api/bookings/user/${user.id}`)
                .then(res => res.json())
                .then(data => {
                    setBookings(data);
                    setLoading(false);
                })
                .catch(err => console.error(err));
        }
    }, [user]);

    if (loading) return <div className="container" style={{ padding: '2rem' }}>Loading your bookings...</div>;

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <h1 className="details-title">My Bookings</h1>

            {bookings.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem', color: '#666' }}>
                    <p>You haven't made any bookings yet.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                    {bookings.map(booking => (
                        <div key={booking.id} className="booking-card" style={{ background: 'white' }}>
                            <div style={{ paddingBottom: '1rem', borderBottom: '1px solid #eee', marginBottom: '1rem' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{booking.hotel.name}</h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#666', fontSize: '0.9rem' }}>
                                    <MapPin size={14} /> {booking.hotel.location}
                                </div>
                            </div>

                            <div style={{ marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ color: '#666' }}>Check-in</span>
                                    <span style={{ fontWeight: '500' }}>{booking.checkInDate}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ color: '#666' }}>Check-out</span>
                                    <span style={{ fontWeight: '500' }}>{booking.checkOutDate}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ color: '#666' }}>Rooms</span>
                                    <span>{booking.numberOfRooms}</span>
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                                <span className={`badge ${booking.status === 'CONFIRMED' ? 'badge-success' : 'badge-warning'}`}>
                                    {booking.status}
                                </span>
                                <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                                    ${booking.totalPrice}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyBookings;
