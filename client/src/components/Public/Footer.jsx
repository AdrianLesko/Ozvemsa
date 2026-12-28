import { Link } from 'react-router-dom'
export default function Footer () {

  return (
    <footer className='h-16 bg-neutral mt-16'>
      <div className='max-w-2xl mx-auto px-4 flex flex-col md:flex-row justify-center items-center flex-wrap md:justify-between md:items-center h-full'>
        <Link href='/' className='flex flex-row items-center justify-center font-display font-bold md:font-extrabold text-2xl'>
        <span className='text-primary'>•</span>
        <span className='text-base-100'>Ozvem</span>
        <span className='text-primary'>Sa</span>
        <span className='ml-2 text-xs text-base-100'>© 2026</span>
        </Link>
        
        <ul className='flex flex-row'>
          <li>
            <Link className="btn btn-neutral btn-sm">Ako to funguje?</Link>
          </li>
          <li>
            <Link className="btn btn-neutral btn-sm">Cenník</Link>
          </li>
          <li>
            <Link className="btn btn-neutral btn-sm">FaQ</Link>
          </li>
          <li>
            <Link className="btn btn-neutral btn-sm">Podmienky</Link>
          </li>
       </ul>
      </div>

      
    </footer>
  )
}