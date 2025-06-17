import React from 'react'
import { motion } from 'framer-motion'

const Marquee = () => {
    return (
        <div data-scroll data-scroll-section data-scroll-speed=".1" className="w-full py-6 md:py-10 bg-[#cf1922] rounded-tl-3xl rounded-tr-3xl text-white">
            <div className="text border-t-2 border-b-2 border-zinc-300 flex whitespace-nowrap overflow-hidden">
                <motion.h1 
                    initial={{x:"0"}} 
                    animate={{x: "-100%"}} 
                    transition={{ease: "linear", repeat: Infinity, duration: 50 }} 
                    className='text-[8vw] md:text-[16vw] leading-none font-["Founders Grotesk X-Condensed"] uppercase font-bold'
                >
                    A Paradise for food lovers. From traditional favorites to modern twists, discover the art of cooking.
                </motion.h1>
            </div>
        </div>
    )
}

export default Marquee
