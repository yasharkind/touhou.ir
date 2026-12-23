"use client";
import Link from "next/link";
import TopBarButton from "./topbar_botton";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { FaUserCircle } from "react-icons/fa";

const links = [
  {
    icon: "home.png",
    alt: "Home",
    url: "/home",
    name: "Home",
  },
  {
    icon: "games.png",
    alt: "Games",
    url: "/games",
    name: "Games",
  },
  {
    icon: "music.png",
    alt: "Music",
    url: "/music",
    name: "Music",
  },
  {
    icon: "characters.png",
    alt: "Characters",
    url: "/characters",
    name: "Characters",
  },
];

function useWindowSize() {
  // Initialize state with undefined width/height so server and client renders match
  // Learn more here: https://joshwcomeau.com/react/the-perils-of-rehydration/
  const [windowSize, setWindowSize] = useState({
    width: undefined,
    height: undefined,
  });

  useEffect(() => {
    // only execute all the code below in client side
    // Handler to call on window resize
    function handleResize() {
      // Set window width/height to state
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Call handler right away so state gets updated with initial window size
    handleResize();

    // Remove event listener on cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []); // Empty array ensures that effect is only run on mount
  return windowSize;
}

export default function TopBar({}) {
  const pathname = usePathname();
  const canvas = useWindowSize();
  const buttonRefs = useRef({});
  const [selector, setSelector] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    hide:false,
  });
  useLayoutEffect(() => {
    const path = pathname.match(/^(\/[^/]+)\/?/)[1];
    const button = buttonRefs.current[path];

    if (!button) { setSelector({hide:true}); return};

    setSelector({
      left: button.offsetLeft - 15,
      top: button.offsetTop,
      width: button.offsetWidth,
      height: button.offsetHeight,
    });
  }, [pathname, canvas]);
  return (
    <>
      <div
        className={`transition h-23.5 lg:h-30 w-full t-0 bg-2 flex shadow-6 shadow-[0px_8px_24px_8px] relative z-10 flex-row-reverse content-around justify-between scheme-${pathname.match(/^\/([^\/]+)\//)[1]}`}
      >
        <nav className="self-center w-fit flex flex-row-reverse ml-4 mr-4 gap-4">
          {links.map((v, i) => (
            <TopBarButton
              icon={v.icon}
              alt={v.alt}
              url={v.url}
              name={v.name}
              ref={(el) => (buttonRefs.current[v.url] = el)}
              key={i}
            />
          ))}
        </nav>

      {!selector.hide && <motion.div
          className="absolute border-[3px] border-dotted border-5 w-fit h-fit self-center bg-1 opacity-35 -z-10 ml-4 drop-shadow-[5px_5px_5px_#222] transition leading-normal text-7 content-center  p-2 rounded-lg"
          animate={{
            left: selector.left,
            top: selector.top,
            width: selector.width,
            height: selector.height,
          }}
          transition={{ duration: 0.5 }}
        ></motion.div>}
        <div className="flex items-center gap-2 w-fit h-fit self-center ml-4 drop-shadow-[5px_5px_5px_#222] leading-normal text-7 content-center  p-2">
          <Link href="/login" className="min-w-fit min-h-fit rounded-full">
            <FaUserCircle className="w-8 h-8 sm:w-16 sm:h-16 drop-shadow-6 drop-shadow-sm hover:scale-105 transition-transform" />
          </Link>
          <Link prefetch={false} href="/home">
            <div className="hidden sm:block sm:text-[4vh] md:text-[5vh] transition hover:scale-105">
              touhou.ir
            </div>
          </Link>
        </div>
      </div>
    </>
  );
}
