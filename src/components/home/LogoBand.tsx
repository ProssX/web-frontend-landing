import andenUtn from '../../assets/incubadoras/anden-utn.png'
import founderInstitute from '../../assets/incubadoras/founder-institute.png'

const logos = [
  { src: founderInstitute, alt: 'Founder Institute', className: 'h-14' },
  { src: andenUtn, alt: 'Andén UTN', className: 'h-[30px]' },
]

// Con pocos logos la banda los repite con mucho aire para que no se note.
const REPEAT = 4

export default function LogoBand() {
  const items = Array.from({ length: REPEAT }, () => logos).flat()

  return (
    <section className="pb-16 pt-6 text-center" aria-label="Confían en nosotros">
      <div className="container">
        <span className="label">Confían en nosotros</span>
        <div className="logo-band mt-6 overflow-hidden">
          <div className="logo-band-track flex w-max">
            {/* Dos tandas iguales: la animación corre una y vuelve al inicio sin salto. */}
            {[0, 1].map((half) => (
              <div key={half} className="flex" aria-hidden={half === 1}>
                {items.map((logo, i) => (
                  <span key={`${half}-${i}`} className="flex h-16 min-w-[160px] items-center justify-center pr-16 sm:min-w-[220px] sm:pr-28">
                    <img src={logo.src} alt={half === 0 && i < logos.length ? logo.alt : ''} className={`${logo.className} w-auto opacity-60 grayscale`} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
