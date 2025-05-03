import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

const ShowCase = () => {
  const section = useRef(null);
  const project1 = useRef(null);
  const project2 = useRef(null);
  const project3 = useRef(null);
  useGSAP(() => {
    gsap.fromTo(
      section.current,
      {
        y: 50,
        opacity: 0,
      },
      { y: 0, opacity: 1 }
    );
    const projects = [project1.current, project2.current, project3.current];
    projects.map((ele, index) => {
      gsap.fromTo(
        ele,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          delay: 0.3 * [index + 1],
          scrollTrigger: {
            trigger: ele,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);
  return (
    <section id="work" className="app-showcase" ref={section}>
      <div className="w-full">
        <div className="showcaselayout">
          <div className="first-project-wrapper" ref={project1}>
            <div className="image-wrapper">
              <img src="/public/images/project1.png" alt="main project" />
            </div>
            <div className="text-content">
              <h2>
                On-Demand Rides Made Simple with a Powerful, User-Friendly App
                called Ryde
              </h2>
              <p className="text-white-50 md:text-xl">
                An app built with React Native, Expo, & TailwindCSS for a fast,
                user-friendly experience.
              </p>
            </div>
          </div>
          <div className="project-list-wrapper">
            <div className="project" ref={project2}>
              <div className="image-wrapper">
                <img src="/public/images/project2.png" alt="other project" />
              </div>
              <div className="text-content">
                <h2>
                  On-Demand Rides Made Simple with a Powerful, User-Friendly App
                  called Ryde
                </h2>
              </div>
            </div>
            <div className="project" ref={project3}>
              <div className="image-wrapper">
                <img src="/public/images/project3.png" alt="other project" />
              </div>
              <div className="text-content">
                <h2>
                  On-Demand Rides Made Simple with a Powerful, User-Friendly App
                  called Ryde
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowCase;
