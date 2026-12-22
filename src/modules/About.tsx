import { useRef } from 'react'
import { useObserver } from '../hooks/useObserver'

import Tomek from '../assets/images/tomasz_urbanski.jpg'

const About: React.FC = () => {
    const sectionRef = useRef(null)
    const isSectionVisible = useObserver(sectionRef, { threshold: 0.3 })

    return (
        <section id='o-mnie' ref={sectionRef} className={isSectionVisible ? 'section-show' : ''}>
            <div className='module'>
                <section id='about-wrapper'>
                    <figure className='author'>
                        <img src={Tomek} alt='Tomasz Urbański - autor książki o Sylvestrze Stallone' />
                        <span className='foto-image'>Fot. Lucyna Jezierska</span>
                    </figure>
                    <article className='text'>
                        <aside className='header-section'>
                            <p>O mnie</p>
                            <h2>Kim jestem?</h2>
                        </aside>
                        <p>
                            Tomasz Urbański (ur. 1977) – jestem szczecinianinem, miłośnikiem X muzy karmionym estetyką VHS, od blisko trzydziestu pięciu lat
                            obserwuję karierę Sylvestra Stallone. Dwadzieścia lat temu założyłem stronę Stallone.pl i jestem jej redaktorem naczelnym.
                            <br />
                            <br />W przeszłości dzieliłem się swoją filmową pasją na łamach portalu Film.org.pl. W wolnych chwilach lubię pojeździć na rowerze,
                            pograć w koszykówkę i w ramach turystyki koncertowej przyjąć odpowiednio głośną dawkę muzyki. Kolekcjonuję płyty CD.
                            <span className='foto-inline'>
                                <br />
                                <br />
                                <br />
                                Fot. Lucyna Jezierska
                            </span>
                        </p>
                    </article>
                </section>
            </div>
        </section>
    )
}

export default About
