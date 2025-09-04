import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';

const ConfirmationPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Correctly extract the 'bookingDetails' object from the state
    const { bookingDetails } = location.state || {};
    const [booking, setBooking] = useState(null);

    useEffect(() => {
        // First, check if new booking details were passed via navigation
        if (bookingDetails) {
            const newBooking = {
                id: Date.now(),
                movieTitle: bookingDetails.movie?.title,
                showtime: bookingDetails.selectedShowtime,
                theater: bookingDetails.selectedTheater?.name,
                seats: bookingDetails.selectedSeats.map(seat => seat.split('-')[0] + (parseInt(seat.split('-')[1]) + 1)),
                totalPrice: bookingDetails.totalPrice,
                date: new Date().toLocaleDateString(),
            };

            const existingBookings = JSON.parse(localStorage.getItem('bookedMovies')) || [];
            const updatedBookings = [newBooking, ...existingBookings];
            
            localStorage.setItem('bookedMovies', JSON.stringify(updatedBookings));
            
            setBooking(newBooking);
        } else {
            // If no new booking details, try to load the most recent one from localStorage
            const existingBookings = JSON.parse(localStorage.getItem('bookedMovies')) || [];
            if (existingBookings.length > 0) {
                setBooking(existingBookings[0]); // Load the most recent booking
            }
        }
    }, [bookingDetails]);

    if (!booking) {
        return (
            <div className="min-h-screen flex items-center justify-center text-center">
                <div className="bg-secondary p-8 rounded-lg shadow-xl text-white max-w-md w-full">
                    <h2 className="text-3xl font-bold text-red-500 mb-4">Booking Not Found</h2>
                    <p className="text-gray-400">
                        Please return to the booking page to complete a new order.
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        className="mt-6 bg-accent text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-red-700 transition duration-300"
                    >
                        Go to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center text-center bg-primary">
            <div className="p-8 bg-secondary rounded-lg shadow-lg text-center max-w-lg w-full">
                <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-white mb-2">Booking Confirmed!</h2>
                <p className="text-gray-400 mb-6">Thank you for your order.</p>

                <div className="border-t border-gray-600 pt-6 text-left space-y-3">
                    <p className="text-xl font-semibold text-white">{booking.movieTitle}</p>
                    <p className="text-lg text-gray-300">
                        <span className="font-medium text-text-secondary">Theater:</span> {booking.theater}
                    </p>
                    <p className="text-lg text-gray-300">
                        <span className="font-medium text-text-secondary">Showtime:</span> {booking.showtime}
                    </p>
                    <p className="text-lg text-gray-300">
                        <span className="font-medium text-text-secondary">Seats:</span> {booking.seats.join(', ')}
                    </p>
                    <p className="text-lg text-gray-300">
                        <span className="font-medium text-text-secondary">Total Price:</span> ₹{booking.totalPrice}
                    </p>
                </div>
                
                <button
                    onClick={() => navigate('/')}
                    className="mt-6 bg-accent text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-red-700 transition duration-300"
                >
                    Return to Home
                </button>
            </div>
        </div>
    );
};

export default ConfirmationPage;