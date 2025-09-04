import React from "react";
import Hero from "./Hero";
import MovieCarousel from './MovieCarousel';

const HomePage = ({ searchQuery }) => {
  return (
    <div className="min-h-screen bg-primary text-text">
      {searchQuery ? (
        <div className="max-w-7xl mx-auto py-12 sm:px-6 lg:px-8 animate-fade-in-down">
          <MovieCarousel
            title={`Search Results for "${searchQuery}"`}
            searchQuery={searchQuery}
          />
        </div>
      ) : (
        <>
          <Hero />
          <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            <MovieCarousel title="Trending Movies" category="popular" />
            <MovieCarousel title="Top Rated" category="top_rated" />
            <MovieCarousel title="Upcoming" category="upcoming" />
          </div>
        </>
      )}
    </div>
  );
};

export default HomePage;