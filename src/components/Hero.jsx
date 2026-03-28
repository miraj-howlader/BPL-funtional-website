import React from 'react';
import BG from '../assets/bg-shadow.png';
import Banner from '../assets/banner-main.png';

const Hero = () => {
  return (
    <div className="px-4 sm:px-8 lg:px-14 py-6 flex items-center justify-center">
      <div className="bg-[#131313] rounded-md w-full relative flex items-center justify-center overflow-hidden">
        <img 
          src={BG} 
          alt="Background" 
          className="w-full h-full object-cover" 
        />

        <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center space-y-4 sm:space-y-6 px-4 text-center">
          <img 
            src={Banner} 
            alt="Banner" 
            className="w-32 sm:w-44 md:w-56 lg:w-64"
          />
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Assemble Your Ultimate Dream 11 Cricket Team
          </h1>
          <p className="text-sm sm:text-base md:text-lg font-semibold text-white">
            Beyond Boundaries Beyond Limits
          </p>
          <button className="bg-[#E7FE29] px-4 sm:px-6 py-2 sm:py-3 text-black font-bold border-2 rounded-md hover:bg-yellow-300 transition-all">
            Claim Free Credit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;