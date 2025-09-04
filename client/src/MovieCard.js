import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

const TMDB_POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MovieCard = ({ movie }) => {
    return (
        <Link to={`/movie/${movie.id}`} className="block">
            <div className="relative group rounded-xl overflow-hidden shadow-lg transition-transform transform hover:scale-105 duration-300">
                <img
                    src={movie.poster_path ? `${TMDB_POSTER_BASE_URL}${movie.poster_path}` : "https://via.placeholder.com/500x750.png?text=No+Image"}
                    alt={movie.title}
                    className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-xl font-bold text-white leading-tight mb-2">{movie.title}</h3>
                    <div className="flex items-center text-yellow-400 mb-1">
                        <FaStar className="mr-1" />
                        <span className="text-sm font-semibold">{movie.vote_average.toFixed(1)}/10</span>
                    </div>
                    <p className="text-sm text-gray-300">
                        {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
                    </p>
                </div>
            </div>
        </Link>
    );
};

export default MovieCard;