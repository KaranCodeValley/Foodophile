import React from 'react'
import { GoArrowUpRight } from "react-icons/go";
import homepage from "../assets/homepage.avif"
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div
          data-scroll
          data-scroll-speed="-.2"
          data-scroll-section
          className="w-full h-full pt-8 md:pt-16 pb-8 md:pb-14 bg-[#A31D1D] rounded-tl-3xl rounded-tr-3xl relative text-black px-4 md:px-20 py-10 md:py-20"
        >
          <div className="mb-12 md:mb-24 container">
            <h1 className="max-w-full md:max-w-[75vw] text-2xl md:text-[42px] font-sm leading-tight md:leading-none relative">
              At Foodophile, we believe great food is a journey—and every meal tells a story.
              Our mission is to ignite your passion for cooking and inspire adventurous home chefs to explore bold, authentic flavors from every corner of the world. From comforting classics to hidden culinary gems, we're here to guide you through a delicious discovery—one recipe at a time.
            </h1>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 py-4 md:py-6 container border-t border-[#99ad53] mb-12 md:mb-28">
            <p className='font-semibold text-base md:text-lg'>What can we expect: </p>
            <div className="flex flex-col gap-4 md:gap-7 max-w-full md:max-w-[25rem] leading-[1.4]">
              <p className='text-base md:text-lg font-semibold'>
                At Foodophile, we craft personalized culinary experiences that excite your taste buds. Whether you're cooking for yourself, your family, or hosting a dinner party, our unique recipes are designed to impress.
              </p>
              <p className='text-base md:text-lg font-semibold'>
                We believe in blending diverse flavors and ingredients with a dash of creativity to make every meal a memorable experience. Let us guide you in transforming everyday dishes into extraordinary culinary masterpieces.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row container border-t border-[#99ad53] py-4 md:py-6 gap-6 md:gap-0">
            <div className="flex-1 flex flex-col gap-4 md:gap-5">
              <h2 className="text-3xl md:text-[52px] font-normal">Our Approach: </h2>
              <Link to={"/aboutus"}>
                <a href="/" className="inline-flex items-center gap-4 md:gap-7 w-full md:w-[11vw] bg-[#212121] text-white py-3 md:py-4 px-4 md:px-6 uppercase rounded-[30px] text-sm md:text-[14px] cursor-pointer hover:text-white bg-[#99ad53]">
                  <span>Read more</span>
                  <GoArrowUpRight className="relative text-[1rem]" />
                </a>
              </Link>
            </div>
            <div className="flex-1 w-full h-[300px] md:h-[400px] rounded-[15px] overflow-hidden">
              <img src={homepage} alt="image" className="w-full h-full object-cover rounded-[inherit]" />
            </div>
          </div>
        </div>
    );
}

export default About;
