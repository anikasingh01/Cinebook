import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const featuredMovies = [
  {
    title: "How to Train Your Dragon",
    tagline: "The legend is real.",
    description: "On the rugged isle of Berk, where Vikings and dragons have been bitter enemies for generations, Hiccup stands apart, defying centuries of tradition when he befriends Toothless, a feared Night Fury dragon. Their unlikely bond reveals the true nature of dragons, challenging the very foundations of Viking society.",
    imageUrl: "https://image.tmdb.org/t/p/original/d8WJ9qHh2k933L5G9F2d9j8vGvI.jpg",
    link: "/movie/10202"
  },
  {
    title: "Avengers: Endgame",
    tagline: "Part of the journey is the end.",
    description: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
    imageUrl: "https://image.tmdb.org/t/p/original/bKPtXn9lLkZ5p1Ugbj2g57GgCqK.jpg",
    link: "/movie/299534"
  },
  {
    title: "The Batman",
    tagline: "Unmask the truth.",
    description: "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.",
    imageUrl: "https://image.tmdb.org/t/p/original/5P8SmMzSNYikfXhA8uVpCAzaJqj.jpg",
    link: "/movie/414906"
  },
];

const Hero = () => {
  const [currentMovieIndex, setCurrentMovieIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMovieIndex((prevIndex) => (prevIndex + 1) % featuredMovies.length);
    }, 5000); // Change movie every 5 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  const currentMovie = featuredMovies[currentMovieIndex];

  return (
    <div
      className="relative h-[85vh] bg-cover bg-center transition-all duration-500 ease-in-out"
      style={{ backgroundImage: `url('${currentMovie.imageUrl}')` }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-black/70 to-transparent"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-full">
        <div className="text-white max-w-lg">
          <p className="text-xl font-semibold text-accent animate-fade-in-down">{currentMovie.tagline}</p>
          <h1 className="text-6xl md:text-8xl font-bebas tracking-widest mt-2 leading-tight animate-fade-in-down delay-100">{currentMovie.title}</h1>
          <p className="mt-4 text-lg text-gray-300 line-clamp-3 animate-fade-in-down delay-200">{currentMovie.description}</p>
          <Link to={currentMovie.link}>
            <button className="mt-6 px-10 py-4 bg-accent text-white font-bold rounded-full hover:bg-red-700 transition duration-300 transform hover:scale-105 animate-pulse-glow">
              Watch Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;