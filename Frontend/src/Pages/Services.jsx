import React from 'react'
import ServicesHero from '../Components/Common/ServicesHero'
import Services from '../Components/Common/Services'
import { useNavigate } from 'react-router-dom';
function ServicesPage() {
    const navigate = useNavigate();
    return (
        <section>

            <div>
                {/* resuable components */}

                <ServicesHero
                    title="Mind Trick Services"
                    description="We offer both face-to-face and online counseling services, with a multidisciplinary team of 200+ experts, ready to support you with any mental health concern."
                    primaryButtonText="Online Appointment"
                    secondaryButtonText="Explore Our Services"
                     onPrimaryClick={() => navigate("/contact")}
                    onSecondaryClick={() => navigate("/services")}
                />
            </div>
  
             <hr  className='w-[80%]  mx-auto'/>
            {/* services section */}

            <Services/>

        </section>
    )
}

export default ServicesPage