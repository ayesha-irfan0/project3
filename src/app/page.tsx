import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Discover Trendify</h1>
      <p className="text-gray-700 max-w-2xl text-center mb-10">
        Explore modern and stylish outfits designed to bring confidence and
        comfort to your everyday life.
      </p>

      {/* Two Images Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
        <div className="relative w-full h-72">
          <Image
            src="/outfit1.jpg" // place in /public/outfit1.jpg
            alt="Trendy Outfit 1"
            fill
            className="object-cover rounded-lg shadow-lg"
          />
        </div>
        <div className="relative w-full h-72">
          <Image
            src="/outfit2.jpg" // place in /public/outfit2.jpg
            alt="Trendy Outfit 2"
            fill
            className="object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>
    </main>
  );
};

export default Home;
