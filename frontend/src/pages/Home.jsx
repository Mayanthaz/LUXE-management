import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';

const Home = () => {
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8080/api/hotels')
            .then(res => res.json())
            .then(data => {
                setHotels(data);
                setLoading(false);
            })
            .catch(err => console.error(err));
    }, []);

    if (loading) return <div className="loading" style={{ padding: '2rem' }}>Loading hotels...</div>;

    return (
        <div className="container">
            <header className="hero" style={{ padding: '3rem 0', marginBottom: '2rem' }}>
                <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Discover Exceptional Stays</h1>
                <p className="hero-subtitle" style={{ color: '#666' }}>Curated hotels for the modern traveler</p>
            </header>

            <div className="hotel-grid">
                {hotels.map(hotel => (
                    <Link to={`/hotel/${hotel.id}`} key={hotel.id} className="hotel-card-link">
                        <div className="hotel-card">
                            <img
                                src={hotel.imageUrl || 'https://picsum.photos/800/600'}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = 'https://picsum.photos/800/600';
                                }}
                                alt={hotel.name}
                                className="hotel-image"
                            />
                            <div className="hotel-content">
                                <div className="hotel-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <h3 className="hotel-name">{hotel.name}</h3>
                                    <div className="rating" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <Star size={16} fill="black" />
                                        <span>{hotel.rating}</span>
                                    </div>
                                </div>

                                <div className="hotel-location">
                                    <MapPin size={16} />
                                    <span>{hotel.location}</span>
                                </div>

                                <div className="hotel-footer">
                                    <span className="badge badge-secondary" style={{ background: '#f5f5f5', padding: '0.25rem 0.75rem', borderRadius: '4px' }}>{hotel.category}</span>
                                    <div className="hotel-price">
                                        ${hotel.pricePerNight} <span style={{ fontSize: '0.9rem', fontWeight: 'normal' }}>/ night</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Home;
