import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLocation } from 'react-router-dom';
import { Trash2, Edit, Plus, X } from 'lucide-react';

const AdminDashboard = () => {
    const { user } = useAuth();
    const location = useLocation();
    const [activeTab, setActiveTab] = useState(location.state?.tab || 'bookings');
    const [hotels, setHotels] = useState([]);
    const [bookings, setBookings] = useState([]);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingHotel, setEditingHotel] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        description: '',
        pricePerNight: '',
        availableRooms: '',
        category: 'Luxury',
        imageUrl: ''
    });

    useEffect(() => {
        fetchHotels();
        fetchBookings();
    }, []);

    const fetchHotels = () => {
        fetch('http://localhost:8080/api/hotels')
            .then(res => res.json())
            .then(data => setHotels(data));
    };

    const fetchBookings = () => {
        fetch('http://localhost:8080/api/bookings')
            .then(res => res.json())
            .then(data => setBookings(data));
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const response = await fetch(`http://localhost:8080/api/bookings/${id}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            if (response.ok) fetchBookings();
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    const handleDeleteHotel = async (id) => {
        if (!window.confirm('Are you sure you want to delete this hotel?')) return;

        try {
            await fetch(`http://localhost:8080/api/hotels/${id}`, { method: 'DELETE' });
            fetchHotels();
        } catch (error) {
            console.error('Error deleting hotel:', error);
        }
    };

    const handleOpenModal = (hotel = null) => {
        if (hotel) {
            setEditingHotel(hotel);
            setFormData({
                name: hotel.name,
                location: hotel.location,
                description: hotel.description,
                pricePerNight: hotel.pricePerNight,
                availableRooms: hotel.availableRooms,
                category: hotel.category,
                imageUrl: hotel.imageUrl || ''
            });
        } else {
            setEditingHotel(null);
            setFormData({
                name: '',
                location: '',
                description: '',
                pricePerNight: '',
                availableRooms: '',
                category: 'Luxury',
                imageUrl: ''
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const url = editingHotel
            ? `http://localhost:8080/api/hotels/${editingHotel.id}`
            : 'http://localhost:8080/api/hotels';

        const method = editingHotel ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setIsModalOpen(false);
                fetchHotels();
            }
        } catch (error) {
            console.error('Error saving hotel:', error);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <h1 className="details-title">Admin Dashboard</h1>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <button
                    className={`btn ${activeTab === 'hotels' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setActiveTab('hotels')}
                >
                    Manage Hotels
                </button>
                <button
                    className={`btn ${activeTab === 'bookings' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setActiveTab('bookings')}
                >
                    All Bookings
                </button>
            </div>

            {activeTab === 'hotels' ? (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
                            <Plus size={16} style={{ marginRight: '0.5rem' }} /> Add Hotel
                        </button>
                    </div>

                    <table className="status-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Location</th>
                                <th>Price</th>
                                <th>Category</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {hotels.map(hotel => (
                                <tr key={hotel.id}>
                                    <td>{hotel.name}</td>
                                    <td>{hotel.location}</td>
                                    <td>${hotel.pricePerNight}</td>
                                    <td>{hotel.category}</td>
                                    <td>
                                        <button
                                            className="btn btn-secondary"
                                            style={{ padding: '0.25rem 0.5rem', marginRight: '0.5rem' }}
                                            onClick={() => handleOpenModal(hotel)}
                                        >
                                            <Edit size={14} />
                                        </button>
                                        <button
                                            className="btn btn-secondary"
                                            style={{ padding: '0.25rem 0.5rem', color: 'red', borderColor: 'red' }}
                                            onClick={() => handleDeleteHotel(hotel.id)}
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div>
                    <table className="status-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Guest</th>
                                <th>Hotel</th>
                                <th>Dates</th>
                                <th>Rooms</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map(booking => (
                                <tr key={booking.id}>
                                    <td>#{booking.id}</td>
                                    <td>{booking.user ? booking.user.username : 'Unknown'}</td>
                                    <td>{booking.hotel ? booking.hotel.name : 'Unknown'}</td>
                                    <td>{booking.checkInDate} to {booking.checkOutDate}</td>
                                    <td>{booking.numberOfRooms}</td>
                                    <td>${booking.totalPrice}</td>
                                    <td>
                                        <span className={`badge ${booking.status === 'CONFIRMED' ? 'badge-success' : 'badge-warning'}`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td>
                                        {booking.status === 'PENDING' && (
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button
                                                    className="btn btn-primary"
                                                    style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
                                                    onClick={() => handleUpdateStatus(booking.id, 'CONFIRMED')}
                                                >
                                                    Confirm
                                                </button>
                                                <button
                                                    className="btn btn-secondary"
                                                    style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem', color: 'red', borderColor: 'red' }}
                                                    onClick={() => handleUpdateStatus(booking.id, 'CANCELLED')}
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {isModalOpen && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                }}>
                    <div style={{
                        backgroundColor: 'white', padding: '2rem', borderRadius: '8px',
                        width: '500px', maxHeight: '90vh', overflowY: 'auto'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                                {editingHotel ? 'Edit Hotel' : 'Add Hotel'}
                            </h2>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Name</label>
                                <input className="form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Location</label>
                                <input className="form-input" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea className="form-input" rows="3" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Price</label>
                                    <input type="number" className="form-input" value={formData.pricePerNight} onChange={e => setFormData({ ...formData, pricePerNight: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Rooms</label>
                                    <input type="number" className="form-input" value={formData.availableRooms} onChange={e => setFormData({ ...formData, availableRooms: e.target.value })} required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Category</label>
                                <select className="form-input" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                    <option value="Luxury">Luxury</option>
                                    <option value="Business">Business</option>
                                    <option value="Budget">Budget</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Image URL</label>
                                <input className="form-input" value={formData.imageUrl} onChange={e => setFormData({ ...formData, imageUrl: e.target.value })} placeholder="https://..." />
                            </div>

                            <button type="submit" className="btn btn-primary btn-block">Save Hotel</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
