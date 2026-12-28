import { ImagePlus, CircleX} from 'lucide-react'
export function Form ( { config, handleSubmit, handleChange, formData, handleChangePhotos, photos, removePhoto} ) {
  
  

  return (
    <form onSubmit={handleSubmit} className='w-full flex flex-col gap-4 flex-1'>

      <div id='info' className='w-full flex flex-col gap-2'>
        <span className='badge badge-primary'>Nová zákazka</span>
        <h1 className='text-xl font-bold font-display'>{config?.businessName}</h1>
        <p className='text-xs text-secondary'>Vaše číslo už máme, stačí napísať, s čím potrebujete pomôcť.</p>
      </div>

      <fieldset className='fieldset'>
        <legend className='fieldset-legend'>Popis problému</legend>
        <textarea 
          name='description' 
          className='textarea w-full text-base' 
          placeholder='potrebujem strih, potrebujem pravit zachod...' 
          value={formData?.description}
          onChange={(e) => handleChange(e)}
        />
      </fieldset>

      {config?.askName && (
        <fieldset className='fieldset'>
          <legend className='fieldset-legend'>Vaše Meno</legend>
          <input 
            type='text' 
            name='name' 
            className='input w-full text-base' 
            placeholder='Janko Prach' 
            value={formData?.name}
            onChange={e => handleChange(e)}
          /> 
        </fieldset>
      )}

      {config?.askCity && (
         <fieldset className='fieldset'>
          <legend className='fieldset-legend'>Mesto alebo obec</legend>
          <input 
            type='text' 
            name='city' 
            className='input w-full text-base' 
            placeholder='Orkucany' 
            value={formData?.city}
            onChange={e => handleChange(e)}
          /> 
        </fieldset>
      )}

      {config?.askPhotos && (
        <fieldset className='fieldset'>
          <label className='border-2 border-primary border-dashed rounded-md text-center cursor-pointer block px-6 py-4'>
            <div className='flex flex-col items-center justify-center'>
              <ImagePlus className='text-primary' />
              <span className='text-primary font-semibold'>Vybrať fotku (max. 2)</span>
            </div>
            <input type='file' accept='image/*' multiple className='hidden' onChange={e => handleChangePhotos(e)} />
          </label>
          {photos.length > 0 && (
            <figure className='flex flex-row justify-center gap-8 p-2 bg-base-200 rounded-xl border border-base-300'>
              {photos.map((photo, i)=> {
                return <div key={i} className='relative w-20 h-20'>
                  <img src={URL.createObjectURL(photo)} alt='Nahlad' className='w-full h-full rounded-md object-cover' />
                  <button type='button' className='absolute -top-2 -left-2 bg-base-200 rounded-full p-1' onClick={() => removePhoto(i)}><CircleX className='text-error'/></button>
                </div>
              })}
            </figure>
          )}
        </fieldset> 
      )}

      <button type='submit' className='btn btn-primary mt-auto'>Odoslať dopyt</button>
   </form>
  )
}

export function Loading () {

}

export function Error () {

}