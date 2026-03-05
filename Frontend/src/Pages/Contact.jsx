import React from 'react'
import ServicesHero from '../Components/Common/ServicesHero'
import Consultation from '../Components/Common/Consultation'
import { useNavigate } from 'react-router-dom'

function Contact() {

    const navigate = useNavigate();
    return (
        <section>

            <div>
                <ServicesHero
                    title="Contact Mind Trick Clinic"
                    description="Get in touch with Mind Trick Clinic for professional psychological counseling. Book a private consultation with our experienced psychologist for anxiety, stress, relationship issues, and emotional well-being."
                    primaryButtonText="Online Appointment"
                    secondaryButtonText="Explore Our Services"
                    onPrimaryClick={() => alert("To get in touch with us, please scroll down and fill out the contact form below.")}
                    onSecondaryClick={() => navigate("/services")}
                />
            </div>


            {/* contact form */}
            <Consultation />
        </section>
    )
}

export default Contact