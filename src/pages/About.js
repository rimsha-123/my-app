import React from 'react';
import about from '../assets/about.jpg';
import about1 from '../assets/about1.png'; // Replace/add relevant image

const About = () => {
  return (
    <div className="bg-white text-black">

      {/* Hero Section – Image Left, Text Right */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6 py-20">
        {/* Left Image */}
        <div>
          <img
            src={about}
            alt="Perfume Bottle"
            className="w-full h-auto rounded-xl shadow-lg object-cover"
          />
        </div>

        {/* Right Text */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            About Us
          </h1>
          <p className="text-lg leading-relaxed mb-4">
            Welcome to our world of scents — where elegance meets individuality.
            We believe every fragrance is a silent expression of who you are.
          </p>
          <p className="text-lg leading-relaxed">
            With a passion for purity, our perfumes are crafted using the finest ingredients. From soft florals to bold musks, our collection is designed to reflect your unique soul.
          </p>
        </div>
      </div>

      {/* Second Section – Text Left, Image Right */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6 py-20">
        {/* Left Text */}
        <div>
          <h2 className="text-3xl font-semibold mb-4">Our Vision</h2>
          <p className="text-lg leading-relaxed mb-4">
            We don't just sell perfumes — we bottle up memories, emotions, and the art of storytelling through scent.
          </p>
          <p className="text-lg leading-relaxed">
            Our commitment is to timeless quality and modern elegance, ensuring each fragrance feels like it was made just for you.
          </p>
        </div>

        {/* Right Image */}
        <div>
          <img
            src={about1}
            alt="Vision"
            className="w-[550px] h-[350px] rounded-xl shadow-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
