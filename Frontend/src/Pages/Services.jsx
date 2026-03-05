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
                   title="Mind Trick Counseling Services"
  description="Mind Trick Clinic offers professional psychological counseling services including stress management, anxiety therapy, relationship counseling, and emotional wellness support in a safe and confidential environment."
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