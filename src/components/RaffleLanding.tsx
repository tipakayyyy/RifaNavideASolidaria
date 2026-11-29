'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import actividadNavidena from '@/assets/actividad-navidena.jpg'
import referenciaRifa from '@/assets/referencia-rifa-navidad.png'
import { reserveRaffleNumber, type ReservationResult } from '@/app/(frontend)/raffle-actions'

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 15 15 5M7 5h8v8" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.7" r="1" fill="currentColor" />
    </svg>
  )
}

function Star({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <path d="M22 0c.6 14.8 7.2 21.4 22 22-14.8.6-21.4 7.2-22 22C21.4 29.2 14.8 22.6 0 22 14.8 21.4 21.4 14.8 22 0Z" fill="currentColor" />
    </svg>
  )
}

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand ${light ? 'brand--light' : ''}`} href="#inicio" aria-label="Rifa Navideña Solidaria, inicio">
      <span className="brand__symbol"><Star /></span>
      <span>Rifa Navideña<br /><b>Solidaria</b></span>
    </a>
  )
}

function Button({
  children,
  variant = 'primary',
  href = '#participar',
}: {
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'cream'
  href?: string
}) {
  return (
    <a className={`button button--${variant}`} href={href}>
      <span>{children}</span>
      <ArrowUpRight />
    </a>
  )
}

const prizes = [
  { number: '01', title: 'Premio principal', description: 'Nombre y descripción breve del premio.' },
  { number: '02', title: 'Segundo premio', description: 'Nombre y descripción breve del premio.' },
  { number: '03', title: 'Tercer premio', description: 'Nombre y descripción breve del premio.' },
  { number: '04', title: 'Cuarto premio', description: 'Nombre y descripción breve del premio.' },
  { number: '05', title: 'Quinto premio', description: 'Nombre y descripción breve del premio.' },
  { number: '06', title: 'Sexto premio', description: 'Nombre y descripción breve del premio.' },
]

function PrizeCard({ prize }: { prize: (typeof prizes)[number] }) {
  return (
    <article className="prize-card">
      <div className="prize-card__visual">
        <span className="prize-card__number">{prize.number}</span>
        <div className="prize-card__placeholder">
          <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <path d="M20 8v24M8 20h24" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <span>Fotografía del premio</span>
        </div>
      </div>
      <div className="prize-card__body">
        <span className="prize-card__label">Premio {prize.number}</span>
        <h3>{prize.title}</h3>
        <p>{prize.description}</p>
        <span className="prize-card__editable">Información editable</span>
      </div>
    </article>
  )
}

function RaffleLanding({ unavailableNumbers }: { unavailableNumbers: number[] }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activePrize, setActivePrize] = useState(0)
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null)
  const [participantName, setParticipantName] = useState('')
  const [phone, setPhone] = useState('')
  const [reservationResult, setReservationResult] = useState<ReservationResult | null>(null)
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const unavailable = new Set(unavailableNumbers)

  const showPreviousPrize = () => {
    setActivePrize((current) => (current - 1 + prizes.length) % prizes.length)
  }

  const showNextPrize = () => {
    setActivePrize((current) => (current + 1) % prizes.length)
  }

  const submitReservation = () => {
    if (selectedNumber === null) return
    setReservationResult(null)
    startTransition(async () => {
      const result = await reserveRaffleNumber({
        raffleNumber: selectedNumber,
        participantName,
        phone,
      })
      setReservationResult(result)
      if (result.success) {
        setParticipantName('')
        setPhone('')
        setSelectedNumber(null)
        router.refresh()
      }
    })
  }

  return (
    <main>
      <header className="nav-shell">
        <BrandMark />
        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Navegación principal">
          <a href="#causa" onClick={() => setMenuOpen(false)}>Nuestra causa</a>
          <a href="#premios" onClick={() => setMenuOpen(false)}>Premios</a>
          <a href="#como-participar" onClick={() => setMenuOpen(false)}>Cómo participar</a>
          <Button href="#numeros">Escoger número</Button>
        </nav>
        <button
          className="menu-button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>
      </header>

      <section className="hero" id="inicio">
        <Image
          className="hero__reference"
          src={referenciaRifa}
          alt="Apadrina una sonrisa, campaña solidaria para apoyar a un colegio de mujeres en Ancón"
          priority
        />
        <a className="hero__hotspot" href="#numeros" aria-label="Escoger un número de la rifa" />
        <div className="hero__mobile-copy">
          <p>Navidad solidaria · Ancón</p>
          <h1>Apadrina<br />una sonrisa</h1>
          <span>Una pequeña ayuda puede llenar mucha alegría</span>
          <Button href="#numeros">Escoge tu número</Button>
        </div>
      </section>

      <section className="cause section" id="causa">
        <div className="section-kicker"><span>02</span><p>Nuestra causa</p></div>
        <div className="cause__heading">
          <h2>Una Navidad<br />con un <em>propósito.</em></h2>
          <div>
            <p className="large-copy">Creemos que compartir no solo entrega algo: abre posibilidades, acerca a las personas y transforma vidas.</p>
            <p>Todo lo recaudado en esta rifa será destinado a llevar apoyo y alegría a las estudiantes de un colegio de mujeres en Ancón.</p>
          </div>
        </div>

        <div className="cause__gallery">
          <figure className="cause__photo cause__photo--main">
            <Image
              src={actividadNavidena}
              alt="Niñas y niños participando en una jornada solidaria navideña"
              loading="eager"
            />
            <figcaption>Compartir nos reúne</figcaption>
          </figure>
          <div className="cause__quote">
            <Star />
            <blockquote>“Cada gesto, por pequeño que parezca, puede convertirse en una gran alegría.”</blockquote>
          </div>
        </div>
      </section>

      <section className="prizes section" id="premios">
        <div className="prizes__top">
          <div>
            <div className="section-kicker section-kicker--light"><span>03</span><p>Premios</p></div>
            <h2>Premios que<br />pueden ser <em>tuyos.</em></h2>
          </div>
          <p>Cada número es una oportunidad para ganar y, sobre todo, para sumarte a una causa que importa.</p>
        </div>
        <div className="prizes__carousel" aria-live="polite">
          <PrizeCard prize={prizes[activePrize]} />
          <div className="prizes__controls">
            <div className="prizes__count">
              <strong>{String(activePrize + 1).padStart(2, '0')}</strong>
              <span>/ {String(prizes.length).padStart(2, '0')}</span>
            </div>
            <div className="prizes__arrows">
              <button type="button" onClick={showPreviousPrize} aria-label="Ver premio anterior">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="m13 4-6 6 6 6M7 10h10" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
              <button type="button" onClick={showNextPrize} aria-label="Ver siguiente premio">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="m7 4 6 6-6 6m6-6H3" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="prizes__note">
          <span>Próximamente anunciaremos todos los premios</span>
          <span className="prizes__line" />
          <Star />
        </div>
      </section>

      <section className="numbers section" id="numeros">
        <div className="numbers__header">
          <div>
            <div className="section-kicker section-kicker--light"><span>04</span><p>Elige tu número</p></div>
            <h2>Escoge tu número<br /><em>de la suerte.</em></h2>
          </div>
          <div className="numbers__legend">
            <span><i className="is-available" /> Disponible</span>
            <span><i className="is-reserved" /> Reservado</span>
          </div>
        </div>

        <div className="numbers__layout">
          <div className="numbers__grid" aria-label="Números disponibles para la rifa">
            {Array.from({ length: 100 }, (_, index) => index + 1).map((number) => {
              const isUnavailable = unavailable.has(number)
              return (
                <button
                  className={selectedNumber === number ? 'number is-selected' : 'number'}
                  disabled={isUnavailable}
                  key={number}
                  onClick={() => {
                    setSelectedNumber(number)
                    setReservationResult(null)
                  }}
                  type="button"
                  aria-label={isUnavailable ? `Número ${number} reservado` : `Elegir número ${number}`}
                >
                  {String(number).padStart(2, '0')}
                </button>
              )
            })}
          </div>

          <div className="reservation-card">
            <p className="reservation-card__eyebrow">Tu selección</p>
            <strong className="reservation-card__number">
              {selectedNumber === null ? '—' : String(selectedNumber).padStart(2, '0')}
            </strong>
            <p className="reservation-card__price">Aporte por número <b>S/ 10.00</b></p>
            <div className="reservation-card__fields">
              <label>
                Nombre y apellido
                <input
                  autoComplete="name"
                  maxLength={100}
                  onChange={(event) => setParticipantName(event.target.value)}
                  placeholder="Escribe tu nombre"
                  value={participantName}
                />
              </label>
              <label>
                WhatsApp
                <input
                  autoComplete="tel"
                  inputMode="tel"
                  maxLength={20}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="999 999 999"
                  value={phone}
                />
              </label>
            </div>
            <button
              className="reservation-card__submit"
              disabled={selectedNumber === null || isPending}
              onClick={submitReservation}
              type="button"
            >
              {isPending ? 'Reservando…' : 'Reservar número'}
            </button>
            {reservationResult && (
              <p className={reservationResult.success ? 'reservation-message is-success' : 'reservation-message is-error'}>
                {reservationResult.message}
              </p>
            )}
            <p className="reservation-card__note">La reserva quedará pendiente hasta confirmar el pago.</p>
          </div>
        </div>
      </section>

      <section className="steps section" id="como-participar">
        <div className="steps__intro">
          <div className="section-kicker"><span>05</span><p>Cómo participar</p></div>
          <h2>Tres pasos.<br /><em>Una gran ayuda.</em></h2>
          <p>Participar es muy sencillo. Escríbenos por WhatsApp y te acompañamos durante todo el proceso.</p>
          <Button href="#numeros">Adquirir números</Button>
        </div>
        <div className="steps__list">
          <article className="step">
            <span>01</span>
            <div>
              <h3>Elige tu número</h3>
              <p>Consulta los números disponibles y elige el que más te guste.</p>
            </div>
            <ArrowUpRight />
          </article>
          <article className="step">
            <span>02</span>
            <div>
              <h3>Realiza tu aporte</h3>
              <p>Confirma tu participación con un aporte de S/ 10.00.</p>
            </div>
            <ArrowUpRight />
          </article>
          <article className="step">
            <span>03</span>
            <div>
              <h3>Participa en el sorteo</h3>
              <p>Recibe tu confirmación y acompáñanos el día del sorteo.</p>
            </div>
            <ArrowUpRight />
          </article>
        </div>
      </section>

      <section className="draw section">
        <div className="draw__inner">
          <div className="draw__header">
            <p className="eyebrow eyebrow--gold"><span /> Guarda la fecha</p>
            <p className="draw__location">Ancón · Perú<br />2025</p>
          </div>
          <div className="draw__date">
            <span>11</span>
            <div>
              <strong>de</strong>
              <h2>Diciembre</h2>
            </div>
          </div>
          <div className="draw__bottom">
            <p>Tu participación puede convertirse en una gran alegría para alguien más.</p>
            <div className="draw__price">
              <span>Precio por número</span>
              <strong>S/ 10</strong>
            </div>
          </div>
          <Star className="draw__star draw__star--one" />
          <Star className="draw__star draw__star--two" />
        </div>
      </section>

      <section className="closing section" id="participar">
        <div className="closing__ornament"><Star /><span /><Star /></div>
        <p className="eyebrow"><span /> Esta Navidad, compartir transforma vidas</p>
        <h2>Hagamos que esta<br />Navidad sea <em>especial.</em></h2>
        <p>Cada aporte cuenta. Gracias por ser parte de esta iniciativa.</p>
        <Button href="#numeros">Quiero participar</Button>
      </section>

      <footer>
        <div className="footer__main">
          <BrandMark light />
          <p>Una campaña solidaria para compartir alegría y esperanza con un colegio de mujeres en Ancón.</p>
          <a className="footer__social" href="#" aria-label="Instagram">
            <InstagramIcon />
            <span>Instagram</span>
          </a>
        </div>
        <div className="footer__bottom">
          <span>Rifa Navideña Solidaria © 2025</span>
          <span>Hecho con propósito en Lima, Perú</span>
        </div>
      </footer>
    </main>
  )
}

export default RaffleLanding
