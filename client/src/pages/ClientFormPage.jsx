import { Form, Loading, Error } from '../components/ClientForm/ClientFormContent.jsx'
import { useState } from 'react'
import toast from 'react-hot-toast'

const mockConfig = {
  businessName: 'Elektro Kováč',
  askName: true,
  askCity: true,
  askPhotos: true,
}



export default function ClientFormPage () {

  const [formData, setFormData] = useState(
    {
      description: '',
      name: '',
      city: '',
    }
  )
  const [photos, setPhotos] = useState([])
  const [status, setStatus] = useState('form')

  const handleChange = (e) => {
    const name = e.target.name
    const value = e.target.value
    console.log(name,value)

    setFormData(prev => ({...prev, [name]: value}))
  }

  const handleChangePhotos = (e) => {
    const selected = Array.from(e.target.files)

    setPhotos(prev => [...prev, ...selected].slice(0,2))
    e.target.value = ''
  }

  const removePhoto = (i) => {
    setPhotos(prev => prev.filter((_, index) => i !== index))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const { description, name, city} = formData

    if (!description.trim()) {
      toast.error('Vyplňte popis.')
      return
    }

    if (mockConfig?.askName && !name.trim()){
      toast.error('Vyplňte meno')
    }

    if (mockConfig?.askCity && !city.trim()){
      toast.error('Vyplňte mesto alebo obec')
      return
    }

    
    return
  }

  return (
    <div id='wrapper' className='bg-base-200 px-4 py-6 min-h-dvh flex flex-col gap-2'>
        <main className='flex-1 w-full max-w-md mx-auto bg-base-100 p-4 border border-base-300 rounded-md shadow-xs flex flex-col'>
          {status === 'form' && <Form 
            config={mockConfig} 
            handleChange={handleChange} 
            handleSubmit={handleSubmit} 
            formData={formData}
            photos={photos}
            handleChangePhotos={handleChangePhotos}
            removePhoto={removePhoto}
            
            />}
          {status === 'loading' && <Loading />}
          {status === 'error' && <Error />}
          
        </main>
        <aside className='text-center'>
          <p className='text-xs text-secondary'>Rýchly dopyt zabezpečuje <span className='text-primary'>OzvemSa.site</span></p>
        </aside>
    </div>
  )
}