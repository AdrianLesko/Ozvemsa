import { Routes, Route} from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout.jsx'
import LandingPage from './pages/LandingPage.jsx'
function App() {


  return (
    <Routes>
      <Route path='/' element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
      </Route>
    </Routes>
  )
}

export default App
