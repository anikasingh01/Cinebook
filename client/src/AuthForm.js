import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthForm({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    const url = isLogin 
      ? "http://localhost:5000/api/auth/login" 
      : "http://localhost:5000/api/auth/signup";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (res.ok) {
        if (isLogin) {
          onLogin(data);
          navigate("/");
        } else {
          setMsg("Signup successful! You can now log in.");
          setIsLogin(true);
        }
      } else {
        setMsg(data.message || "Something went wrong");
      }
   } catch (err) {
  setMsg(`Error: ${err.message || 'Unknown error'}`);
  console.error("Full error object:", err);
}
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full p-8 rounded-2xl shadow-3xl bg-secondary bg-opacity-80 backdrop-filter backdrop-blur-lg border border-gray-700 animate-fade-in-down">
        <h2 className="text-5xl font-bebas text-center mb-8 text-white tracking-widest animate-fade-in-down delay-100">{isLogin ? "Login" : "Sign Up"}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full p-4 bg-primary border border-gray-600 rounded-lg text-text placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-4 bg-primary border border-gray-600 rounded-lg text-text placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full p-4 bg-primary border border-gray-600 rounded-lg text-text placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
          />
          <button
            type="submit"
            className="w-full bg-accent hover:bg-red-700 text-white font-semibold text-lg py-4 rounded-lg shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>
        
        {msg && <p className={`mt-6 text-center ${msg.includes("successful") ? "text-green-400" : "text-red-400"}`}>{msg}</p>}
        
        <p className="text-center mt-6 text-text-secondary">
          <span
            className="text-accent hover:text-red-300 cursor-pointer text-sm font-semibold transition-colors duration-300"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
          </span>
        </p>
      </div>
    </div>
  );
}