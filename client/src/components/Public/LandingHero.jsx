import { Link } from 'react-router-dom'

export default function LandingHero () {

  return (

    <>
      <section id='hero' className='py-8 md:py-24 flex flex-col md:flex-row items-center md:justify-center gap-8 md:gap-2'>
        <div className='w-full flex flex-col space-y-4'>
          <span className='badge badge-outline'>Pre živnostníkov</span>
          <h1 className='text-2xl font-display font-bold'>
            <span className='text-primary'>Nezdvihnutý hovor</span><br /> neznamená stratenú zákazku.
          </h1>
          <p className='text-secondary'>Cez bezplatné presmerovanie hovoru odošleme volajúcemu servisnú SMS s mini-formulárom na popis a fotku zákazky. Vy potom zavoláte späť už pripravený.</p>
          <div className='flex flex-row items-center w-full gap-2'>
            <Link to='#' className='btn btn-primary'>Aktivovať</Link>
            <Link to='#' className='btn btn-outline'>Ako to funguje?</Link>
          </div> 
        </div>

        <div className='w-full flex flex-col justify-center items-center max-w-md '>
          <div className='p-4 py-8 bg-base-200 rounded-xs flex flex-col gap-2'>
            <p className='text-xs text-secondary'>Prijaté práve teraz</p>
            <div className='bg-base-100 rounded-3xl rounded-bl-none px-4 py-2'>
              <span className='text-xs/tight'>
                Dobrý deň, práve pracujem a nemôžem zdvihnúť. 
                Popíšte mi prosím krátko zákazku a priložte fotku tu: <span className='text-primary'>[ozvemsa.site]</span>. 
                Ozvem sa vám hneď, ako to bude možné.
              </span>
            </div> 
          </div>
        </div> 
      </section>
      <section className='py-8 md:py-24 px-4 bg-base-200 flex flex-col items-center'>
        <h2 className='text-xl font-bold font-display'>
          <span className='text-primary'>Zmeškaný hovor </span>
          v teréne vás 
          <span className='text-primary'> stojí zákazku</span>
        </h2>
        <p className='text-xs text-secondary mb-8'>Keď máte ruky od práce alebo ste pod autom, telefón nezdvihnete. A zákazník nečaká.</p>
        <div id='cards' className='flex flex-col md:flex-row gap-2'>
          <div className='card bg-base-100'>
            <div className='card-body'>
              <h3 className='card-title font-semibold'>Zavoláte späť o 2 hodiny</h3>
              <p className='text-xs text-secondary'>Zákazník medzitým vytočil ďalšieho majstra v Google Mapách. Zákazku už má konkurencia.</p>
            </div>
          </div>
          <div className='card bg-base-100'>
            <div className='card-body'>
              <h3 className='card-title font-semibold'>Hlasová schránka na Slovensku nefunguje</h3>
              <p className='text-xs text-secondary'>Ľudia pri pípnutí odkazovača takmer vždy zavesia. Odkaz vám nikto nenechá.</p>
            </div>
          </div>
           <div className='card bg-base-100'>
            <div className='card-body'>
              <h3 className='card-title font-semibold'>Rýchle SMS v mobile nestačia</h3>
              <p className='text-xs text-secondary'>Vstavané odpovede na mobile vyžadujú kliknúť na displej v momente, keď telefón zvoní.</p>
            </div>
          </div>
        
        </div>
      </section>
      <section className='py-8 md:py-24 flex flex-col bg-base-100 items-center'>
        <h2 className='text-xl font-display font-bold'>Nastavíte za 2 minúty. <span className='text-primary'>Bez aplikácie.</span></h2>
        <p className='text-xs text-secondary mb-8'>Funguje na každom iPhone aj Androide cez bezplatné podmienené presmerovanie hovoru (**61*).</p>
        <div id='cards' className='flex flex-col md:flex-row gap-2'>
          <div className='card border border-base-300'>
            <div className='card-body'>
              <span className='badge badge-primary'>Krok 1</span>
              <h3 className='card-title'>Vytočíte jeden krátky kód</h3>
              <p className='text-xs text-secondary'>Na mobile raz vytočíte kód **61*. Presmeruje sa len hovor, ktorý nezdvihnete do 15 sekúnd.</p>
            </div>
          </div>

          <div className='card border border-base-300'>
            <div className='card-body'>
              <span className='badge badge-primary'>Krok 2</span>
              <h3 className='card-title'>Zákazník okamžite dostane SMS</h3>
              <p className='text-xs text-secondary'>Keď ste v práci a nezdvihnete, systém mu hneď pošle servisnú SMS s odkazom na krátky formulár.</p>
            </div>
          </div>

          <div className='card border border-base-300'>
            <div className='card-body'>
              <span className='badge badge-primary'>Krok 3</span>
              <h3 className='card-title'>Vy vidíte popis zákazky</h3>
              <p className='text-xs text-secondary'>Zákazník opíše problém a priloží fotku. Keď máte voľné ruky, zavoláte mu späť už pripravený.</p>
            </div>
          </div>
        </div>
      </section>
      <section className='py-8 md:py-24 px-4 flex flex-col md:flex-row items-center md:justify-center gap-8 md:gap-2 bg-base-200'>
        <div className='card w-full'>
          <div className='card-body  space-y-2 md:space-y-4'>
            <h2 className='card-title text-xl font-bold font-display'>
              <span>
                Žiadne zdĺhavé vypytovanie. <span className='text-primary'>Všetko máte na jednom mieste.</span>
              </span>
            </h2>
            <p className='tex-xs text-secondary'>Zákazník nemusí nič sťahovať. Po kliknutí na odkaz v SMS vyplní krátky formulár a vy vidíte zadanie ešte pred spätným volaním:</p>
            <ul className='text-xs text-primary'>
              <li>✓ Meno a telefónne číslo volajúceho</li>
              <li>✓ Krátky popis problému</li>
            </ul>
          </div>
        </div>
        <div className='p-4 w-fit md:w-full bg-base-100 flex flex-col space-y-8'>
          <span className='badge badge-primary'>Nový Formulár</span>
          <fieldset className='fieldset'>
            <legend className='fieldset-legend'>Vaše Meno</legend>
            <div className='input bg-base-100'><span className='text-xs text-secondary/50'>Janko Spokojný</span></div>
          </fieldset>
          <fieldset className='fieldset'>
            <legend className='fieldset-legend'>Popíšte Váš Problém</legend>
            <div className='textarea'><span className='text-xs text-secondary/50'>napr. Potrebujem nainštalovať záchod...</span></div>
          </fieldset>
          <div className='btn btn-primary'>Odoslať</div>
            
        </div>
      </section>
    </>
  )
}