
import ForwardingGenerator from '../components/Public/ForwardingGenerator/ForwardingGenerator.jsx'

export default function ForwardingGeneratorPage () {

  return (
    <main className='flex flex-col max-w-2xl min-h-dvh mx-auto py-8 md:py-24 px-4 space-y-8'>
      <h1 className='font-display font-bold text-xl md:text-2xl'>Generátor presmerovania hovoru, keď nezdvihnete.</h1> 

      <ForwardingGenerator />
    </main>
  )
}