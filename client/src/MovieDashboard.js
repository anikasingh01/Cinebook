import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// Replace with your TMDb API key
const TMDB_API_KEY = "e9fcc4cff69db9177d910eb1c65359b2";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export default function Dashboard({ onLogout }) {
  const [user, setUser] = useState(null);
  const [movies, setMovies] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const navigate = useNavigate();

  // Fetch user data and movies from the TMDb API on component load
  useEffect(() => {
    const fetchUserDataAndMovies = async () => {
      try {
        const userData = localStorage.getItem("user");
        const token = localStorage.getItem("token");

        if (userData) {
          setUser(JSON.parse(userData));
        }

        if (token) {
          // Fetch popular movies from TMDb API
          const tmdbRes = await fetch(
            `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}`
          );

          if (tmdbRes.ok) {
            const tmdbData = await tmdbRes.json();
            setMovies(tmdbData.results);
          } else {
            console.error("Failed to fetch movies from TMDb:", tmdbRes.statusText);
          }
        } else {
          // If no token, log out the user
          onLogout();
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchUserDataAndMovies();
  }, [onLogout]);

  // Handle logout
  const handleLogout = () => {
    onLogout();
    navigate("/auth");
  };

  // Handle form changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle adding a movie (this will now be local to the UI)
  const handleAddMovie = () => {
    const newLocalMovie = {
      id: Date.now(), // Use a unique key
      title: form.title,
      description: form.description
    };
    setMovies([newLocalMovie, ...movies]); // Add new movie to the beginning of the list
    setForm({ title: "", description: "" });
  };

  if (!user) return <h2 className="text-xl">Please log in to view your dashboard.</h2>;

  return (
    <div className="max-w-4xl mx-auto my-8 p-6 bg-secondary rounded-lg shadow-lg animate-fade-in-down">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bebas tracking-widest text-white">Welcome, {user.name}</h2>
        <button
          onClick={handleLogout}
          className="bg-accent hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-full shadow transition duration-300"
        >
          Logout
        </button>
      </div>

      <h3 className="text-2xl font-bold mb-4 text-white">Popular Movies</h3>
      {movies.length > 0 ? (
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {movies.map((m) => (
            <li key={m.id} className="bg-primary rounded-lg shadow-xl overflow-hidden border border-gray-700 hover:border-accent transition-all duration-300 transform hover:scale-105">
              {m.poster_path ? (
                <img
                  src={`${TMDB_IMAGE_BASE_URL}${m.poster_path}`}
                  alt={m.title}
                  className="w-full h-auto"
                />
              ) : (
                <div className="w-full h-64 bg-gray-700 flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}
              <div className="p-4">
                <strong className="text-md font-semibold line-clamp-2 text-white">{m.title}</strong>
                <p className="text-sm text-gray-400 mt-1">Release: {m.release_date}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-400">No popular movies found.</p>
      )}

      <h3 className="text-2xl font-bold mt-12 mb-4 text-white">Add a Local Movie</h3>
      <div className="space-y-4 mb-8">
        <input
          type="text"
          name="title"
          placeholder="Movie title"
          value={form.title}
          onChange={handleChange}
          className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <textarea
          name="description"
          placeholder="Movie description (optional)"
          value={form.description}
          onChange={handleChange}
          className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:ring-2 focus:ring-accent"
        ></textarea>
        <button
          onClick={handleAddMovie}
          className="w-full bg-accent hover:bg-red-700 text-white font-semibold py-3 rounded shadow transition duration-300"
        >
          Add Movie
        </button>
      </div>
    </div>
  );
}