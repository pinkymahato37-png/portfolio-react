import React from 'react'

export default function Contact(){
  return (
    <section id="contact" className="section">
      <h2>Contact</h2>
      <p>Want to work together? Reach out via email@example.com</p>
      <form className="contact-form" onSubmit={(e)=>e.preventDefault()}>
        <input placeholder="Your name" />
        <input placeholder="Your email" />
        <textarea placeholder="Message" />
        <button type="submit">Send</button>
      </form>
    </section>
  )
}
