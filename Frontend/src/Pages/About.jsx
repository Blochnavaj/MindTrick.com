import React from 'react'
import ServicesHero from '../Components/Common/ServicesHero'
import { assets } from '../assets/assets'
import MissionSection from '../Components/Common/MissionSection'
import HealingSeminarSection from '../Components/Common/HealingSeminarSection'
import Gallery from '../Components/Common/Gallery'
import { useNavigate } from 'react-router-dom'

function About() {

  const navigate = useNavigate();
  return (
    <section>

      <div>
        <ServicesHero
          title="About Mind Trick Clinic"
          description="Mind Trick Clinic is dedicated to helping individuals improve their mental and emotional well-being through compassionate counseling and proven psychological techniques. Our goal is to create a safe space where clients can heal, grow, and regain balance in their lives."
          primaryButtonText="Meet Your Psychologist"
          secondaryButtonText="Book Consultation"
          onPrimaryClick={() => navigate("/contact")}
          onSecondaryClick={() => console.log("Explore Clicked")}
        />
      </div>

      {/* section 1 */}
      <MissionSection />

      {/* section 2 */}
      <HealingSeminarSection />

      {/* section 3 */}
      <Gallery />
    </section>
  )
}

export default About