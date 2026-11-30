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
      { y: 0, opacity: 1 },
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
        },
      );
    });
  }, []);
  return (
    <section id="work" className="app-showcase" ref={section}>
      <div className="w-full">
        <div className="showcaselayout">
          <div className="first-project-wrapper" ref={project1}>
            <div className="image-wrapper">
              <img
                src="/images/attendance.png"
                alt="main project"
                loading="lazy"
              />
            </div>
            <div className="text-content">
              <h2>Attendance Management System</h2>
              <p className="text-white-50 md:text-xl">
                Built a web-based Attendance Management System to help
                organizations track employee attendance efficiently. The system
                allows users to log in, mark daily attendance, view records, and
                generate attendance
              </p>
            </div>
          </div>
          <div className="project-list-wrapper">
            <div className="project" ref={project2}>
              <div className="image-wrapper">
                <img src="/images/asset.png" alt="asset pic" loading="lazy" />
              </div>
              <div className="text-content">
                <h2>Asset Management System</h2>
                <p className="text-white-50 md:text-xl">
                  Developed a web application for managing organizational
                  assets, allowing users to track, update, and organize asset
                  data effectively.
                </p>
              </div>
            </div>
            <div className="project" ref={project3}>
              <div className="image-wrapper">
                <img
                  src="/images/PRM Project.png"
                  alt="PRM Project pic"
                  loading="lazy"
                />
              </div>
              <div className="text-content">
                <h2>Physical Record Management</h2>
                <p className="text-white-50 md:text-xl">
                  Built a Physical Record Management (PRM) system that helps
                  organizations organize, track, and quickly retrieve physical
                  files, making record handling more efficient.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowCase;
