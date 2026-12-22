import { useRef } from 'react'
import { useObserver } from '../hooks/useObserver'

import book from '../assets/images/book.png'

const Book: React.FC = () => {
  const sectionRef = useRef(null)
  const isSectionVisible = useObserver(sectionRef, { threshold: 0 })

  const handleScrollTo = (href: string, event: React.MouseEvent) => {
    event.preventDefault()

    const offset = document.getElementById(href)?.offsetTop
    if (offset === null || offset === undefined) return

    if (window.innerWidth <= 992) {
      let top = offset - 60
      if (top <= 0) top = 0

      window.scrollTo({
        top: top,
        left: 0,
        behavior: 'smooth',
      })
    } else {
      window.scrollTo({
        top: offset,
        left: 0,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section id='ksiazka' ref={sectionRef} className={isSectionVisible ? 'section-show' : ''}>
      <div className='opacity'>
        <div className='module'>
          <aside className='text'>
            <h1>
              Sylvester <span>Stallone</span>
            </h1>
            <h2>
              Nie tylko <span>Rocky</span> i <span>Rambo</span>
            </h2>
            <p>
              Ta książka to absolutnie wciągająca skarbnica wiedzy, która odkryje przed wami Sylvestra Stallone, jakiego nie znaliście. Zaskoczy
              milionem talentów aktora, scenarzysty, reżysera. Zabierze za kulisy produkcji jego filmów. Ubawi świetnie wyważonym dowcipem i
              anegdotami o tytułowym bohaterze. Pokaże, że Stallone to więcej niż ikona kina.
            </p>
            <button onClick={event => handleScrollTo('gdzie-kupic', event)} className='primary'>
              Gdzie kupić?
            </button>
          </aside>
          <figure className='cover'>
            <img src={book} alt='Sylvester Stallone. Nie tylko Rocky i Rambo - okładka książki.' />
          </figure>
        </div>
      </div>
    </section>
  )
}

export default Book
