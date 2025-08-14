import "../index.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import ScrollTrigger from "gsap/all";
import ModelView from "./modelView";
import { yellowImg } from "../utils";

import * as Three from "three";
import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";
import { models, sizes } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const model = () => {
    const [size,setSize] = useState("small");

   const tl = gsap.timeline();

   useEffect(() => {
        // animateWithTimeline(tl,);
     }
   , [size])
   

   
   const [model,setModel] = useState({
    title : "iPhone 15 Pro in Natural Titanium",
    color : ["#8F8A81","#FFE7B9","#6F6C64"],
    img : yellowImg
   }) 

   const cameraControlSmall = useRef();
   const cameraControlLarge = useRef();

   const small = useRef(new Three.Group());
   const large = useRef(new Three.Group());

   const [smallRotation , setSmallRotation] = useState(0);
   const [largeRotation , setLargeRotation] = useState(0);

  const headingRef = useRef();

  useGSAP(() => {
    gsap.to(headingRef.current,{
        opacity:1,
        delay : 0.5,
        duration:1,
        y:0,
        scrollTrigger:{
            trigger: headingRef.current,
            start : "bottom bottom",
            toggleActions: "play restart play reset"
        }
    })
  }, []);

  return (
    <section className="common-padding">
      <div className="screen-max-width">
        <h1 ref={headingRef} id="heading" className="section-heading">
          Take a closer look
        </h1>

        <div className="flex flex-col items-center mt-5">
            <div className="w-full h-[75vh] md:h-[90vh] overflow-hidden relative">
                <ModelView
                    index={1}
                    groupRef={small}
                    gsapType="view1"
                    controlRef={cameraControlSmall}
                    setRotationState={setSmallRotation}
                    item={model}
                    size={size}
                >
                </ModelView>
                <ModelView
                    index={2}
                    groupRef={large}
                    gsapType="view2"
                    controlRef={cameraControlLarge}
                    setRotationState={setLargeRotation}
                    item={model}
                    size={size}
                >
                </ModelView>

                <Canvas
                    className="w-full h-full"
                    style={{
                        position:"fixed",
                        top:0,
                        bottom:0,
                        left:0,
                        right:0,
                        overflow:"hidden"
                    }}
                    eventSource={document.getElementById("root")}
                >
                    <View.Port></View.Port>
                </Canvas>
            </div>
            <div className="mx-auto w-full">
                <p className="text-sm font-light text-center model-title">{model.title}</p>
                <div className="flex items-center justify-center">
                    <ul className="color-container rounded-full backdrop-blur">
                        {models.map((item,i)=>(
                            <li key={i} className="w-6 h-6 rounded-full circle cursor-pointer" style={{backgroundColor:item.color[0]}} onClick={()=>{setModel(item)}}></li>
                        ))}
                    </ul>
                    <button className="size-btn-container">
                        {sizes.map(({label,value})=>(
                            <span key={label} className="size-btn" style={{backgroundColor:size === value ? "white" : "transparent",color : size===value ? "black" : "white"}} onClick={()=>{setSize(value)}} >
                                {label}
                            </span>
                        ))}
                    </button>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default model;
