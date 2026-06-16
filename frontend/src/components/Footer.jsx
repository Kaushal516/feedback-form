import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedin, FaTwitter } from "react-icons/fa";
import myimage from "./vsit.jpg";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Left Section */}
      <div className="left">
        <div className="logo">
          <img src={myimage} alt="VSIT Logo" />
        </div>
        <div className="description">
          <h2 className="college-name">
            Vidyalankar School of Information Technology
          </h2>
          <p className="accreditation">RE-ACCREDITED : GRADE ‘A’ BY NAAC</p>
          <p className="lpara">
            Vidyalankar School of Information Technology is amongst the most popular colleges
            of the city offering undergraduate, postgraduate, and doctoral programmes in IT,
            Commerce, Management, and Mass Media. Vidyalankar School of Information Technology
            is a college affiliated to the University of Mumbai and approved by the Government
            of Maharashtra.
          </p>
        </div>
        {/* Social Icons */}
        <div className="ficons">
          <FaFacebookF size={24} />
          <FaInstagram size={24} />
          <FaYoutube size={24} />
          <FaLinkedin size={24} />
          <FaTwitter size={24} />
        </div>
      </div>

      {/* Right Section */}
      <div className="right">
        <h2 className="rheading">Contact Us</h2>
        <p className="rpara">
          <span className="rspan">🏛</span> Vidyalankar School of Information Technology
          <br />
          Vidyalankar College Marg, Wadala (East),
          <br />
          Mumbai - 400037
        </p>
        <p className="rpara2">
          <span className="rspan2">📞</span> +91 22 2410 42 44
        </p>
        <p className="rpara3">
          <span className="rspan3">📧</span> principal@vsit.edu.in
        </p>
        <p className="rpara4">
          <span className="rspan4">📍</span> Get Directions
        </p>
      </div>
    </footer>
  );
};

export default Footer;