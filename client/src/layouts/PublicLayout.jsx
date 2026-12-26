import { Outlet } from 'react-router-dom'

import Header from '../components/Public/Header.jsx'
import Footer from '../components/Public/Footer.jsx'

export default function PublicLayout () {
  
  return (
    <div className='bg-base-100'>
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}