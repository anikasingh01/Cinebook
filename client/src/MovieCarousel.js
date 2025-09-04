import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import MovieCard from './MovieCard';

const TMDB_API_KEY = "e9fcc4cff69db9177d910eb1c65359b2";

const MovieCarousel = ({ title, category, searchQuery }) => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const carouselRef = React.useRef(null);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                setLoading(true);
                const url = searchQuery 
                    ? `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${searchQuery}`
                    : `https://api.themoviedb.org/3/movie/${category}?api_key=${TMDB_API_KEY}`;
                
                const tmdbRes = await fetch(url);
                if (!tmdbRes.ok) {
                    throw new Error(`Failed to fetch movies: ${tmdbRes.statusText}`);
                }
                const tmdbData = await tmdbRes.json();
                setMovies(tmdbData.results);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchMovies();
    }, [category, searchQuery]);

    const scroll = (direction) => {
        if (carouselRef.current) {
            const scrollAmount = carouselRef.current.clientWidth * 0.8;
            if (direction === 'left') {
                carouselRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    if (loading) return <p className="text-center text-gray-400 mt-8">Loading movies...</p>;
    if (error) return <p className="text-center text-red-500 mt-8">Error: {error}</p>;

    return (
        <div className="my-12 animate-fade-in-up">
            <h2 className="text-3xl font-bebas tracking-widest mb-6 text-text">{title}</h2>
            
            <div className="relative">
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-secondary bg-opacity-70 p-3 rounded-full text-text-secondary z-10 transition-all duration-300 hover:bg-accent hover:text-white focus:outline-none"
                >
                    <FaChevronLeft size={24} />
                </button>
                <div 
                    ref={carouselRef}
                    className="flex overflow-x-scroll gap-6 py-4 scrollbar-hide"
                >
                    {movies.length > 0 ? (
                        movies.map((movie) => (
                            <div key={movie.id} className="flex-shrink-0 w-40 md:w-48 lg:w-56">
                                <MovieCard movie={movie} />
                            </div>
                        ))
                    ) : (
                        <p className="text-text-secondary text-center w-full">No movies found.</p>
                    )}
                </div>
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-secondary bg-opacity-70 p-3 rounded-full text-text-secondary z-10 transition-all duration-300 hover:bg-accent hover:text-white focus:outline-none"
                >
                    <FaChevronRight size={24} />
                </button>
            </div>
        </div>
    );
};

export default MovieCarousel;