import { useState, useEffect } from 'react'
import { PhoneIncoming, TriangleExclamationPoint} from 'lucide-react'
import toaster from 'react-hot-toast'

const OPERATORS = [{
    name:'Telekom',
    color: '#FF00A1',
  }, {
    name:'Orange',
    color:'#FF9000', 
  }, {
    name:'4ka',
    color: '#FFC800',
  }, {
    name:'O2',
    color: '#001EFF',
  }, {
    name:'Tesco',
    color: '#FF3700',
    
  }, {
    name: 'Iné',
    color: '#000000'
  }] 

const DURATION = ['5', '10', '15', '20', '25', '30']

export default function ForwardingGenerator () {
  const [operator, setOperator] = useState('Telekom')
  const [phone, setPhone] = useState('')
  const [duration, setDuration] = useState('20')
  const [isValid, setIsValid] = useState(false)
  const [number, setNumber] = useState('')

  const validateInput = (input) => {
    const cleared = input.replace(/\s+/g, '')
    
    if (cleared.length < 10) return false
    if (!Number(cleared)) return false

    const startsWithZero = /^0/.test(cleared)
    if (startsWithZero) {
      return cleared.replace('0', '+421')
    } 
    return cleared
  }

  useEffect(() => {
   
    const validated = validateInput(phone)
    if (validated) {
      setNumber(`**61*${validated}**${duration}#`)
      setIsValid(true)
      return
    } 
    setIsValid(false)
    return
    
  }, [duration, phone])

  const handleCopy = () => {
    navigator.clipboard.writeText(number)
    toaster.success('Skopírované do schránky')
  }

  return (
    <div className='w-full bg-base-200 rounded-md flex flex-col gap-2 p-2 shadow-md'>
      <div className='grid grid-cols-3 md:flex md:flex-row md:gap-1 rounded-md bg-base-200 tabs tabs-sm tabs-box p-1'>
        {OPERATORS.map(op => {
          return (
            <button 
            key={op.name} 
            role='tab' 
            onClick={() => setOperator(op.name)} 
            className={`tab ${op.name === operator ? 'tab-active bg-base-100 text-base-content shadow-xs font-semibold rounded-md' : ''}`}
            >
              <span className='flex gap-1.5 items-center'>
                {op.name === operator && (
                  <span style={{backgroundColor: op.color}} className='w-5 h-5 rounded-full flex items-center justify-center text-white'>
                    <PhoneIncoming className='size-3'/>
                  </span>
                )}
                <span>{op.name}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div key={operator} className='min-h-90 flex flex-col bg-base-100 rounded-md p-4 border border-base-300 animate-[fadeIn_0.2s_ease-out]'>
        {operator !== 'Iné' ? 
          <div className='flex-1 flex flex-col space-y-4'>
            <div className='flex flex-col'>
              <label className='fieldset-legend'>Číslo na presmerovanie</label>
              <input type='tel' className='input w-full text-base' value={phone} onChange={e => setPhone(e.target.value)} placeholder='0944...'/> 
            </div>
            <div className='flex flex-col'>
              <label className='fieldset-legend'>Dĺžka zvonenia v sekundách</label>
              <div className='p-1 flex flex-row w-full justify-center gap-1 bg-base-200 rounded-md border border-base-300'>
                {DURATION.map(sec => (
                  <button key={sec} className={` flex-1 btn btn-sm ${sec === duration ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setDuration(sec)}>{sec}</button>
                ))}
              </div>
            </div>

            <div id='display' className='h-16 bg-base-200 border border-base-300 rounded-md flex flex-col items-center justify-center'>
                {isValid && (
                  <span className='text-xl font-bold font-mono'>{number}</span>
                )}
            </div>
            <button disabled={!isValid} onClick={handleCopy} className='btn btn-primary mt-auto'>Skopírovať</button>
          </div>

           :
          
          <div className='flex-1 flex flex-col items-center justify-center'>
              <div role='alert' className='alert alert-warning'>
                <TriangleExclamationPoint />
                <span>Podmienené presmerovanie nemusí fungovať. Funkčnosť overte u svojho operátora.</span>
              </div>
          </div>
        }
      </div>
    </div>
  )
}