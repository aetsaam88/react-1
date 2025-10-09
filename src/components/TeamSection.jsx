import React from "react";
import img3 from "../assets/person_3.jpg.webp";
import img5 from "../assets/person_5.jpg.webp";

const TeamSection = () => (
  <section className="team-section">
    <div className="container">
      <div className="team-member">
        <div className="member-image">
          <img src={img3} alt="Member" />
        </div>
        <div className="member-info">
          <h3>Ahmed Raza</h3>
          <p className="role">CEO & Founder</p>
          <p className="description">
            Leading our company with vision and experience in real estate.
          </p>
        </div>
      </div>

      <div className="team-member">
        <div className="member-image">
          <img src={img5} alt="Member" />
        </div>
        <div className="member-info">
          <h3>Sara Malik</h3>
          <p className="role">Marketing Head</p>
          <p className="description">
            Expert in digital property marketing and client relationships.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default TeamSection;
