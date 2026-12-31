
import { Link } from 'react-router-dom'
import { useState } from 'react' 
export default function AuthPage () {
  const [mode,setMode] = useState('register')
  const [showPass, setShowPass] = useState(false)

  return (
    <div className='w-full min-h-dvh  bg-linear-to-br from-primary  to-blue-950 md:bg-none md:bg-base-200 flex flex-col justify-center items-center p-4 md:p-10'>
      <div className='md:hidden flex flex-col justify-center items-center w-full gap-2 mb-2'>
        <span className='font-sans font-semibold text-xs text-center text-base-100/80'>Kým máte plné ruky práce, zákazník vám sám pošle...</span>
        <span className='relative text-rotate text-xl font-display text-sky-200 font-extrabold'>
          <span className='justify-items-center'>
            <span>Fotku problému vopred</span>
            <span>Kde presne býva</span>
            <span>Čo treba opraviť</span>
            <span>Dopyt, ktorý neutiekol</span>
          </span>
        </span>
        </div>
      {/* content-card */}
      <main className='
        md:min-h-150 
        w-full max-w-md md:max-w-4xl
        grid grid-cols-1 md:grid-cols-2 
        rounded-md md:rounded-xl 
        bg-base-100
        p-4
        shadow-xl
        '>
          {/* LEFT CARD */}
          <div className='hidden md:flex w-full rounded-md bg-linear-to-br from-primary  to-blue-950 relative overflow-hidden
          md:flex-col md:items-center p-8'>
            <div id='blur-circle' className='absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none bg-white/20 blur-3xl'></div>
            <div id='gradient-content' className='flex flex-col w-full'>
              <h1 className='text-2xl font-display font-bold text-base-100 text-center'>Vitajte v OzvemSa</h1>
            </div>

            <div className='flex-1 flex flex-col justify-center items-center w-full gap-4'>
              <span className='font-sans font-semibold text-sm text-center text-base-100/80'>Kým máte plné ruky práce, zákazník vám sám pošle...</span>
              <span className='relative text-rotate text-3xl font-display text-sky-200 font-extrabold'>
                <span className='justify-items-center'>
                  <span>Fotku problému vopred</span>
                  <span>Kde presne býva</span>
                  <span>Čo treba opraviť</span>
                  <span>Dopyt, ktorý neutiekol</span>
                </span>
              </span>
              
            </div> 
            <div className='text-sm text-base-100/70 text-center'><p>Už jedna zachránená zákazka vám vráti investované peniaze.</p></div>
          </div>
          {/* RIGHT CARD - FORM */}
          <div className='flex flex-col p-4 md:p-12 gap-4'>
            <Link to='/' className='flex flex-row items-center font-display font-bold md:font-extrabold text-2xl'>
              <span className='text-primary'>•</span>
              <span>Ozvem</span>
              <span className='text-primary'>Sa</span>
            </Link>
            <div id='switcher' className='flex justify-center p-1 bg-base-200 rounded-sm relative'>
              <div className={`absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] bg-primary rounded-sm transition-transform duration-100 ease-out ${mode === 'login' ? 'translate-x-full' : 'translate-x-0'}`}></div>
              <button className={`flex-1 btn btn-sm relative z-10 bg-transparent shadow-none border-none ${mode === 'register' ? 'text-primary-content' : 'text-base-content'} transition-colors duration-300`} onClick={e => setMode('register')}>Registrácia</button>
              <button className={`flex-1 btn btn-sm relative z-10 bg-transparent shadow-none border-none ${mode === 'login' ? 'text-primary-content' : 'text-base-content'} transition-colors duration-300`} onClick={e => setMode('login')}>Prihlásenie</button>
            </div>
            <form className='flex-1 flex flex-col justify-center items-center'>
              <fieldset className={`${mode === 'login' && 'hidden'} fieldset w-full`}>
                <label className='label'>Meno alebo názov firmy</label>
                <input type='text' className='input w-full text-base placeholder:text-xs' placeholder='Zadajte Vaše meno'/>
              </fieldset>

              <fieldset className='fieldset w-full'>
                <label className='label'>Email</label>
                <input type='email' className='input w-full text-base placeholder:text-xs ' placeholder='email@example.sk' />
              </fieldset>

              <fieldset className='fieldset w-full'>
                <label className='label'>Heslo</label>
                <input type={showPass ? 'text' : 'password'} className='input w-full' />
                <div className='flex items-center justify-between w-full'>
                  <label className='label text-xs'><input type='checkbox' className='checkbox-sm' checked={Boolean(showPass)} onChange={() => setShowPass(prev => !prev)} />Zobraziť heslo</label>
                  <a href='#' className={`text-xs text-primary ${mode === 'register' && 'hidden'}`}>Zabudnuté heslo</a>
                </div>
              </fieldset>

              <div className='w-full flex flex-col items-center pt-4 mt-auto'>
                <button type='submit' className='btn btn-primary w-full'>{mode === 'login' ? 'Prihlásiť' : 'Registrovať'}</button>
                <div className='divider my-0'></div>
                <button type='button' className='btn bg-white text-black border-[#e5e5e5] w-full'>
                  <svg aria-label='Google logo' width='16' height='16' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                  Pokračovať cez Google
                </button>
              </div>
            </form>
          </div>
      </main>
      <p className='md:hidden text-center pt-4 text-xs text-sky-200 font-display font-semibold '>Už jedna zachránená zákazka vám vráti investované peniaze.</p>
    

    </div>
  )
}
