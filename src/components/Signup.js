import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import signup from '../assets/signup.png';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
  
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/signup', formData);
      console.log("Signup Response:", res);
  
      // ✅ Token store karo
      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
  
      alert(res.data.message);
      navigate("/dashboard"); // Signup ke baad redirect
    } catch (err) {
      console.log("Signup Error:", err);
      if (err.response?.data?.errors) {
        alert(JSON.stringify(err.response.data.errors));
      } else {
        alert("Signup failed");
      }
    }
  };
  

  return (
    <div className="flex flex-col items-center xl:items-start 2xl:items-center justify-center mb-16 mt-10">
      <main className="flex flex-wrap justify-center lg:gap-1 xl:gap-20">
        
        <img src={signup} alt="Signup" className="xl:w-[800px] h-auto bg-black" />

        <div className="flex items-center justify-center bg-white">
          <form onSubmit={handleSignup} className="p-10 w-full max-w-sm">
            <h2 className="text-3xl font-bold mb-10 text-center text-black">Create an Account</h2>

            <div className="mb-6">
              <label className="block text-black text-sm">First Name</label>
              <input type="text" name="firstname" value={formData.firstname} onChange={handleChange} className="w-full border-b border-gray-400 focus:outline-none focus:border-black text-black pb-2 bg-transparent" required />
            </div>

            <div className="mb-6">
              <label className="block text-black text-sm">Last Name</label>
              <input type="text" name="lastname" value={formData.lastname} onChange={handleChange} className="w-full border-b border-gray-400 focus:outline-none focus:border-black text-black pb-2 bg-transparent" required />
            </div>

            <div className="mb-6">
              <label className="block text-black text-sm">Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full border-b border-gray-400 focus:outline-none focus:border-black text-black pb-2 bg-transparent" required />
            </div>

            <div className="mb-8">
              <label className="block text-black text-sm">Password</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full border-b border-gray-400 focus:outline-none focus:border-black text-black pb-2 bg-transparent" required />
            </div>

            <button type="submit" className="w-full bg-black text-white py-3 rounded-md hover:opacity-90 transition duration-300">
              Sign Up
            </button>

            <p className="text-center text-sm text-gray-600 mt-6">
              Already have an account?{' '}
              <Link to="/login" className="text-black font-medium hover:underline">Login</Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Signup;
