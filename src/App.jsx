import React from 'react'
import Header from './components/Header'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Background from './components/Background'
import { useEffect } from 'react'

export default function App() {
  return (
    <div className="container">
      <Background />
      <Header />
      <main>
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">© {new Date().getFullYear()} Jagdish Chandra Mahato</footer>
    </div>
  )
}

// Reveal animations: observe elements with class 'reveal' and add 'in-view' when visible
export function AppInit(){
  useEffect(()=>{
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('in-view')
        }
      })
    },{threshold:0.12})
    document.querySelectorAll('.reveal').forEach(el=>obs.observe(el))
    return ()=>obs.disconnect()
  },[])
  return null
}
