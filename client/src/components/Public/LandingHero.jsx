import { Link } from 'react-router-dom'
import Table from './Table.jsx'

export default function LandingHero () {

  return (

    <>
      <section id='hero' className='py-8 md:py-24 flex flex-col md:flex-row items-center md:justify-center gap-8 md:gap-2'>
        <div className='w-full flex flex-col space-y-4'>
          <span className='badge badge-outline'>
            <div className="inline-grid *:[grid-area:1/1]">
              <div className="status status-primary animate-ping"></div>
              <div className="status status-primary"></div>
            </div>
            Pre živnostníkov</span>
          <h1 className='text-2xl font-display font-bold'>
            <span className='text-primary'>Nezdvihnutý hovor</span><br /> neznamená stratenú zákazku.
          </h1>
          <p className='text-secondary'>Cez bezplatné presmerovanie hovoru odošleme volajúcemu servisnú SMS s mini-formulárom na popis a fotku zákazky. Vy potom zavoláte späť už pripravený.</p>
          <div className='flex flex-row items-center w-full gap-2'>
            <Link to='/auth' className='btn btn-primary'>Aktivovať</Link>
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
      <section id='table' className='py-8 md:py-24 px-4 bg-base-100 flex items-center justify-center'>
        <Table />
      </section>
      <section id='price' className='py-8 md:py-24 px-4 flex flex-col items-center bg-base-200'>
        <h2 className='text-xl font-display font-bold text-center'>
          <span>Jedna jasná cena. </span>
          <span className='text-primary'>Zaplatí sa z prvej zákazky.</span>
        </h2> 
        <p className='text-xs text-secondary text-center mb-8'>Žiadne zložité tarify ani skryté poplatky.</p>
        <div className='card bg-base-100 shadow-md w-fit'>
          <div className='card-body space-y-4'>
            <span className='badge badge-primary badge-xs'>Jeden jednoduchý balík</span>
            <div id='price-box' className='flex flex-row justify-between items-center'>
              <span className='text-3xl font-bold'>Cena</span>
              <span className='text-primary text-xl font-bold'>17€/mes.</span>
            </div>
            <ul className='text-primary text-xs flex flex-col gap-2' >
              <li>✓ Okamžité odoslanie SMS pri zmeškanom hovore</li>
              <li>✓ Mini-formulár s popisom a fotkou zákazky</li>
              <li>✓ Funguje na iPhone aj Androide (bez appky)</li>
              <li>✓ Nastavenie za 2 minúty cez kód **61*</li>
            </ul>
            <Link to='/auth' className='btn btn-primary'>Aktivovať za 17€ mesačne</Link>
            <p className='text-[10px] text-secondary text-center'>Bez viazanosti · Zrušíte kedykoľvek</p>
          </div>
        </div>
      </section>
      <section id='faq' className='py-8 md:py-24 px-2 bg-base-100 flex flex-col items-center gap-4'>
        <h2 className='text-xl font-bold font-display text-primary'>Často kladené otázky</h2>
        <div className='flex flex-col gap-2 items-center w-full'>
          <div className='collapse bg-base-100 border border-base-300'>
            <input type='checkbox' />
            <div className='collapse-title font-semibold'>Presmerujú sa mi všetky hovory, alebo len tie zmeškané?</div>
            <div className='collapse-content text-sm'>Presmerujú sa iba hovory, ktoré nezdvihnete (alebo keď ste mimo signálu). Ak hovor zdvihnete normálne, nič sa nedeje.</div>
          </div>

          <div className='collapse bg-base-100 border border-base-300'>
            <input type='checkbox' />
            <div className='collapse-title font-semibold'>Musím si do mobilu inštalovať nejakú aplikáciu?</div>
            <div className='collapse-content text-sm'>Nie. Služba funguje čisto cez sieť operátora na iPhone aj Androide.</div>
          </div>


          <div className='collapse bg-base-100 border border-base-300'>
            <input type='checkbox' />
            <div className='collapse-title font-semibold'>Ako to zapnem a ako to kedykoľvek vypnem?</div>
            <div className='collapse-content text-sm'>Zapnete vytočením jedného kódu (**61*...# - záleží od vášho operátora). Vypnete kedykoľvek vytočením ##61# — za 2 sekundy je všetko späť.</div>
          </div>


          <div className='collapse bg-base-100 border border-base-300'>
            <input type='checkbox' />
            <div className='collapse-title font-semibold'>Platím niečo operátorovi za presmerovanie?</div>
            <div className='collapse-content text-sm'>Podmienené presmerovanie na slovenské číslo je u väčšiny paušálov v cene minút; presné podmienky závisia od vášho operátora.</div>
          </div>
        </div>
      </section>
      <section id='cta' className='py-8 md:py-24 px-4 bg-base-200 flex flex-col items-center justify-center gap-4'>
        <h2 className='font-bold text-center font-display text-2xl'>
          <span>Nestrácajte zákazky, </span>
          <span className='text-primary'>keď máte plné ruky práce.</span>
        </h2>
        <p className='text-xs text-secondary'>Nastavíte za 2 minúty. Funguje na iPhone aj Androide bez inštalácie appky.</p>
        <Link to='/auth' className='btn btn-lg btn-primary'>Aktivovať za 17€ mesačne.</Link>
      </section>
    </>
  )
}