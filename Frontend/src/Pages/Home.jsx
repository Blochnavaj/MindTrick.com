 import React from 'react'
import Hero from '../Components/Common/Hero'
import ModeWork from '../Components/Common/ModeWork'
import ExploreServices from '../Components/Common/ExploreServices'
import Testimonials from '../Components/Common/Testimonials'
import Feedback from '../Components/Common/Feedback'
import FAQ from '../Components/Common/FAQ'
// import MentalHealthIssues from '../Components/Common/MentalHealthIssues'

function Home() {
  return (
    <div>
      {/* Hero section in home page */}
      <Hero />

      {/* Mode of work 
          (Why Online Counseling?, How it works?, Benefits of Online Counseling?) */}
      <ModeWork />

      {/* Explore services 
          (Individual, Couples, Family, Group, Teen, Child Counseling) */}
      <ExploreServices />

      {/* Mental health issues section */}
      {/* <MentalHealthIssues /> */}

      {/* Testimonials section in home page */}
      <Testimonials />


      {/* Feedback section  */}
      <Feedback/>

      {/* Faq section  */}
      <FAQ/>
    </div>
  )
}

export default Home
