import React, { useEffect, useState } from 'react'
import image from "../assets/imageu.png"
import {motion} from "framer-motion";
import { FaArrowUpLong } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const LandingPage = () => {

    const [isVisible, setIsVisible] = useState(true);

  const handleScroll = () => {
    setIsVisible(window.scrollY <= 50);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div data-scroll data-scroll-speed = "-.3" className='w-full min-h-screen bg-zinc-900 pt-1 text-white'>
      <div className="textstructure mt-20 md:mt-32 px-4 md:px-20">
        {["where flavour ", "meets ", "creativity "].map((item, index) => {
          return (
            <div className="masker" key={index}>
              <div className='w-fit flex items-end overflow-hidden'>
                {index === 1 && (
                  <motion.div
                    className="mr-3 w-[8vw] min-w-[60px] rounded-md h-[5.7vw] min-h-[40px] relative bg-red-500 flex items-center justify-center"
                    initial={{ x: '-100%', opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <img src={image} className='max-w-full max-h-full' />
                  </motion.div>
                )}
                <h1 className="flex items-center h-full uppercase text-[10vw] md:text-[7.5vw] leading-[10vw] md:leading-[7vw] tracking-tight font-['Founders Grotesk X-Condensed'] font-bold">
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t-[1px] border-zinc-800 mt-10 md:mt-32 flex flex-col md:flex-row justify-between py-5 px-4 md:px-20 items-center gap-4 md:gap-0">
        <div className="flex flex-col md:flex-row gap-4 md:gap-8">
          {["For home cooks and food lovers", "From your first recipe to culinary mastery"].map((item, index) => {
            return <p className='text-sm md:text-md font-light tracking-tight leading-none' key={index}>{item}</p>;
          })}
        </div>

        <div className="start flex items-center gap-3">
        <Link to={"/AboutUs"}>
          <div className='px-5 py-2 border-[2px] border-zinc-500 rounded-full transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer'>
            Explore Now
          </div>
        </Link>
          <div className='w-10 h-10 border-[2px] border-zinc-500 flex items-center justify-center rounded-full transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer'>
            <span className='rotate-[45deg]'>
              <FaArrowUpLong />
            </span>
          </div>
        </div>
      </div>

      {/* Scroll Down Text */}
      {isVisible && (
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white text-lg opacity-90 animate-fade-down">
          Scroll Down
        </div>
      )}
    </div>
  );

}

export default LandingPage
