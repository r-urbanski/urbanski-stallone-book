import { useRef } from 'react'
import { useObserver } from '../hooks/useObserver'

import Empik from '../assets/images/shops/empik.png'
import SwiatKsiazki from '../assets/images/shops/swiat_ksiazki.png'
import Lira from '../assets/images/shops/lira.png'
import Amazon from '../assets/images/shops/amazon.svg'
import Gandalf from '../assets/images/shops/gandalf.jpg'

type ShopData = { img: string; href: string; label: string }
const Shop: React.FC<ShopData> = ({ img, href, label }) => {
  return (
    <a className='shop' href={href} target='_blank' rel='noopener nofollow' aria-label={label}>
      <img src={img} alt='Logo księgarni Świat Książki' />
    </a>
  )
}

const WhereToBuy: React.FC = () => {
  const sectionRef = useRef(null)
  const isSectionVisible = useObserver(sectionRef, { threshold: 0.3 })

  const shops: ShopData[] = [
    { img: Empik, href: 'https://www.empik.com/sylvester-stallone-nie-tylko-rocky-i-rambo-tomasz-urbanski,p1517582171,ksiazka-p', label: 'Empik' },
    {
      img: SwiatKsiazki,
      href: 'https://www.swiatksiazki.pl/sylvester-stallone-nie-tylko-rocky-i-rambo-7368390-ksiazka.html',
      label: 'Świat Książki',
    },
    { img: Lira, href: 'https://wydawnictwolira.pl/produkt/sylvester-stallone-nie-tylko-rocky-i-rambo/', label: 'Wydawnictwo Lira' },
    { img: Amazon, href: 'https://www.amazon.pl/dp/8367654692', label: 'Amazon' },
    { img: Gandalf, href: 'https://www.gandalf.com.pl/sylvester-stallone-nie-tylko-rocky-i-rambo-tomasz-urbanski-p-1718073.html', label: 'Gandalf' },
  ]

  return (
    <section ref={sectionRef} id='gdzie-kupic' className={isSectionVisible ? 'section-show' : ''}>
      <div className='module'>
        <aside className='header-section'>
          <p>Punkty sprzedaży</p>
          <h2>Gdzie kupić książkę?</h2>
        </aside>

        <section id='shops-wrapper'>
          {shops.map(({ img, href, label }, index) => (
            <Shop key={index} img={img} href={href} label={label} />
          ))}
        </section>
      </div>
    </section>
  )
}

export default WhereToBuy
