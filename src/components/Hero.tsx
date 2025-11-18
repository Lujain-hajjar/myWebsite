import "./Hero.css";
import image from "../assets/photo_2025-06-19_12-22-52.jpg";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              I'm <span className="highlight">Lujain Alhajjar</span>
            </h1>
            <h2>React.JS Developer</h2>
            <p>
              I leverage React.js to build captivating, interactive web
              experiences that don't just tell your story, but actively engage
              and captivate your audience.
            </p>
            <div className="hero-buttons">
              <a href="#portfolio" className="btn">
                View My Work
              </a>
              <a href="#contact" className="btn btn-outline">
                Contact Me
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-placeholder">
              <div className="floating-elements">
                <div className="floating-element el-1"></div>
                <div className="floating-element el-2"></div>
                <div className="floating-element el-3"></div>
              </div>
              <img src={image} alt="John Doe" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
