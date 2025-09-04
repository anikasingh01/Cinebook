import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCreditCard, FaLock, FaMoneyBillWave, FaGooglePay } from 'react-icons/fa';

const PaymentPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const bookingDetails = location.state?.bookingDetails;

    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("card");
    const [cardName, setCardName] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");
    const [upiId, setUpiId] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [paymentError, setPaymentError] = useState("");

    if (!bookingDetails) {
        return (
            <div className="min-h-screen flex items-center justify-center text-text-secondary">
                <p>No booking details found. Please go back and select your seats.</p>
            </div>
        );
    }

    const { movie, selectedSeats, totalPrice, selectedTheater, selectedShowtime } = bookingDetails;

    const handlePaymentSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setPaymentError("");

        try {
            await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API call delay
            const paymentSuccessful = true; // For demo, always successful
            const confirmationMessage = selectedPaymentMethod === 'counter' ? 'Paid at counter.' : 'Payment successful.';
            
            if (paymentSuccessful) {
                // Pass the complete bookingDetails object to the confirmation page
                navigate("/confirmation", { state: { bookingDetails, confirmationMessage } });
            } else {
                setPaymentError("Payment failed. Please try again.");
            }
        } catch (error) {
            setPaymentError("An error occurred. Please check your details and try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const getButtonText = () => {
        switch (selectedPaymentMethod) {
            case 'card':
            case 'upi':
                return isLoading ? 'Processing...' : `Pay ₹${totalPrice}`;
            case 'gpay':
                return isLoading ? 'Processing...' : `Pay with Google Pay`;
            case 'counter':
                return isLoading ? 'Confirming...' : `Confirm Booking`;
            default:
                return 'Proceed';
        }
    };

    return (
        <div className="min-h-screen bg-primary text-text animate-fade-in-down">
            <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="bg-secondary rounded-xl p-8 shadow-xl">
                    <h1 className="text-3xl font-bebas tracking-widest text-white mb-6 text-center">Payment Options</h1>
                    
                    {/* Booking Summary */}
                    <div className="mb-6 pb-4 border-b border-gray-700">
                        <h2 className="text-xl font-semibold">{movie.title}</h2>
                        <p className="text-sm text-text-secondary mt-1">
                            {selectedTheater.name} | {selectedShowtime}
                        </p>
                        <p className="text-sm text-text-secondary mt-1">
                            Seats: {selectedSeats.map(seat => seat.split('-')[0] + (parseInt(seat.split('-')[1]) + 1)).join(', ')}
                        </p>
                        <p className="text-2xl font-bold mt-4">Total: ₹{totalPrice}</p>
                    </div>

                    {/* Payment Method Selector */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <button
                            type="button"
                            onClick={() => setSelectedPaymentMethod('card')}
                            className={`flex items-center justify-center p-4 rounded-lg font-semibold transition-colors duration-200
                                ${selectedPaymentMethod === 'card' ? 'bg-accent text-white' : 'bg-primary text-text-secondary hover:bg-gray-700'}`}
                        >
                            <FaCreditCard className="mr-2" /> Card
                        </button>
                        <button
                            type="button"
                            onClick={() => setSelectedPaymentMethod('upi')}
                            className={`flex items-center justify-center p-4 rounded-lg font-semibold transition-colors duration-200
                                ${selectedPaymentMethod === 'upi' ? 'bg-accent text-white' : 'bg-primary text-text-secondary hover:bg-gray-700'}`}
                        >
                            <span className="text-xl mr-2">UPI</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setSelectedPaymentMethod('gpay')}
                            className={`flex items-center justify-center p-4 rounded-lg font-semibold transition-colors duration-200
                                ${selectedPaymentMethod === 'gpay' ? 'bg-accent text-white' : 'bg-primary text-text-secondary hover:bg-gray-700'}`}
                        >
                            <FaGooglePay className="mr-2" size={24} /> Google Pay
                        </button>
                        <button
                            type="button"
                            onClick={() => setSelectedPaymentMethod('counter')}
                            className={`flex items-center justify-center p-4 rounded-lg font-semibold transition-colors duration-200
                                ${selectedPaymentMethod === 'counter' ? 'bg-accent text-white' : 'bg-primary text-text-secondary hover:bg-gray-700'}`}
                        >
                            <FaMoneyBillWave className="mr-2" /> Counter
                        </button>
                    </div>

                    <form onSubmit={handlePaymentSubmit}>
                        {selectedPaymentMethod === 'card' && (
                            <>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-text-secondary mb-1" htmlFor="cardName">Cardholder Name</label>
                                    <input
                                        type="text"
                                        id="cardName"
                                        value={cardName}
                                        onChange={(e) => setCardName(e.target.value)}
                                        className="w-full p-3 bg-primary rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent"
                                        required
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-text-secondary mb-1" htmlFor="cardNumber">Card Number</label>
                                    <div className="relative">
                                        <FaCreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                                        <input
                                            type="text"
                                            id="cardNumber"
                                            value={cardNumber}
                                            onChange={(e) => setCardNumber(e.target.value)}
                                            className="w-full p-3 pl-10 bg-primary rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent"
                                            placeholder="XXXX-XXXX-XXXX-XXXX"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="flex space-x-4 mb-6">
                                    <div className="w-1/2">
                                        <label className="block text-sm font-medium text-text-secondary mb-1" htmlFor="expiry">Expiry</label>
                                        <input
                                            type="text"
                                            id="expiry"
                                            value={expiry}
                                            onChange={(e) => setExpiry(e.target.value)}
                                            className="w-full p-3 bg-primary rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent"
                                            placeholder="MM/YY"
                                            required
                                        />
                                    </div>
                                    <div className="w-1/2">
                                        <label className="block text-sm font-medium text-text-secondary mb-1" htmlFor="cvv">CVV</label>
                                        <div className="relative">
                                            <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                                            <input
                                                type="text"
                                                id="cvv"
                                                value={cvv}
                                                onChange={(e) => setCvv(e.target.value)}
                                                className="w-full p-3 pl-10 bg-primary rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent"
                                                placeholder="XXX"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {selectedPaymentMethod === 'upi' && (
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-text-secondary mb-1" htmlFor="upiId">Enter UPI ID</label>
                                <input
                                    type="text"
                                    id="upiId"
                                    value={upiId}
                                    onChange={(e) => setUpiId(e.target.value)}
                                    className="w-full p-3 bg-primary rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent"
                                    placeholder="yourname@bank"
                                    required
                                />
                            </div>
                        )}

                        {paymentError && (
                            <p className="text-red-400 text-center mb-4">{paymentError}</p>
                        )}

                        <button
                            type="submit"
                            className={`w-full py-4 rounded-full font-bold text-lg transition duration-300 ${isLoading ? 'bg-gray-600 text-gray-400 cursor-not-allowed' : 'bg-accent text-white hover:bg-red-700 transform hover:scale-105'}`}
                            disabled={isLoading}
                        >
                            {getButtonText()}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;