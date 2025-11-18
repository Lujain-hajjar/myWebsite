import "./Header.css";



const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h2>Portfolio</h2>
          </div>
          <nav className="nav">
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#portfolio">Portfolio</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>

          {/* إضافة زر تغيير الوضع إذا كنت تريدين استخدامه */}
          <div className="header-actions">
           
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
