import { useRef } from 'react'
import { useObserver } from '../hooks/useObserver'
import Kazik from '../assets/images/kazik.webp'

const Review: React.FC = () => {
  const sectionRef = useRef(null)
  const isSectionVisible = useObserver(sectionRef, { threshold: 0.2 })

  return (
    <section ref={sectionRef} id='recenzje' className={isSectionVisible ? 'section-show' : ''}>
      <div className='module'>
        <aside className='header-section'>
          <p>Recenzje</p>
          <h2>Coś o mojej książce!</h2>
        </aside>

        <article>
          <figure>
            <img src={Kazik} alt='Kazik Staszewski - wokalista zespołu Kult' />
          </figure>
          <div className='text'>
            <p>
              <em>
                Jestem wielkim admiratorem Sylvestra Stallone, Rocky natomiast to jeden z moich ukochanych bohaterów filmowych. Na samej jedynce –
                tylko w kinie – byłem siedemnaście razy. Z tym większą ciekawością sięgnąłem po książkę Tomka Urbańskiego, gdyż dzielimy nasze
                upodobania, z&nbsp;tą różnicą, że jego wiedza w temacie Sylvestra jest kolosalna. Cieszę się, że pojawił się wreszcie ktoś, kto w
                sposób kompleksowy, całościowy i na wskroś kompetentny opisał życie i twórczość mojego ukochanego Sly’a. Dzięki ci Tomku, a całej
                reszcie ludzi, dla których postać S. S. jest figurą nieobojętną, polecam jako lekturę obowiązkową, ale i nadzwyczaj ciekawą i
                przyjemną.
              </em>
              <br />
              <br />
              <span className='who'>~ Kazik Staszewski</span>
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}

export default Review
