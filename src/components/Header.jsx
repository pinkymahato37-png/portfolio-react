import React from 'react'
// Place your uploaded portrait at `src/assets/hero-photo.jpg`
// If the file exists the header will use it; otherwise a placeholder remains.
import heroImg from '../assets/hero-photo.jpg'

export default function Header(){
  return (
    <header className="hero">
      <div className="hero-card">
        <div className="hero-top">
          <div className="brand">Jagdish</div>
          <nav className="hero-nav">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="resume">RESUME ▢</div>
        </div>

        <div className="hero-grid">
          <div className="hero-left">
            <h3 style={{color:'var(--muted)',fontWeight:600,marginBottom:8}}>Hello, I'm</h3>
            <h1 className="hero-title">Jagdish Chandra Mahato</h1>
            <h3 className="hero-sub">Creative Developer & Designer</h3>
          </div>

          <div className="hero-right">
            <div className="portrait-wrap">
              <div className="portrait-blur" />
              <img src={heroImg} alt="hero" className="portrait" />
            </div>
          </div>
        </div>

        <div className="side-socials">
          <a href="#" aria-label="linkedin">in</a>
          <a href="#" aria-label="github">gh</a>
          <a href="#" aria-label="dribbble">db</a>
          <a href="#" aria-label="codepen">cp</a>
        </div>

        <div className="card-glow" />
      </div>
    </header>
  )
}
