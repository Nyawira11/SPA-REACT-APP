function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">◆</span>
          <span className="logo-text">Creative<span className="logo-accent">Agency</span></span>
        </div>
        <nav className="nav">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
      <div className="hero">
        <h1>Our Creative <span className="accent">Portfolio</span></h1>
        <p>Showcasing our best work across web design, branding, and digital experiences.</p>
      </div>
    </header>
  )
}

export default Header
