import React from "react";
import { counterItems } from "../Constants/Constant";

const Stats = () => {
  return (
    <section id="counter " className="mb-50 ">
      <div className="cards grid-4-cols">
        {counterItems.map((item, index) => {
          return (
            <div
              key={index}
              className="card bg-zinc-900 rounded-lg p-10 flex flex-col justify-center"
            >
              <div>0 {item.suffix}</div>
              <p>{item.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Stats;
