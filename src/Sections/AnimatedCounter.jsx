import React, { useRef } from "react";
import { counterItems } from "../Constants/Constant";
import CountUp from "react-countup";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);
const AnimatedCounter = () => {
  const counterRef = useRef(null);
  useGSAP(() => {
    gsap.fromTo;
  }, []);
  return (
    <section
      id="counter"
      className="padding-x-lg xl:mt-0 mt-32"
      ref={counterRef}
    >
      <div className="cards mx-auto flex gap-36 justify-center">
        {counterItems.map((item, index) => {
          return (
            <div
              key={index}
              className="card w-[500px] bg-zinc-900 rounded-lg p-10 flex flex-col justify-center"
            >
              <div className="counter-number text-white text-5xl font-black mb-2 ">
                <CountUp start={0} end={item.value} suffix={item.suffix} />
              </div>
              <p className="text-white-50 text-lg">{item.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AnimatedCounter;
