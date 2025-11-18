import "./Services.css";

interface Service {
  icon: string;
  title: string;
  description: string;
}

const Services = () => {
  const services: Service[] = [
    {
      icon: "⚛️",
      title: "React Development",
      description:
        "Building modern, responsive web applications using React.js with hooks, context API, and state management.",
    },
    {
      icon: "📱",
      title: "Responsive Web Design",
      description:
        "Developing mobile-first websites that work perfectly on all devices and screen sizes.",
    },
    {
      icon: "🚀",
      title: "Performance Optimization",
      description:
        "Optimizing web applications for fast loading speeds and smooth user experiences.",
    },
    {
      icon: "🔧",
      title: "Frontend Architecture",
      description:
        "Designing scalable and maintainable frontend architectures with modern development practices.",
    },
    {
      icon: "🛠️",
      title: "Code Review & Mentoring",
      description:
        "Providing code reviews, best practices guidance, and mentoring for development teams.",
    },
  ];

  // دالة مساعدة لعرض التقنيات لكل خدمة
  const getServiceTechnologies = (serviceTitle: string) => {
    const technologies: Record<string, string[]> = {
      "React Development": ["React", "Hooks", "Context API", "Redux"],
      "UI/UX Design": ["Figma", "Adobe XD", "Prototyping", "User Research"],
      "Responsive Web Design": ["CSS3", "Flexbox", "Grid", "Media Queries"],
      "Performance Optimization": [
        "Lazy Loading",
        "Code Splitting",
        "Caching",
        "Bundle Analysis",
      ],
      "Frontend Architecture": [
        "Component Design",
        "State Management",
        "API Integration",
        "Testing",
      ],
      "Code Review & Mentoring": [
        "Best Practices",
        "Code Quality",
        "Team Collaboration",
        "Documentation",
      ],
    };

    return technologies[serviceTitle]?.map((tech: string, index: number) => (
      <span key={index} className="service-tech-tag">
        {tech}
      </span>
    ));
  };

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">My Services</h2>
        <p className="services-subtitle">
          I specialize in creating modern, user-friendly web applications with
          cutting-edge technologies
        </p>
        <div className="services-grid">
          {services.map((service: Service, index: number) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-tech">
                {getServiceTechnologies(service.title)}
              </div>
            </div>
          ))}
        </div>

        {/* قسم التقنيات الإضافية */}
        <div className="technologies-section">
          <h3>Technologies I Work With</h3>
          <div className="tech-stack">
            <div className="tech-category">
              <h4>Frontend</h4>
              <div className="tech-tags">
                <span className="tech-tag">React</span>
                <span className="tech-tag">JavaScript</span>
                <span className="tech-tag">TypeScript</span>
                <span className="tech-tag">HTML5</span>
                <span className="tech-tag">CSS3</span>
                <span className="tech-tag">Tailwind CSS</span>
                <span className="tech-tag">Material-UI</span>
                <span className="tech-tag">Bootstrap</span>
              </div>
            </div>

            <div className="tech-category">
              <h4>Tools & Others</h4>
              <div className="tech-tags">
                <span className="tech-tag">Git</span>
                <span className="tech-tag">Webpack</span>
                <span className="tech-tag">Vite</span>
                <span className="tech-tag">Figma</span>
                <span className="tech-tag">Adobe XD</span>
                <span className="tech-tag">Jest</span>
                <span className="tech-tag">Cypress</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;