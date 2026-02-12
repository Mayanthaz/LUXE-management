import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CreditCard, Landmark, Wallet } from 'lucide-react';

const Payment = () => {
    const { bookingId } = useParams();
    const navigate = useNavigate();
    const [booking, setBooking] = useState(null);
    const [method, setMethod] = useState('CREDIT_CARD');
    const [cardDetails, setCardDetails] = useState({
        holderName: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    useEffect(() => {
        fetch(`http://localhost:8080/api/bookings/${bookingId}`)
            .then(res => res.json())
            .then(data => setBooking(data));
    }, [bookingId]);

    const handlePayment = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/payments/process', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    booking: { id: bookingId },
                    amount: booking.totalPrice,
                    paymentMethod: method,
                    cardHolderName: cardDetails.holderName,
                    cardLastFourDigits: cardDetails.cardNumber.slice(-4)
                })
            });

            if (response.ok) {
                alert('Payment Successful!');
                navigate('/hotels');
            }
        } catch (err) {
            alert('Payment Failed');
        }
    };

    if (!booking) return <div>Loading...</div>;

    return (
        <div className="container payment-page">
            <h1 className="checkout-title">Checkout</h1>

            <div className="payment-summary">
                <h2 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 'bold' }}>Booking Summary</h2>
                <div className="summary-item">
                    <span>Hotel</span>
                    <span style={{ fontWeight: '500' }}>{booking.hotel.name}</span>
                </div>
                <div className="summary-item">
                    <span>Dates</span>
                    <span>{booking.checkInDate} - {booking.checkOutDate}</span>
                </div>
                <div className="summary-item summary-total">
                    <span>Total</span>
                    <span>${booking.totalPrice}</span>
                </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1rem' }}>Select Payment Method</h3>
                <div className="payment-methods-grid">
                    {['CREDIT_CARD', 'PAYPAL', 'BANK_TRANSFER'].map(m => (
                        <div
                            key={m}
                            onClick={() => setMethod(m)}
                            className={`payment-method-option ${method === m ? 'selected' : ''}`}
                        >
                            {m === 'CREDIT_CARD' && <CreditCard />}
                            {m === 'PAYPAL' && <Wallet />}
                            {m === 'BANK_TRANSFER' && <Landmark />}
                            <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{m.replace('_', ' ')}</span>
                        </div>
                    ))}
                </div>
            </div>

            {method === 'CREDIT_CARD' && (
                <div className="card-form">
                    <div className="form-group">
                        <label className="form-label">Card Holder</label>
                        <input
                            type="text"
                            className="form-input"
                            onChange={e => setCardDetails({ ...cardDetails, holderName: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Card Number</label>
                        <input
                            type="text"
                            className="form-input"
                            onChange={e => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                        />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Expiry</label>
                            <input
                                type="text"
                                placeholder="MM/YY"
                                className="form-input"
                                onChange={e => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">CVV</label>
                            <input
                                type="text"
                                className="form-input"
                                onChange={e => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                            />
                        </div>
                    </div>
                </div>
            )}

            <button onClick={handlePayment} className="btn btn-primary btn-block" style={{ padding: '1rem', fontSize: '1.1rem' }}>
                Confirm Payment
            </button>
        </div>
    );
};

export default Payment;
