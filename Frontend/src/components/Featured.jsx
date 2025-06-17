import veg from "../assets/veg.jpg";
import non from "../assets/non-veg.jpg";
import desert from "../assets/desert.jpg";
import drink from "../assets/drink.jpg";

import { motion, useAnimation } from "framer-motion";
import React from "react";

function Featured() {
	const cards = [useAnimation(), useAnimation(), useAnimation(), useAnimation()];

	const handleHover = (index) => cards[index].start({ y: "0" });
	const handleHoverEnd = (index) => cards[index].start({ y: "100%" });

	const features = [
		{
			title: "VEG",
			image: veg,
			side: "right",
			tags: ["Delicious recipes", "Protein rich", "People's choice"],
		},
		{
			title: "NON-VEG",
			image: non,
			side: "left",
			tags: ["People's choice", "Protein rich"],
		},
		{
			title: "DESSERT",
			image: desert,
			side: "right",
			tags: ["People's choice"],
		},
		{
			title: "DRINKS",
			image: drink,
			side: "left",
			tags: ["People's choice"],
		},
	];

	return (
		<div className="w-full py-10 md:py-20 bg-zinc-900 text-white">
			<div className="px-4 md:px-20">
				<h1 className='text-4xl md:text-7xl font-["Neue Montreal"] tracking-tight'>Featured Dishes</h1>

				{[0, 1].map((row) => (
					<div key={row} className="card w-full flex flex-col md:flex-row gap-6 md:gap-10 mt-6 md:mt-10">
						{features.slice(row * 2, row * 2 + 2).map((item, i) => {
							const index = row * 2 + i;
							return (
								<motion.div
									key={item.title}
									onHoverStart={() => handleHover(index)}
									onHoverEnd={() => handleHoverEnd(index)}
									className="cardcontainer relative w-full md:w-1/2 h-[40vh] md:h-[65vh] rounded-xl"
								>
									<p className="pb-1 font-normal list-disc">
										<li>{item.title}</li>
									</p>
									<h1
										className={`absolute flex text-[#CDEA68] overflow-hidden ${
											item.side === "right"
												? "right-0 translate-x-1/2"
												: "left-0 -translate-x-1/2"
										} top-1/2 -translate-y-1/2 z-[9] text-[60px] md:text-[120px] leading-none tracking-tighter font-['Bebas Neue'] font-extrabold`}
									>
										{item.title.split("").map((char, charIdx) => (
											<motion.span
												key={charIdx}
												initial={{ y: "100%" }}
												animate={cards[index]}
												transition={{
													ease: [0.22, 1, 0.36, 1],
													delay: charIdx * 0.054,
												}}
												className="inline-block"
											>
												{char}
											</motion.span>
										))}
									</h1>
									<div className="card w-full h-full overflow-hidden rounded-xl">
										<img className="w-full h-full object-cover" src={item.image} alt={item.title} />
									</div>
								</motion.div>
							);
						})}
					</div>
				))}

				<div className="flex mt-[5vw] items-center justify-center">
					<button className="flex gap-4 md:gap-10 uppercase items-center justify-center px-4 py-4 mt-[2vw] rounded-full text-white bg-zinc-900">
						a heaven for foodies
						<div className="w-2 h-2 bg-zinc-200 rounded-full"></div>
					</button>
				</div>
			</div>
		</div>
	);
}

export default Featured;
