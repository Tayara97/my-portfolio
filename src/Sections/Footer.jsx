import { socialImgs } from "../Constants/Constant";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center md:items-start items-center">
          <p>Terms & Conditions</p>
        </div>
        <div className="socials">
          {socialImgs.map((socialImg, index) => (
            <a
              target="_blank"
              href={socialImg.url}
              key={index}
              className="icon"
            >
              <img src={socialImg.imgPath} alt="social icon" />
            </a>
          ))}
        </div>
        <ul>
          <li>
            {" "}
            then---- edit s all data in portfolio like work , projects, and
            eerything with my actual data and see
          </li>
          <li>if i can add any secton for me</li>
          <li>toast for the form message</li>
        </ul>
        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end">
            © {new Date().getFullYear()} Abdelrahman Tayara All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
