import React from "react";
import Navbar from "../components/Navbar"; // Adjust the path based on your project

const AboutUs = () => {
  return (
    <div className="bg-zinc-900 text-white min-h-screen flex">
      <Navbar />

      <div className="px-6 md:px-20 py-24 max-w-6xl mx-auto flex">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          
          {/* Text Section */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-6 border-b pb-2 border-zinc-700">
              About Us
            </h1>

            <p className="text-lg mb-4 text-zinc-300">
              Welcome to <span className="text-white font-semibold">Foodophile</span> — your smart kitchen companion!
              We're passionate about simplifying your cooking journey by offering personalized meal plans, delicious recipes, and intelligent food insights.
            </p>

            <p className="text-lg mb-4 text-zinc-300">
              Whether you're health-conscious, a foodie, or just someone trying to save time, our platform is built to adapt to your lifestyle. With powerful tools like recipe search, meal planners, and dietary filters, you're in total control of your kitchen.
            </p>

            <p className="text-lg mb-4 text-zinc-300">
              Our mission is to make healthy and enjoyable eating accessible for everyone. Thank you for choosing us as your go-to food partner!
            </p>

            <p className="text-md mt-10 text-zinc-500 italic">
              — The Foodophile Team
            </p>
          </div>

          {/* Image Section */}
          <div className="flex max-w-md">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              alt="About Foodophile"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
