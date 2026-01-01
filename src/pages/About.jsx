import React from 'react'
import './About.css'
const About = () => {
  return (
    <div className='container-about'>
      <div className='content-container'>
        <h2 className='content-heading'>About Us</h2>
        <p>NGOHelpUs is a professional service platform dedicated to supporting NGOs, trusts, and social organizations with complete registration, compliance, and documentation solutions. We aim to simplify legal and procedural work so organizations can focus on serving society.

We provide end-to-end services including NGO Registration, Mini NGO Registration, Ministry and Department Registrations, 12A & 80G Certification, FCRA Registration, ITR and Audit support, Darpan Registration, Website and Logo Development, DPR preparation, and Online RFP/Project Submission.

With transparency, reliability, and timely execution, NGOHelpUs stands as a trusted partner for NGOs at every stage of their journey</p>
      </div>
      <div className='image'>
        <img src="/ngoAbout.jpg" alt="" />
      </div>
    </div>
  )
}

export default About
