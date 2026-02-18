import React from 'react'
import p1 from '../assets/project1.svg'
import p2 from '../assets/project2.svg'
import p3 from '../assets/project3.svg'
import p4 from '../assets/project4.svg'
import p5 from '../assets/project5.svg'
import p6 from '../assets/project6.svg'

const projects = [
  {
    title: 'Portfolio Website',
    desc: 'This site — a fast React + Vite portfolio showcasing projects and skills.',
    tech: ['React', 'Vite', 'CSS'],
    image: p1
  },
  {
    title: 'Realtime Chat App (MERN)',
    desc: 'A chat application with authentication, websockets, and REST APIs.',
    tech: ['MongoDB', 'Express', 'React', 'Node', 'Socket.IO'],
    image: p2
  },
  {
    title: '3D Scene & Render (Blender)',
    desc: 'A stylized 3D environment and rendered hero scene created in Blender.',
    tech: ['Blender', 'Cycles'],
    image: p3
  },
  {
    title: '2D Platformer (Unity)',
    desc: 'A small platformer prototype with player movement, enemies, and levels.',
    tech: ['Unity', 'C#'],
    image: p4
  },
  {
    title: 'C Algorithms Library',
    desc: 'Collection of data structures and algorithms implemented in C for learning.',
    tech: ['C'],
    image: p5
  },
  {
    title: 'Inventory System (Java)',
    desc: 'Desktop inventory management app built with Java and a lightweight DB.',
    tech: ['Java'],
    image: p6
  }
]

export default function Projects(){
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map((p, i) => (
          <article
            key={i}
            className="card reveal"
            onMouseMove={(e)=>{
              const el = e.currentTarget
              const rect = el.getBoundingClientRect()
              const x = e.clientX - rect.left - rect.width/2
              const y = e.clientY - rect.top - rect.height/2
              el.style.transform = `rotateX(${(-y/20)}deg) rotateY(${(x/20)}deg) scale(1.025)`
            }}
            onMouseLeave={(e)=>{e.currentTarget.style.transform='none'}}
          >
            {p.image && <img src={p.image} alt={p.title} className="project-img" />}
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <p className="muted">Tech: {p.tech.join(' • ')}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
