import React, { useState, useEffect } from 'react';

const YourOrdersPage = () => {
    const [bookedMovies, setBookedMovies] = useState([]);

    useEffect(() => {
        // Retrieve booked movies from localStorage on component mount
        const storedBookings = JSON.parse(localStorage.getItem('bookedMovies')) || [];
        setBookedMovies(storedBookings);
    }, []);

    return (
        <div className="p-8 bg-secondary text-white rounded-lg shadow-lg">
            <h2 className="text-3xl font-bold mb-6">Your Orders</h2>
            
            {bookedMovies.length === 0 ? (
                <div className="text-center text-gray-400 p-8">
                    <p>You have no bookings yet.</p>
                    <p className="mt-2">Book a movie to see your orders here!</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {bookedMovies.map((booking) => (
                        <div key={booking.id} className="bg-gray-800 p-6 rounded-lg flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-semibold text-accent">{booking.movieTitle}</h3>
                                <p className="text-gray-400">Showtime: {booking.showtime}</p>
                                <p className="text-sm text-gray-500">Booked on: {booking.date}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xl font-bold">₹{booking.totalPrice}</p>
                                <p className="text-sm text-gray-400">{booking.tickets} Tickets</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default YourOrdersPage;