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
                    description="We offer both face-to-face and online counseling services, with a multidisciplinary team of 200+ experts, ready to support you with any mental health concern."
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