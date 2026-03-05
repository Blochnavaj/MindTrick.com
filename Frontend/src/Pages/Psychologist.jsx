import React from 'react'
import ServicesHero from '../Components/Common/ServicesHero'
import Psychologist from '../Components/Common/Psychologist/Psychologist'
import { useNavigate } from 'react-router-dom';

function PsychologistPage() {
     const navigate = useNavigate();
    return (
        <section>

            <div>
                <ServicesHero
                title="Mind Trick Psychologist"
  description="Meet the psychologist behind Mind Trick Clinic. We provide professional mental health counseling, helping individuals manage stress, anxiety, trauma, and personal challenges through confidential and evidence-based therapy."
                    primaryButtonText="Online Appointment"
                    secondaryButtonText="Explore Our Services"
                     onPrimaryClick={() => navigate("/contact")}
                    onSecondaryClick={() => navigate("/services")}
                />
            </div>

            {/* doctor  Psychologist info component */}
            <Psychologist />

        </section>
    )
}

export default PsychologistPage