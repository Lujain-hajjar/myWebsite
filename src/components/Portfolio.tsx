// components/Portfolio.tsx
import { useState } from "react";
import "./Portfolio.css";
import crmcarimage from "../assets/crmCars.png";
import laimag from "../assets/crm.png";
import game from "../assets/Screenshot (586).png";
// إضافة صور إضافية للمشاريع
import crmcar2 from "../assets/crmcar/Screenshot (234).png";
import crmcar3 from "../assets/crmcar/Screenshot (237).png";
import laimag2 from "../assets/crm/Screenshot (182).png";
import laimag3 from "../assets/crm/Screenshot (189).png";
import laimage4 from "../assets/crm/Screenshot (211).png";
import laimage5 from "../assets/crm/Screenshot (228).png";
import game3 from "../assets/game/Screenshot (587).png";
import game4 from "../assets/game/Screenshot (588).png";
import game5 from "../assets/game/Screenshot (589).png";

import ProjectModal from "./ProjectModal";

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  features: string[];
  additionalImages: string[];
}

interface Filter {
  name: string;
  value: string;
}

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const portfolioItems: PortfolioItem[] = [
    {
      id: 1,
      title: "CRM for car showroom",
      category: "React",
      image: crmcarimage,
      description: "Automotive CRM Platform",
      fullDescription:
        "A comprehensive Customer Relationship Management system designed specifically for car showrooms. This platform streamlines sales processes, manages customer interactions, and provides detailed analytics for automotive businesses.",
      technologies: ["React", "Bootstrap", "Material-UI", "Redux"],
      features: [
        "Inventory Management",
        "Customer Tracking",
        "Sales Analytics",
        "Appointment Scheduling",
        "Document Management",
      ],
      additionalImages: [crmcar2, crmcar3],
    },
    {
      id: 2,
      title: "CRM for Language Institute",
      category: "React",
      image: laimag,
      description: "Managing Educational Journeys Efficiently",
      fullDescription:
        "A specialized CRM solution for language institutes that manages student enrollments, course schedules, progress tracking, and communication between students and instructors.",
      technologies: ["React", "Bootstrap", "Material-UI", "Redux"],
      features: [
        "Student Management",
        "Course Scheduling",
        "Progress Tracking",
      ],
      additionalImages: [laimag2, laimag3, laimage4, laimage5],
    },
    {
      id: 3,
      title: "Hangman-Game",
      category: "Html,Css,JS",
      image: game,
      description: "Interactive Letter-Guessing Challenge",
      fullDescription:
        "A modern take on the classic Hangman game with beautiful animations, multiple difficulty levels, and a comprehensive word database. Features responsive design and engaging user interactions.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Canvas API"],
      features: [
        "Multiple Difficulty Levels",
        "Animated Visual Feedback",
        "Score Tracking",
        "Responsive Design",
        "Custom Word Categories",
      ],
      additionalImages: [game3, game4, game5],
    },
  ];

  const filters: Filter[] = [
    { name: "All", value: "all" },
    { name: "React", value: "React" },
    { name: "Html,Css,JS", value: "Html,Css,JS" },
  ];

  const filteredItems =
    activeFilter === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  const openModal = (project: PortfolioItem) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    // eslint-disable-next-line react-hooks/immutability
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
    document.body.style.overflow = "auto";
  };

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <h2 className="section-title">My Portfolio</h2>

        <div className="portfolio-filters">
          {filters.map((filter) => (
            <button
              key={filter.value}
              className={`filter-btn ${
                activeFilter === filter.value ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.name}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="portfolio-item">
              <div className="portfolio-image">
                <img src={item.image} alt={item.title} />
                <div className="portfolio-overlay">
                  <div className="portfolio-info">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <button
                      className="view-btn"
                      onClick={() => openModal(item)}
                    >
                      View Project
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectModal
        isOpen={isModalOpen}
        project={selectedProject}
        onClose={closeModal}
      />
    </section>
  );
};

export default Portfolio;
