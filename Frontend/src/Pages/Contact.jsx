import React from 'react'
import ServicesHero from '../Components/Common/ServicesHero'
import Consultation from '../Components/Common/Consultation'
import {  useNavigate } from 'react-router-dom'

function Contact() {

     const navigate = useNavigate();
    return (
        <section>

            <div>
                <ServicesHero
                    title="Contact Us"
                    description="We offer both face-to-face and online counseling services, with a multidisciplinary team of 200+ experts, ready to support you with any mental health concern."
                    primaryButtonText="Online Appointment"
                    secondaryButtonText="Explore Our Services"
                    onPrimaryClick={() => alert("scroll down to contact form")}
                    onSecondaryClick={() => navigate("/services")}
                />
            </div>


            {/* contact form */}
             <Consultation/>
        </section>
    )
}

export default Contact