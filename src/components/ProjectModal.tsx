// components/ProjectModal.tsx
import { useState } from "react";
import "./ProjectModal.css";
interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  additionalImages?: string[];
  fullDescription: string;
  technologies: string[];
  features: string[];
}

interface ProjectModalProps {
  isOpen: boolean;
  project: Project | null;
  onClose: () => void;
}

const ProjectModal = ({ isOpen, project, onClose }: ProjectModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  if (!isOpen || !project) return null;

  // جمع جميع الصور (الصورة الرئيسية + الصور الإضافية)
  const allImages = [project.image, ...(project.additionalImages || [])];

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === allImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? allImages.length - 1 : prevIndex - 1
    );
  };

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <span>×</span>
        </button>

        <div className="modal-header">
          <h2>{project.title}</h2>
          <p className="modal-subtitle">{project.description}</p>
        </div>

        <div className="modal-body">
          {/* معرض الصور */}
          <div className="image-gallery">
            <div className="main-image-container">
              <img
                src={allImages[currentImageIndex]}
                alt={`${project.title} - ${currentImageIndex + 1}`}
                className="main-image"
              />

              {/* أزرار التنقل */}
              {allImages.length > 1 && (
                <>
                  <button className="nav-btn prev-btn" onClick={prevImage}>
                    ‹
                  </button>
                  <button className="nav-btn next-btn" onClick={nextImage}>
                    ›
                  </button>
                </>
              )}

              {/* عداد الصور */}
              <div className="image-counter">
                {currentImageIndex + 1} / {allImages.length}
              </div>
            </div>

            {/* معرض الصور المصغرة */}
            {allImages.length > 1 && (
              <div className="thumbnail-gallery">
                {allImages.map((image: string, index: number) => (
                  <div
                    key={index}
                    className={`thumbnail ${
                      index === currentImageIndex ? "active" : ""
                    }`}
                    onClick={() => goToImage(index)}
                  >
                    <img src={image} alt={`Thumbnail ${index + 1}`} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="modal-details">
            <div className="detail-section">
              <h3>Project Overview</h3>
              <p>{project.fullDescription}</p>
            </div>

            <div className="detail-section">
              <h3>Technologies Used</h3>
              <div className="tech-tags">
                {project.technologies.map((tech: string, index: number) => (
                  <span key={index} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-section">
              <h3>Key Features</h3>
              <ul className="features-list">
                {project.features.map((feature: string, index: number) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>
            Close Project
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
