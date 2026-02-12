import React from 'react'
import ServicesHero from '../Components/Common/ServicesHero'
import { assets } from '../assets/assets'
import MissionSection from '../Components/Common/MissionSection'
import HealingSeminarSection from '../Components/Common/HealingSeminarSection'
import Gallery from '../Components/Common/Gallery'
import {  useNavigate } from 'react-router-dom'

function About() {

   const navigate = useNavigate();
  return (
    <section>

      <div>
        <ServicesHero
          title="About Mind Trick"
          description="Our clinic is built on compassion, confidentiality, and evidence-based therapy approaches."
          primaryButtonText="Meet Our Team"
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