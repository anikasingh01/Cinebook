import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FaStar } from 'react-icons/fa';

const TMDB_API_KEY = "e9fcc4cff69db9177d910eb1c65359b2"; 
const TMDB_BACKDROP_BASE_URL = "https://image.tmdb.org/t/p/original";
const TMDB_POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500";
const TMDB_PROFILE_BASE_URL = "https://image.tmdb.org/t/p/w185";

const MovieDetail = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [credits, setCredits] = useState(null);
    const [similarMovies, setSimilarMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMovieData = async () => {
            try {
                setLoading(true);
                // Fetch movie details
                const movieUrl = `https://api.themoviedb.org/3/movie/${id}?api_key=${TMDB_API_KEY}`;
                const movieResponse = await fetch(movieUrl);
                if (!movieResponse.ok) throw new Error("Failed to fetch movie details.");
                const movieData = await movieResponse.json();
                setMovie(movieData);

                // Fetch movie credits
                const creditsUrl = `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${TMDB_API_KEY}`;
                const creditsResponse = await fetch(creditsUrl);
                if (!creditsResponse.ok) throw new Error("Failed to fetch movie credits.");
                const creditsData = await creditsResponse.json();
                setCredits(creditsData);

                // Fetch similar movies
                const similarUrl = `https://api.themoviedb.org/3/movie/${id}/similar?api_key=${TMDB_API_KEY}`;
                const similarResponse = await fetch(similarUrl);
                if (!similarResponse.ok) throw new Error("Failed to fetch similar movies.");
                const similarData = await similarResponse.json();
                setSimilarMovies(similarData.results.slice(0, 10));

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMovieData();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-text">
                <p>Loading movie details...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center text-red-500">
                <p>Error: {error}</p>
            </div>
        );
    }

    if (!movie) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-400">
                <p>Movie not found.</p>
            </div>
        );
    }

    const releaseYear = movie.release_date ? movie.release_date.substring(0, 4) : 'N/A';
    const tmdbUrl = `https://www.themoviedb.org/movie/${movie.id}`;

    return (
        <div className="bg-primary text-text">
            {/* Hero Section */}
            <div
                className="relative h-screen flex items-center justify-center px-4 md:px-8 lg:px-16"
                style={{ backgroundImage: `url(${TMDB_BACKDROP_BASE_URL}${movie.backdrop_path})` }}
            >
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-black/80 to-transparent"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start max-w-7xl mx-auto space-y-8 md:space-y-0 md:space-x-12">
                    <div className="flex-shrink-0">
                        {movie.poster_path ? (
                            <img
                                src={`${TMDB_POSTER_BASE_URL}${movie.poster_path}`}
                                alt={movie.title}
                                className="w-64 md:w-80 rounded-2xl shadow-3xl transform transition-transform duration-300 hover:scale-105"
                            />
                        ) : (
                            <div className="w-64 md:w-80 h-[380px] bg-secondary rounded-2xl flex items-center justify-center text-text-secondary text-center shadow-3xl">
                                No Poster Available
                            </div>
                        )}
                    </div>
                    <div className="flex flex-col text-center md:text-left">
                        <h1 className="text-5xl md:text-7xl font-bebas tracking-widest text-white animate-fade-in-down">{movie.title} ({releaseYear})</h1>
                        {movie.tagline && <p className="mt-2 text-xl md:text-2xl italic text-gray-300 animate-fade-in-down delay-100">{movie.tagline}</p>}
                        
                        <div className="mt-6 flex items-center justify-center md:justify-start space-x-6 animate-fade-in-down delay-200">
                            <span className="flex items-center text-2xl font-bold text-yellow-400">
                                <FaStar className="mr-2" />
                                {movie.vote_average.toFixed(1)} / 10
                            </span>
                            <span className="text-lg text-text-secondary">
                                {movie.runtime} min
                            </span>
                        </div>
                        
                        <div className="mt-8 animate-fade-in-up delay-300">
                            <h3 className="text-xl font-bold text-white mb-2">Overview</h3>
                            <p className="text-gray-300 max-w-2xl">{movie.overview}</p>
                        </div>
                        
                        <div className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start animate-fade-in-up delay-400">
                            <Link to={`/book/${movie.id}`}>
                                <button className="px-10 py-4 bg-accent text-white font-bold rounded-full hover:bg-red-700 transition duration-300 transform hover:scale-105 animate-pulse-glow">
                                    Book Now
                                </button>
                            </Link>
                            <a href={tmdbUrl} target="_blank" rel="noopener noreferrer">
                                <button className="px-10 py-4 bg-transparent border-2 border-gray-500 text-gray-300 font-bold rounded-full hover:bg-gray-700 transition duration-300 transform hover:scale-105">
                                    View on TMDb
                                </button>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Additional Info Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Cast & Crew Section */}
                {credits && credits.cast && (
                    <div className="mb-12 animate-fade-in-up">
                        <h2 className="text-3xl font-bebas tracking-widest mb-6 text-text-secondary">Top Cast</h2>
                        <div className="flex overflow-x-scroll gap-6 py-4 scrollbar-hide">
                            {credits.cast.slice(0, 10).map(person => (
                                <div key={person.id} className="flex-shrink-0 w-28 text-center">
                                    <img
                                        src={person.profile_path ? `${TMDB_PROFILE_BASE_URL}${person.profile_path}` : "https://via.placeholder.com/185x278.png?text=No+Image"}
                                        alt={person.name}
                                        className="w-28 h-28 object-cover rounded-full mx-auto mb-2 shadow-lg"
                                    />
                                    <p className="font-semibold text-sm text-text truncate">{person.name}</p>
                                    <p className="text-xs text-text-secondary truncate">{person.character}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                {/* Similar Movies Section */}
                {similarMovies.length > 0 && (
                    <div className="animate-fade-in-up">
                        <h2 className="text-3xl font-bebas tracking-widest mb-6 text-text-secondary">You might also like</h2>
                        <div className="flex overflow-x-scroll gap-6 py-4 scrollbar-hide">
                            {similarMovies.map(similarMovie => (
                                <Link to={`/movie/${similarMovie.id}`} key={similarMovie.id} className="flex-shrink-0 w-40 md:w-48 lg:w-56">
                                    <div className="relative rounded-lg overflow-hidden transition-transform transform hover:scale-105 duration-300">
                                        <img
                                            src={similarMovie.poster_path ? `${TMDB_POSTER_BASE_URL}${similarMovie.poster_path}` : "https://via.placeholder.com/500x750.png?text=No+Image"}
                                            alt={similarMovie.title}
                                            className="w-full h-auto rounded-lg shadow-lg"
                                        />
                                        <div className="absolute inset-0 bg-black bg-opacity-40 hover:bg-opacity-70 transition-opacity duration-300"></div>
                                        <div className="absolute bottom-0 left-0 p-3">
                                            <h3 className="text-lg font-bold text-white leading-tight">{similarMovie.title}</h3>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MovieDetail;