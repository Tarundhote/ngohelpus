import React from "react";
import Card from "./Card";
import "./Service.css";

const Service = () => {
  return (
    <section className="services-section">
      <h2 className="services-title">Services</h2>

      <div className="card-show">
        <Card
          url="./New.png"
          altr="New"
          title="New NGO Registration"
          content="We provide complete assistance for new NGO registration, including documentation, legal compliance, and submission processes. Our expert support ensures a smooth, transparent, and hassle-free registration, helping you start your social initiative with confidence and clarity."
          btn="Register Now"
        />

        <Card 
          url="./niti.png"
          altr="NITI Aayog Registration"
          title="NITI Aayog Registration"
          content="We offer end-to-end support for NITI Aayog (NGO Darpan) registration, including document preparation and accurate data submission. Our process ensures timely approval and compliance, enabling NGOs to access government schemes and funding opportunities smoothly."
          btn="Register Now"
        />
        <Card 
          url="./ministery.png"
          altr="Various Ministry Registration"
          title="Various Ministry Registration"
          content="We assist NGOs with registrations across various government ministries and departments. From documentation to submission and compliance, our professional support ensures a smooth registration process, helping organizations become eligible for multiple government programs and grants."
          btn="Register Now"
        />
        <Card
          url="./dept.png"
          altr="Various Department Registration"
          title="Various Department Registration"
          content="We provide professional assistance for registration with various government departments. Our team handles documentation, application submission, and compliance requirements to ensure a smooth and timely registration process, enabling NGOs to operate efficiently and access departmental schemes and benefits."
          btn="Register Now"
         />
        <Card 
          url="./12A.png"
          altr="12A & 80G Registration"
          title="12A & 80G Registration"
          content="We offer complete support for 12A and 80G registration, including documentation, application filing, and compliance assistance. Our service helps NGOs obtain tax exemption benefits and build donor trust through proper legal certification."
          btn="Register Now"
        />
         <Card 
          url="./fcra.png"
          altr="FCRA Registration"
          title="FCRA Registration"
          content="We provide expert assistance for FCRA registration, including eligibility assessment, documentation, and application filing. Our professional support ensures compliance with regulations, enabling NGOs to legally receive foreign contributions with confidence and transparency."
          btn="Register Now"
        />
        <Card 
          url="./msme.png"
          altr="MSME Registration"
          title="MSME Registration"
          content="We assist organizations and NGOs with MSME registration by handling documentation and application processes efficiently. Our support helps you gain official recognition and access government benefits, schemes, and financial support smoothly."
          btn="Register Now"
        />
        
        <Card 
          url="./msme.png"
          altr="MSME Registration"
          title="MSME Registration"
          content="We assist organizations and NGOs with MSME registration by handling documentation and application processes efficiently. Our support helps you gain official recognition and access government benefits, schemes, and financial support smoothly."
          btn="Register Now"
        />
      </div>
    </section>
  );
};

export default Service;
