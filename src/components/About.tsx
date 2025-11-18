// components/About.js
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="hero-image">
            <div className="image-placeholder">
              <div className="floating-elements">
                <div className="floating-element el-1"></div>
                <div className="floating-element el-2"></div>
                <div className="floating-element el-3"></div>
              </div>
            </div>
          </div>
          <div className="about-text">
            <h2 className="section-title">About Me</h2>
            <p>
              For the past 2 years, I've specialized in React.js, transforming
              ideas into dynamic web interfaces. My passion lies in writing
              clean code and crafting seamless user experiences that don't just
              function—they delight.
            </p>

            <a href="#contact" className="btn">
              Let's Talk
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
