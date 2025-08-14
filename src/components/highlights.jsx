import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { watchImg, rightImg } from "../utils";
import VideoCarousel from "./videoCarousel";
import {ScrollTrigger} from 'gsap/all';
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const highlights = () => {
const scrollRef = useRef([]);
const titleRef = useRef();

  useGSAP(() => {
    const links = gsap.utils.toArray(scrollRef.current.children);

    links.forEach((link) => {
      gsap.to(link, {
      opacity: 1,
      y: 0,
      delay:0.5,
      duration:1 ,
      stagger: 0.5,
      scrollTrigger: {
        trigger : link,
        start : "bottom bottom",
        toggleActions: "play restart play reset"
        // end : "top 20% ",
        // scrub : true
      }
    });
    });

    gsap.to(titleRef.current, {
      opacity: 1,
      y: 0,
      delay:0.3,
      duration:1,
      scrollTrigger: {
        trigger : titleRef.current,
        start : "bottom bottom",
        // end : "top 1%",
        toggleActions: "play restart play reset"
        // scrub : true
      }
    });
    
  }, []);

  return (
    <section
      id="highlights"
      className="highlight w-screen overflow-hidden h-full sm:px-5 sm:py-20 bg-zinc"
    >
      <div className="screen-max-width">
        <div className="scroll md:flex high-title w-full items-end justify-between" >
          <h1 id="title" ref={titleRef} className="section-heading">
            Get the highlights
          </h1>
          <div className="links sm:mt-2 gap-5" ref={scrollRef}>
            <p className="link">
              Watch the film
              <img src={watchImg} alt="watch" className="event"></img>
            </p>
            <p className="link">
              Watch the event
              <img src={rightImg} alt="right" className="event"></img>
            </p>
          </div>
        </div>
        <VideoCarousel>heelo</VideoCarousel>
      </div>
    </section>
  );
};

export default highlights;
