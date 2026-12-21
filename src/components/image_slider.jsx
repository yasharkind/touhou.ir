"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

export default function ImageSlider({images, className}) {
	const [image, setImage] = useState(0);
	const [_images, setImages] = useState();
	var manual = useRef(false)
	const manualTimeout = useRef(null);
	useLayoutEffect(() => {
		setImages(images);
	}, [])
	useEffect(() => {
		const interval = setInterval(() => {
			if(!manual.current) setImage(prev => (prev + 1) % images.length)
		}, 3000);

		return () => clearInterval(interval);
	}, [])
	const handleManualNavigation = (direction) => {
		manual.current = true;

		if (manualTimeout.current) {
			clearTimeout(manualTimeout.current);
		}

		manualTimeout.current = setTimeout(() => {
			manual.current = false;
		}, 5000);

		setImage(prev =>
			direction === 'next'
				? (prev + 1) % _images.length
				: (prev + _images.length - 1) % _images.length
		);
	};
	return (
		<>
			<div className={`w-full lg:h-[60vh] h-[30vh] overflow-hidden flex ${className} relative`}>
				<button className="shadow-xl/60 border-[2px] border-7 hover:scale-105 transition-transform shadow-2 hover:cursor-pointer sm:w-16 w-12.5 absolute lg:h-20 bg-2  rounded-4xl ml-2 text-2 z-50 top-1/2 -translate-y-1/2 left-0" onClick={() => handleManualNavigation("prev")}>
					<img src="/slider/left.svg" className="lg:scale-50 scale-40" />
				</button>
				<button className="shadow-xl/60 border-[2px] border-7 hover:scale-105 transition-transform shadow-2 hover:cursor-pointer sm:w-16 w-12.5 absolute lg:h-20 bg-2  rounded-4xl mr-2 text-2 z-50 top-1/2 -translate-y-1/2 right-0" onClick={() => handleManualNavigation("next")}>
					<img src="/slider/right.svg" className="lg:scale-50 scale-40" />
				</button>
				{_images?.map(img => (
					<img onClick={() => {window.open(img.replace("cropped_", ""),"_blank")}} src={`${img}`} key={img} className='object-cover shrink-0 relative h-full w-full transition ease-in-out' style={{ translate: `${image * -100}%` }} />
				))}
			</div>
		</>
	)
}
