import React from 'react';
import './TeamsSection.css';

export const TeamsSection: React.FC = () => {
  const teamMembers = [
    {
      name: 'Abdelgadir Yousif',
      role: 'CEO',
      image: '/people/abdelgadir.jpeg'
    },
    {
      name: 'Al Tahir',
      role: 'General Manager',
      image: '/people/al tahir.jpeg'
    },
    {
      name: 'Mohamed Elhag',
      role: 'Director of Procurement & Supply Chain',
      image: '/people/mohamed.jpeg'
    },
    {
      name: 'Wafaa Yousif',
      role: 'Customer Happiness Consultant',
      image: '/people/wafaa.jpeg'
    },
    {
      name: 'Dalia Malik',
      role: 'Supply Chain Manager',
      image: '/people/dalia.jpeg'
    }
  ];

  return (
    <section className="teams-section" id="team">
      <div className="teams-container">
        <h2 className="teams-title">
          Passionate Professionals<br />
          Committed To Delivering Excellence
        </h2>
        <p className="teams-description">
          At Joelisa, our success hinges on the expertise and dedication of our exceptional team. 
          Comprised of logistics specialists, customer service experts, and innovative problem solvers, 
          each member plays a crucial role in ensuring seamless operations and unparalleled service.
        </p>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-image-wrapper">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="team-image"
                />
              </div>
              <h3 className="team-name">{member.name}</h3>
              <p className="team-role">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
