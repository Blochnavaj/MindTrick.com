import React from 'react'
import ServicesHero from '../Components/Common/ServicesHero'

function Psychologist() {
    return (
        <section>

            <div>
                <ServicesHero
                    title="Mindful Insights Psychologist"
                    description="We offer both face-to-face and online counseling services, with a multidisciplinary team of 200+ experts, ready to support you with any mental health concern."
                    primaryButtonText="Online Appointment"
                    secondaryButtonText="Explore Our Services"
                    onPrimaryClick={() => console.log("Appointment Clicked")}
                    onSecondaryClick={() => console.log("Explore Clicked")}
                />
            </div>

        </section>
    )
}

export default Psychologist