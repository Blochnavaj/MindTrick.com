import React from 'react'
import { Routes, Route } from 'react-router-dom'
import UserLayout from './Components/Layout/UserLayout'
import About from './Pages/About'
import Home from './Pages/Home'
import Services from './Pages/Services'
import Contact from './Pages/Contact'
import Psychologist from './Pages/Psychologist'
import ScrollToTop from './Components/Common/ScrollToTop'
import AdminLayout from './Components/Admin/AdminLayout'
import AdminDashboardPage from './Pages/AdminDashboard'
import AdminModeWork from './Components/Admin/AdminModeWork'
import AdminAbout from './Components/Admin/AdminAbout'
import AdminContact from './Components/Admin/AdminContact'
import AdminServices from './Components/Admin/AdminServices'
import AdminDoctors from './Components/Admin/AdminDoctors'
import AdminChangeLogo from './Components/Admin/AdminChangeLogo'
import ServicesIcon from './Components/Admin/ServicesIcon'
import TestimonialsIcons from './Components/Admin/TestimonialsIcons'
import FeedbackSection from './Components/Admin/FeedbackSection'
import AdminRoute from './routes/AdminRoute'
import AdminFAQAdd from './Components/Admin/AdminFAQAdd'
import AdminOurMission from './Components/Admin/AdminOurMission'
import AdminSeminar from './Components/Admin/AdminSeminar'
import AdminGallery from './Components/Admin/AdminGallery'
import WebsiteSetting from './Components/Admin/WebsiteSetting'
import { Toaster } from 'react-hot-toast'
function App() {
  return (
    <>
      <ScrollToTop />
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>

        <Route path='/' element={<UserLayout />}>
          <Route index element={<Home />} />
          <Route path='about-us' element={<About />} />
          <Route path='services' element={<Services />} />
          <Route path='contact' element={<Contact />} />
          <Route path='psychologist' element={<Psychologist />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<AdminRoute />} >
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="mode-work" element={<AdminModeWork />} />
            <Route path="logo" element={<AdminChangeLogo />} />
            <Route path='services-icons' element={<ServicesIcon />} />
            <Route path='testimonials-icons' element={<TestimonialsIcons />} />
            <Route path='feedback-section' element={<FeedbackSection />} />
            <Route path='faq-add' element={<AdminFAQAdd />} />

            <Route path="website/about" element={<AdminAbout />} />
            <Route path='website/about/mission' element={<AdminOurMission />} />
            <Route path='website/about/seminar' element={<AdminSeminar />} />
            <Route path='website/about/gallery' element={<AdminGallery />} />
            <Route path="website/contact" element={<AdminContact />} />
            <Route path="website/services" element={<AdminServices />} />
            <Route path="website/psychologists" element={<AdminDoctors />} />
            <Route path="website-setting" element={<WebsiteSetting />} />

          </Route>
        </Route>
      </Routes>
    </>
  )
}

export default App