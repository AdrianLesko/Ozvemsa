import { Routes, Route} from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout.jsx'
import LandingPage from './pages/LandingPage.jsx'
import ClientFormPage from './pages/ClientFormPage.jsx'

function App() {


  return (
    <Routes>
      <Route path='/' element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
      </Route>
      <Route path='/dopyt/:token' element={<ClientFormPage />} />
    </Routes>
  )
}

export default App
