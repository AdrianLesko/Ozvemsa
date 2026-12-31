import { Outlet, Link, NavLink} from 'react-router-dom'
import { House, Settings, Mail } from 'lucide-react'

export default function DashboardLayout () {

  return (
    <div className='drawer lg:drawer-open bg-base-200 min-h-dvh'>
      <input id='dashboard-drawer' className='drawer-toggle' type='checkbox' />

      <div className='drawer-content flex flex-col'>
        <header className='lg:hidden bg-base-100 border-b border-base-300 flex items-center justify-between px-4 py-3'>
          <div className='flex flex-row items-center font-display font-bold md:font-extrabold text-2xl'>
            <span className='text-primary'>•</span>
            <span>Ozvem</span>
            <span className='text-primary'>Sa</span>
          </div>
          <div className='flex justify-center items-center'>
            <span className='badge badge-primary'>4/60 SMS</span>
            <button className='btn btn-ghost'>Odhlásiť sa</button> 
          </div>
        </header>

        <main className='flex-1 w-full max-w-6xl mx-auto p-4 md:p-8 pb-24 lg:pb-8'>
          <Outlet /> 
        </main>

        <div className='lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 shadow-lg border border-base-300 grid grid-cols-3 bg-base-100 rounded-lg w-full py-2'>
          <NavLink to='/dashboard/dopyty' end className={({isActive}) => `flex flex-col items-center justify-center` }>
            <Mail />
            <span className=''>Dopyty</span>
          </NavLink>
          <NavLink to='/dashboard' end className={({isActive}) => ` flex flex-col items-center justify-center` }>
            <House />
            <span className=''>Domov</span>
          </NavLink>
          <NavLink to='/dashboard/nastavenia' end className={({isActive}) => `flex flex-col items-center justify-center` }>
            <Settings />
            <span className=''>Nastavenia</span>
          </NavLink>
        </div>
      </div>

      <div className='drawer-side'>
        <label htmlFor='dashboard-drawer' className='drawer-overlay'></label>
        <aside className='w-64 min-h-full bg-base-100 border-r border-base-300 flex flex-col p-4'>
           <div id='logo' className='flex flex-row items-center font-display font-bold md:font-extrabold text-2xl'>
            <span className='text-primary'>•</span>
            <span>Ozvem</span>
            <span className='text-primary'>Sa</span>
          </div>
          <div id='links' className='flex flex-col font-semibold gap-4 mt-12'>
            <Link to='#' className='flex items-center gap-2'>
              <House />
              <span>Domov</span>
            </Link>
            <Link to='#' className='flex items-center gap-2'>
              <Mail/>
              <span>Dopyty</span>
            </Link>
            <Link to='#' className='flex items-center gap-2'>
              <Settings />
              <span>Nastavenia</span>
            </Link>
          </div>
          <div id='profile' className='w-full border-t border-base-300 mt-auto'>

          </div>

        </aside>
      </div>
      
    </div>
  )
}