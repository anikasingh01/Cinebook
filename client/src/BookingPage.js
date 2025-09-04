import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaChair } from 'react-icons/fa';

const TMDB_API_KEY = "e9fcc4cff69db9177d910eb1c65359b2";
const TMDB_POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500";

// Prices for different seat categories
const PRICE_GOLD = 350;
const PRICE_SILVER = 250;

// Mock data for showtimes and seats. In a real app, this would come from a backend API.
const mockShowtimeData = {
    theaters: [
        { id: 1, name: "Cinebook Cinemas - Sector 17", showtimes: ["10:00 AM", "01:30 PM", "05:00 PM", "09:00 PM"] },
        { id: 2, name: "Galaxy Multiplex - Main Road", showtimes: ["10:30 AM", "02:00 PM", "05:30 PM", "09:30 PM"] },
    ],
    seatLayout: {
        gold: [
            { row: 'A', seats: [1, 1, 1, 1, 1, 1, 2, 2, 1, 1, 1, 1, 1, 2] },
            { row: 'B', seats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
            { row: 'C', seats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
        ],
        silver: [
            { row: 'D', seats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
            { row: 'E', seats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
            { row: 'F', seats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
            { row: 'G', seats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
            { row: 'H', seats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
        ]
    }
};

const BookingPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [selectedTheater, setSelectedTheater] = useState(mockShowtimeData.theaters[0]);
    const [selectedShowtime, setSelectedShowtime] = useState(mockShowtimeData.theaters[0].showtimes[0]);
    const [seatLayout, setSeatLayout] = useState(mockShowtimeData.seatLayout);

    useEffect(() => {
        const fetchMovieDetail = async () => {
            try {
                setLoading(true);
                const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${TMDB_API_KEY}`;
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error("Failed to fetch movie details.");
                }
                const data = await response.json();
                setMovie(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchMovieDetail();
    }, [id]);

    const handleSeatClick = (category, row, seatIndex) => {
        const seatId = `${row}-${seatIndex}`;
        let newSeatLayout = {
            gold: seatLayout.gold.map(r => ({ ...r, seats: [...r.seats] })),
            silver: seatLayout.silver.map(r => ({ ...r, seats: [...r.seats] })),
        };
    
        const categorySeats = newSeatLayout[category].find(r => r.row === row)?.seats;
        if (!categorySeats || categorySeats[seatIndex] === undefined) return;
    
        const isBooked = categorySeats[seatIndex] === 2;
    
        if (isBooked) {
            return;
        }
    
        setSelectedSeats(prevSeats => {
            if (prevSeats.includes(seatId)) {
                categorySeats[seatIndex] = 1;
                setSeatLayout(newSeatLayout);
                return prevSeats.filter(seat => seat !== seatId);
            } else {
                categorySeats[seatIndex] = 0;
                setSeatLayout(newSeatLayout);
                return [...prevSeats, seatId];
            }
        });
    };
    
    const getSeatStatus = (category, row, seatIndex) => {
        const categorySeats = seatLayout[category].find(r => r.row === row)?.seats;
        if (!categorySeats || categorySeats[seatIndex] === undefined) return null;
        return categorySeats[seatIndex];
    };

    const handleTheaterChange = (e) => {
        const newTheaterId = parseInt(e.target.value);
        const newTheater = mockShowtimeData.theaters.find(t => t.id === newTheaterId);
        if (newTheater) {
            setSelectedTheater(newTheater);
            setSelectedShowtime(newTheater.showtimes[0]);
            setSelectedSeats([]);
            setSeatLayout(mockShowtimeData.seatLayout);
        }
    };

    const handleShowtimeChange = (showtime) => {
        setSelectedShowtime(showtime);
        setSelectedSeats([]);
        setSeatLayout(mockShowtimeData.seatLayout);
    };

    const calculateTotalPrice = () => {
        let total = 0;
        selectedSeats.forEach(seatId => {
            const row = seatId.split('-')[0];
            if (['A', 'B', 'C'].includes(row)) {
                total += PRICE_GOLD;
            } else {
                total += PRICE_SILVER;
            }
        });
        return total;
    };

    const handleProceedToPay = () => {
        const bookingDetails = {
            movie,
            selectedSeats,
            totalPrice: calculateTotalPrice(),
            selectedTheater,
            selectedShowtime
        };
        navigate('/payment', { state: { bookingDetails } });
    };

    const totalPrice = calculateTotalPrice();
    const totalTickets = selectedSeats.length;

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-text">
                <p>Loading booking details...</p>
            </div>
        );
    }

    if (error || !movie) {
        return (
            <div className="min-h-screen flex items-center justify-center text-red-500">
                <p>Error: {error}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-primary text-text animate-fade-in-down">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                
                {/* Movie Info & Showtime Selection */}
                <div className="bg-secondary rounded-xl p-6 shadow-xl mb-12">
                    <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8">
                        {movie.poster_path && (
                            <img
                                src={`${TMDB_POSTER_BASE_URL}${movie.poster_path}`}
                                alt={movie.title}
                                className="w-32 h-48 rounded-lg shadow-lg flex-shrink-0"
                            />
                        )}
                        <div className="text-center md:text-left flex-grow">
                            <h1 className="text-3xl md:text-4xl font-bebas tracking-widest text-white">{movie.title}</h1>
                            <p className="text-sm text-text-secondary mt-1">{movie.tagline}</p>

                            <div className="mt-6">
                                <h3 className="text-lg font-bold mb-2">Select Theater & Showtime</h3>
                                <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                                    <select
                                        className="bg-primary p-2 rounded-md text-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
                                        value={selectedTheater.id}
                                        onChange={handleTheaterChange}
                                    >
                                        {mockShowtimeData.theaters.map(theater => (
                                            <option key={theater.id} value={theater.id}>{theater.name}</option>
                                        ))}
                                    </select>

                                    <div className="flex flex-wrap gap-2">
                                        {selectedTheater.showtimes.map(showtime => (
                                            <button
                                                key={showtime}
                                                onClick={() => handleShowtimeChange(showtime)}
                                                className={`py-2 px-4 rounded-full text-sm font-semibold transition-colors duration-300 ${
                                                    selectedShowtime === showtime
                                                        ? 'bg-accent text-white'
                                                        : 'bg-primary text-text-secondary hover:bg-gray-700'
                                                }`}
                                            >
                                                {showtime}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Seat Selection Grid */}
                <div className="bg-secondary rounded-xl p-6 shadow-xl mb-12">
                    <h2 className="text-2xl font-bebas tracking-widest mb-6 text-white text-center">Select Your Seats</h2>

                    {/* Screen */}
                    <div className="bg-gray-800 text-white text-center py-2 px-4 rounded-lg mb-8 shadow-inner">
                        <span className="text-lg font-semibold">SCREEN</span>
                    </div>

                    {/* Gold Section */}
                    <div className="mb-8">
                        <div className="flex items-center justify-center mb-4">
                            <span className="text-lg font-bold text-yellow-400 mr-2">GOLD</span>
                            <span className="text-sm text-text-secondary">({PRICE_GOLD} INR per ticket)</span>
                        </div>
                        {seatLayout.gold.map((row, rowIndex) => (
                            <div key={row.row} className="flex items-center justify-center my-2">
                                <span className="text-text-secondary w-8 text-center font-bold mr-2">{row.row}</span>
                                <div className="flex gap-2">
                                    {row.seats.map((seatStatus, seatIndex) => (
                                        <div
                                            key={`${row.row}-${seatIndex}`}
                                            className={`
                                                w-8 h-8 rounded-md flex items-center justify-center cursor-pointer transition-colors duration-200
                                                ${getSeatStatus('gold', row.row, seatIndex) === 2 ? 'bg-gray-600 cursor-not-allowed' : ''}
                                                ${getSeatStatus('gold', row.row, seatIndex) === 0 ? 'bg-green-500' : ''}
                                                ${getSeatStatus('gold', row.row, seatIndex) === 1 ? 'bg-gray-700 hover:bg-gray-500' : ''}
                                            `}
                                            onClick={() => handleSeatClick('gold', row.row, seatIndex)}
                                        >
                                            <span className="text-xs font-semibold text-white">
                                                {seatIndex + 1}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Silver Section */}
                    <div>
                        <div className="flex items-center justify-center mb-4">
                            <span className="text-lg font-bold text-gray-400 mr-2">SILVER</span>
                            <span className="text-sm text-text-secondary">({PRICE_SILVER} INR per ticket)</span>
                        </div>
                        {seatLayout.silver.map((row, rowIndex) => (
                            <div key={row.row} className="flex items-center justify-center my-2">
                                <span className="text-text-secondary w-8 text-center font-bold mr-2">{row.row}</span>
                                <div className="flex gap-2">
                                    {row.seats.map((seatStatus, seatIndex) => (
                                        <div
                                            key={`${row.row}-${seatIndex}`}
                                            className={`
                                                w-8 h-8 rounded-md flex items-center justify-center cursor-pointer transition-colors duration-200
                                                ${getSeatStatus('silver', row.row, seatIndex) === 2 ? 'bg-gray-600 cursor-not-allowed' : ''}
                                                ${getSeatStatus('silver', row.row, seatIndex) === 0 ? 'bg-green-500' : ''}
                                                ${getSeatStatus('silver', row.row, seatIndex) === 1 ? 'bg-gray-700 hover:bg-gray-500' : ''}
                                            `}
                                            onClick={() => handleSeatClick('silver', row.row, seatIndex)}
                                        >
                                            <span className="text-xs font-semibold text-white">
                                                {seatIndex + 1}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Legend */}
                    <div className="flex justify-center flex-wrap items-center space-x-4 mt-8">
                        <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 bg-gray-700 rounded-sm"></div>
                            <span className="text-sm">Available</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 bg-green-500 rounded-sm"></div>
                            <span className="text-sm">Selected</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 bg-gray-600 rounded-sm"></div>
                            <span className="text-sm">Booked</span>
                        </div>
                    </div>
                </div>

                {/* Booking Summary */}
                <div className="bg-secondary rounded-xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between">
                    <div className="text-center md:text-left mb-4 md:mb-0">
                        <h3 className="text-xl font-bold">Total: ₹{totalPrice}</h3>
                        <p className="text-sm text-text-secondary">{totalTickets} {totalTickets === 1 ? 'Ticket' : 'Tickets'}</p>
                    </div>
                    <button
                        className="px-8 py-4 bg-accent text-white font-bold rounded-full hover:bg-red-700 transition duration-300 transform hover:scale-105"
                        disabled={totalTickets === 0}
                        onClick={handleProceedToPay}
                    >
                        Proceed to Pay
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;