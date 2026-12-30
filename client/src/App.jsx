import { Routes, Route} from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import PublicLayout from './layouts/PublicLayout.jsx'

import LandingPage from './pages/LandingPage.jsx'
import ClientFormPage from './pages/ClientFormPage.jsx'
import ForwardingGeneratorPage from './pages/ForwardingGeneratorPage.jsx'
import AuthPage from './pages/AuthPage.jsx'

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
        <Route path='/dopyt/:token' element={<ClientFormPage />} />
      </Routes>
    </>
  )
}

export default App
