import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { heroVideo, smallHeroVideo } from "../utils";
import { useState, useEffect } from "react";

const hero = () => {
  useGSAP(() => {
    gsap.to("#hero", {
      opacity: 1,
      delay: 1.5,
    });
  }, []);

  useGSAP(() => {
    gsap.to("#cta", {
      opacity: 1,
      delay: 2,
      y:-10
    });
  }, []);
//   useGSAP(() => {
//     gsap.to("#buy", {
//       opacity: 1,
//       delay: 2,
//     //   y:-50
//     });
//   }, []);
//   useGSAP(() => {
//     gsap.to("#price", {
//       opacity: 1,
//       delay: 3,
//     //   y:-50
//     });
//   }, []);

  const width = window.innerWidth < 760 ? smallHeroVideo : heroVideo;

  const [videoSrc, setVideoSrc] = useState(width);

  function handleResize() {
    if (window.innerWidth < 760) {
      setVideoSrc(smallHeroVideo);
    } else {
      setVideoSrc(heroVideo);
    }
  }

  useEffect(() => {
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section className="w-full nav-height bg-black relative">
      <div className="h-5/6 w-full flex-center flex-col">
        <p id="hero" className="hero-title ">
          iPhone 15 Pro
        </p>
        <div className="md:w-10/12 w-9/12">
          <video
            className="pointer-events-none"
            autoPlay
            muted
            playsInline={true}
            key={videoSrc}
          >
            <source src={videoSrc} type="video/mp4"></source>
          </video>
        </div>
      </div>
      <div
        id="cta"
        className="flex flex-col items-center opacity-0 translate-y-20"
      >
        <a id="buy" href="#highlights" className="md:mt-4 btn anchor">
          Buy
        </a>
        <p id="price" className="font-normal text-xl ">From $199/month or $999</p>
      </div>
    </section>
  );
};

export default hero;
