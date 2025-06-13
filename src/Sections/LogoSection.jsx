import React from "react";

const LogoSection = () => {
  return (
    <section className="md:my-20 my-10 relative">
      <div className="gradient-edge" />
      <div className="gradient-edge" />
      <div className="h-52">
        <div className=" md:gap-12 gap-5">
          <div className="flex-none flex-center marquee-item">
            <img src="/images/logos/namaa-logo.png" alt="logo" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoSection;
