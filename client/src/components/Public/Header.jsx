import {Link} from 'react-router-dom'

export default function Header () {
  return (
    <header className='w-full py-2 bg-base-100 border-b border-base-300 shadow-xs'>
      <div className='px-4 max-w-2xl mx-auto flex flex-row justify-between'>
        <Link to='/dashboard' className='flex flex-row items-center font-display font-bold md:font-extrabold text-2xl'>
        <span className='text-primary'>•</span>
        <span>Ozvem</span>
        <span className='text-primary'>Sa</span>
        </Link>
        <nav className='hidden md:flex gap-2'>
          <Link to='#' className='btn btn-ghost btn-sm'>Ako to funguje?</Link>
          <Link to='#' className='btn btn-ghost btn-sm'>Cenník</Link>
          <Link to='#' className='btn btn-ghost btn-sm'>FaQ</Link>
        </nav>
        <Link to='/auth' className='btn btn-primary btn-sm'>Aktivovať</Link>
      </div>
    </header>
  )
} 