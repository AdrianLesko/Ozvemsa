import { Routes, Route} from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import PublicLayout from './layouts/PublicLayout.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'

import LandingPage from './pages/LandingPage.jsx'
import ClientFormPage from './pages/ClientFormPage.jsx'
import ForwardingGeneratorPage from './pages/ForwardingGeneratorPage.jsx'
import AuthPage from './pages/AuthPage.jsx'

import HomePage from './pages/dashboard/HomePage.jsx'
import InquiryPage from './pages/dashboard/InquiryPage.jsx'
import SettingsPage from './pages/dashboard/SettingsPage.jsx' 

function App() {


  return (
    <>
      <Toaster position='top-center'/>
      <Routes>
        <Route path='/' element={<PublicLayout />}>
          <Route index element={<LandingPage />} />
          <Route path='presmerovanie-hovoru' element={<ForwardingGeneratorPage />} />
        </Route>
        <Route path='/auth' element={<AuthPage />} />
        
        <Route path='/dashboard' element={<DashboardLayout />}> 
          <Route index element={<HomePage />} />
          <Route path='dopyty' element={<InquiryPage />} /> 
          <Route path='nastavenia' element={<SettingsPage />} />
        </Route>

        <Route path='/dopyt/:token' element={<ClientFormPage />} />
      </Routes>
    </>
  )
}

export default App
