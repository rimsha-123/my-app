import React from 'react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-neutral-500 to-white flex flex-col items-center justify-center px-4 py-20">
      
      {/* Heading Section */}
      <h2 className="text-4xl font-bold text-white mb-10 text-center">
        Get in Touch
      </h2>

      {/* Contact Form */}
      <div className="bg-white text-black w-full max-w-xl p-8 rounded-2xl shadow-lg">
        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea
              rows="4"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Type your message..."
            ></textarea>
          </div>
          <div>
            <button
              type="submit"
              className="w-full bg-black text-white font-semibold py-3 rounded-xl hover:bg-gray-800 transition"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
