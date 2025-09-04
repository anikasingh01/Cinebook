import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaSun, FaMoon, FaSearch, FaTimes, FaChevronDown, FaMapMarkerAlt, FaUserCircle } from 'react-icons/fa';

const Header = ({
    onSearch,
    onClearSearch,
    isDarkMode,
    toggleDarkMode,
    onOpenLocationModal,
    user,
    onLogout,
    selectedLocation
}) => {
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        onSearch(searchQuery);
        navigate('/');
    };

    const handleClearSearch = () => {
        setSearchQuery("");
        onClearSearch();
    };

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-secondary bg-opacity-90 backdrop-filter backdrop-blur-md shadow-lg py-3">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                <Link to="/" className="text-3xl font-bebas text-accent tracking-[.25em] hover:text-white transition-colors duration-300">
                    CINEBOOK
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex flex-grow items-center justify-center space-x-6">
                    <form onSubmit={handleSearchSubmit} className="relative flex-grow max-w-lg">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search for movies..."
                            className="w-full bg-primary rounded-full py-2 pl-10 pr-4 text-text placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
                        />
                        {searchQuery ? (
                            <button
                                type="button"
                                onClick={handleClearSearch}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-accent"
                            >
                                <FaTimes size={16} />
                            </button>
                        ) : (
                            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
                        )}
                    </form>
                </div>
                
                {/* Desktop Buttons */}
                <div className="hidden md:flex items-center space-x-4">
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 rounded-full text-text-secondary hover:text-accent transition duration-300"
                    >
                        {isDarkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
                    </button>
                    
                    <button
                        onClick={onOpenLocationModal}
                        className="flex items-center text-text-secondary font-medium p-2 rounded-lg hover:bg-primary transition duration-300"
                    >
                        <FaMapMarkerAlt className="mr-2 text-accent" />
                        {selectedLocation?.name || 'Select Location'}
                        <FaChevronDown className="ml-2 transition-transform duration-300" />
                    </button>
                    
                    {user ? (
                        <div className="text-white font-medium p-2">
                            <Link to="/dashboard" className="flex items-center hover:text-accent transition duration-300">
                                <FaUserCircle className="inline-block mr-2" />
                                Welcome, {user.name}
                            </Link>
                        </div>
                    ) : (
                        <button
                            onClick={() => navigate('/auth')}
                            className="bg-accent hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-full transition duration-300"
                        >
                            Login
                        </button>
                    )}
                </div>

                {/* Mobile Hamburger & Dark Mode */}
                <div className="md:hidden flex items-center space-x-4">
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 rounded-full text-text-secondary hover:text-accent transition duration-300"
                    >
                        {isDarkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
                    </button>
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-text-secondary">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-secondary shadow-inner pb-4 mt-2">
                    <nav className="flex flex-col items-center space-y-4">
                        <form onSubmit={handleSearchSubmit} className="relative w-full px-4">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search for movies..."
                                className="w-full bg-primary rounded-full py-2 pl-10 pr-4 text-text placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
                            />
                            <FaSearch className="absolute left-7 top-1/2 transform -translate-y-1/2 text-text-secondary" />
                        </form>
                        <button
                            onClick={() => { onOpenLocationModal(); setIsMobileMenuOpen(false); }}
                            className="flex items-center text-text-secondary font-medium p-2 rounded-lg hover:bg-primary transition duration-300"
                        >
                            <FaMapMarkerAlt className="mr-2 text-accent" />
                            {selectedLocation?.name || 'Select Location'}
                        </button>
                        {user ? (
                            <>
                                <button
                                    onClick={() => { navigate('/dashboard'); setIsMobileMenuOpen(false); }}
                                    className="w-full text-center bg-accent hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-full transition duration-300"
                                >
                                    My Dashboard
                                </button>
                                <button
                                    onClick={() => { onLogout(); setIsMobileMenuOpen(false); navigate('/auth'); }}
                                    className="w-full text-center bg-accent hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-full transition duration-300"
                                >
                                    Sign Out
                                </button>
                            </>
                        ) : (
                            <button
                                onClick={() => { navigate('/auth'); setIsMobileMenuOpen(false); }}
                                className="w-full text-center bg-accent hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-full transition duration-300"
                            >
                                Login
                            </button>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;