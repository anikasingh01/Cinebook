import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Header';
import HomePage from './HomePage';
import MovieDetail from './MovieDetail';
import BookingPage from './BookingPage';
import PaymentPage from './PaymentPage';
import ConfirmationPage from './ConfirmationPage';
import LocationModal from './LocationModal';
import YourOrdersPage from './YourOrdersPage';
import AuthForm from './AuthForm';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState({ name: 'Select City' });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'light' ? false : true;
  });

  const toggleDarkMode = () => {
    setIsDarkMode(prevMode => !prevMode);
  };
  
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
    setIsLocationOpen(false);
  };

  const user = { name: 'Arjun Chauhan' }; // Mock user for now

  return (
    <Router>
        {/* ADD these classes to the main div: min-h-screen bg-primary text-text */}
        <div className={`${isDarkMode ? '' : 'light'} font-montserrat min-h-screen bg-primary text-text`}>
            <Header 
                onSearch={handleSearch} 
                onClearSearch={handleClearSearch} 
                isDarkMode={isDarkMode} 
                toggleDarkMode={toggleDarkMode}
                onOpenLocationModal={() => setIsLocationOpen(true)}
                user={user}
                selectedLocation={selectedLocation}
            />
            
            {isLocationOpen && (
                <LocationModal
                    setIsLocationOpen={setIsLocationOpen}
                    onLocationSelect={handleLocationSelect}
                />
            )}

            <main className="pt-20">
                <Routes>
                    <Route path="/" element={<HomePage searchQuery={searchQuery} />} />
                    <Route path="/movie/:id" element={<MovieDetail />} />
                    <Route path="/book/:id" element={<BookingPage />} />
                    <Route path="/payment" element={<PaymentPage />} />
                    <Route path="/confirmation" element={<ConfirmationPage />} />
                    <Route path="/dashboard" element={<YourOrdersPage />} />
                    <Route path="/auth" element={<AuthForm />} />
                </Routes>
            </main>
        </div>
    </Router>
  );
}

export default App;