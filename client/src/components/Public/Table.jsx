
import { Check, X} from 'lucide-react'
export default function Table () {
  return (
    <div className='overflow-x-auto'>
      <table className='table'>
        <thead>
          <tr>
            <th></th>
            <th className='text-primary text-center'>OzvemSa</th>
            <th className='text-center'>AI asistenti</th>
            <th className='text-center'>Ostatné</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <th>iOS & Android</th>
            <td className='text-primary flex items-center justify-center'><Check /></td>
            <td className='text-secondary'><Check className='mx-auto' /></td>
            <td className='text-secondary'><X className='mx-auto' /></td>
            
          </tr>
          <tr>
            <th>Bez inštalovania</th>
            <td className='text-primary flex items-center justify-center'><Check /></td>
            <td className='text-secondary'><Check className='mx-auto' /></td>
            <td className='text-secondary'><X className='mx-auto' /></td>
          </tr>
          <tr>
            <th>Popis zákazky</th>
            <td className='text-primary flex items-center justify-center'><Check /></td>
            <td className='text-xs text-secondary'><X className='mx-auto'/></td>
            <td className='text-secondary'><X className='mx-auto' /></td>
          </tr>
          <tr>
            <th>Cena</th>
            <td className='text-primary font-bold flex items-center justify-center'>17€/mes.</td>
            <td className='text-secondary text-xs text-center'>Od 49€/mes.</td>
            <td className='text-secondary text-xs'>9-10€/mes.</td>
          </tr>
        </tbody>

      </table>
    </div>
  )
}