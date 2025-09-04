import React, { useState } from 'react';
import { FaTimes, FaMapMarkerAlt, FaLocationArrow, FaSearch } from 'react-icons/fa';

const LocationModal = ({ setIsLocationOpen, onLocationSelect }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [status, setStatus] = useState('');

    const popularCities = [
        'Mumbai', 'Delhi-NCR', 'Bengaluru', 'Hyderabad', 'Chandigarh', 
        'Ahmedabad', 'Chennai', 'Pune', 'Kolkata', 'Kochi'
    ];
    
    const handleDetectLocation = () => {
        setStatus('Detecting your location...');
        if (!navigator.geolocation) {
            setStatus('Geolocation is not supported by your browser.');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                // In a real app, you would use a geocoding API to get a city name from these coordinates.
                // For this example, we'll set a placeholder and then pass it to the parent.
                setStatus('Location detected!');
                onLocationSelect({ name: 'Your Current Location', lat: latitude, lon: longitude });
                setIsLocationOpen(false);
            },
            () => {
                setStatus('Unable to retrieve your location. Please ensure location services are enabled.');
            }
        );
    };

    const handleSearch = () => {
        if (searchTerm.trim()) {
            setStatus(`Searching for "${searchTerm}"...`);
            onLocationSelect({ name: searchTerm });
            setIsLocationOpen(false);
        }
    };

    // New handler function for popular cities
    const handlePopularCitySelect = (city) => {
        onLocationSelect({ name: city });
        setIsLocationOpen(false);
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fade-in">
            <div className="bg-secondary text-white p-6 rounded-lg shadow-xl max-w-lg w-full transform scale-95 transition-transform duration-300">
                <div className="flex justify-between items-center border-b border-gray-600 pb-3 mb-4">
                    <h3 className="text-xl font-bold">Search for your city</h3>
                    <button onClick={() => setIsLocationOpen(false)} className="text-gray-400 hover:text-white transition-colors duration-200">
                        <FaTimes size={20} />
                    </button>
                </div>

                <div className="flex flex-col space-y-4">
                    {/* Search bar */}
                    <div className="relative">
                        <input 
                            type="text" 
                            placeholder="Search for a city..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            className="w-full pl-10 pr-4 py-2 border border-gray-600 rounded-md bg-primary text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent" 
                        />
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>

                    {/* Detect location button */}
                    <button
                        onClick={handleDetectLocation}
                        className="flex items-center justify-center space-x-2 w-full p-2 rounded-md bg-primary text-gray-300 hover:bg-accent hover:text-white transition-colors duration-200"
                    >
                        <FaLocationArrow />
                        <span>Detect my location</span>
                    </button>
                    
                    {status && <p className="text-sm text-center text-gray-400">{status}</p>}

                    {/* Popular cities grid */}
                    <div>
                        <p className="text-sm font-semibold mb-2 text-gray-300">Popular Cities</p>
                        <div className="grid grid-cols-5 gap-4 text-center">
                            {popularCities.map((city, index) => (
                                <div 
                                    key={index} 
                                    onClick={() => handlePopularCitySelect(city)}
                                    className="flex flex-col items-center p-2 rounded-md cursor-pointer hover:bg-primary transition-colors duration-200"
                                >
                                    <div className="bg-primary rounded-full p-3 mb-1">
                                        <FaMapMarkerAlt className="text-accent" />
                                    </div>
                                    <span className="text-sm font-medium">{city}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {/* View all cities button */}
                    <button className="text-center w-full mt-4 text-accent hover:text-red-700 font-medium">
                        View All Cities
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LocationModal;