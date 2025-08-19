import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import signup from '../assets/signup.png';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const response = await fetch("http://127.0.0.1:8000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
  
      const data = await response.json();
  
      if (response.ok) {
        // ✅ Token store
        localStorage.setItem("token", data.access_token);
        localStorage.setItem("user", JSON.stringify(data.user));
        
        navigate("/dashboard"); 
      } else {
        setError(data.message || "Invalid login");
      }
    } catch (err) {
      setError("Something went wrong!");
    }
  };

  return (
    <div className="flex flex-col items-center xl:items-start 2xl:items-center justify-center mb-16 mt-10">
      <main className="flex flex-wrap justify-center lg:gap-1 xl:gap-20">

        <img src={signup} alt="Signup" className="xl:w-[800px] h-auto bg-black" />

        <div className="flex items-center justify-center bg-white">
          <form className="p-10 w-full max-w-sm" onSubmit={handleSubmit}>
            <h2 className="text-3xl font-bold mb-10 text-center text-black">Login</h2>

            {error && <p className="text-red-600 text-center mb-4">{error}</p>}

            <div className="mb-6">
              <label className="block text-black text-sm">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border-b border-gray-400 focus:outline-none focus:border-black text-black pb-2 bg-transparent" required />
            </div>

            <div className="mb-8">
              <label className="block text-black text-sm">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border-b border-gray-400 focus:outline-none focus:border-black text-black pb-2 bg-transparent" required />
            </div>

            <button type="submit" className="w-full bg-black text-white py-3 rounded-md hover:opacity-90 transition duration-300">
              Login
            </button>

            <p className="text-center text-sm text-gray-600 mt-6">
              Don't have an account?{" "}
              <Link to="/" className="text-black font-medium hover:underline">Sign Up</Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Login;
