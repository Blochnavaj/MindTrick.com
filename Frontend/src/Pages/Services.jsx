import React from 'react'
import ServicesHero from '../Components/Common/ServicesHero'
import Services from '../Components/Common/Services'
function ServicesPage() {
    return (
        <section>

            <div>
                {/* resuable components */}

                <ServicesHero
                    title="Mindful Insights Services"
                    description="We offer both face-to-face and online counseling services, with a multidisciplinary team of 200+ experts, ready to support you with any mental health concern."
                    primaryButtonText="Online Appointment"
                    secondaryButtonText="Explore Our Services"
                    onPrimaryClick={() => console.log("Appointment Clicked")}
                    onSecondaryClick={() => console.log("Explore Clicked")}
                />
            </div>
  
             <hr  className='w-[80%]  mx-auto'/>
            {/* services section */}

            <Services/>

        </section>
    )
}

export default ServicesPage