import React from 'react'
import Hero from '../Components/Common/Hero'
import ModeWork from '../Components/Common/ModeWork'
import ExploreServices from '../Components/Common/ExploreServices'
import MentalHealthIssues from '../Components/Common/MentalHealthIssues'

function Home() {
  return (
    <div>
      <Hero />
      <ModeWork/>
      <ExploreServices/>
      {/* <MentalHealthIssues/> */}
    </div>
  )
}

export default Home