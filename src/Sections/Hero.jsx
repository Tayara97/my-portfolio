import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { lazy, Suspense } from "react";
const HeroExperience = lazy(() =>
  import("../Components/Models/hero_models/HeroExperience.jsx")
);
import { words } from "../Constants/Constant";
import Button from "../Components/Button.jsx";
import AnimatedCounter from "./AnimatedCounter.jsx";
const Hero = () => {
  const handleScroll = (e) => {
    e.preventDefault();
    const target = document.getElementById("counter");
    const offset = window.innerHeight * 0.15;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };
  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-text h1",
        {
          y: 50,
          opacity: 0,
        },
        { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section id="hero" className="relative overflow-hidden">
        <div className="absolute top-0 left-0 z-10">
          <img src="/images/bg.png" alt="dots" loading="lazy" />
        </div>

        <div className="hero-layout">
          {/**left section */}
          <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
            <div className="flex flex-col gap-7">
              <div className="hero-text">
                <h1>
                  Shaping
                  <div className="slide">
                    <div className="wrapper">
                      {words.map((word, index) => (
                        <span
                          key={index}
                          className="flex items-center md:gap-3 gap-1 pb-2"
                        >
                          <img
                            src={word.imgPath}
                            loading="lazy"
                            className="xl:size-12 md:size-10 size-7 md:p-2  p-1  rounded-full bg-white-50 "
                            alt={word.text}
                          />
                          <span>{word.text}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </h1>
                <h1>into Real Projects</h1>
                <h1>that Deliver Results</h1>
              </div>
              <p className="text-white-50 md:text-xl relativee z-10 w-[550px] text-start">
                i'm Abdelrahman Tayara a front-end developer <br />
                with the mind of a coder and the speed of a plane <br />{" "}
                building tomorrow’s web today.
              </p>
              <Button
                onClick={handleScroll}
                className="w-60 md:w-80 h-12 md:h-16 "
                id="button"
                text="See my work"
              />
            </div>
          </header>
          {/**right section */}
          <figure>
            <Suspense
              fallback={<div className="text-white">Loading 3D...</div>}
            >
              <div className="hero-3d-layout">
                <HeroExperience />
              </div>
            </Suspense>
          </figure>
        </div>
      </section>
      <AnimatedCounter />
    </>
  );
};

export default Hero;
