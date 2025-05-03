import React from "react";
import HeadingTitle from "../Components/HeadingTitle";
import GlowCard from "../Components/GlowCard";
import { expCards } from "../Constants/Constant";
const Experience = () => {
  return (
    <section
      id="experience"
      className="flex-center md:mt-40 mt-20 section-padding xl:px-0"
    >
      <div className="w-full h-full md:px-20 px-5">
        <HeadingTitle
          sub="💼 My Career Overview"
          title="Professional Work Experience"
        />
        <div className="mt-32 relative">
          <div className="relative z-50 xl:space-y-32 space-y-10">
            {expCards.map((card) => {
              return (
                <div key={card.title} className="exp-card-wrapper">
                  <div className="xl:w-2/6">
                    <GlowCard card={card}>
                      <div>
                        <img src={card.imgPath} alt="exp-img" />
                      </div>
                    </GlowCard>
                  </div>
                  <div className="xl:w-4/6">
                    <div className="flex items-start">
                      <div className="timeline-wrapper">
                        <div className="timeline" />{" "}
                        <div className="gradient-line w-1 h-full" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
