import { useRef } from 'react'
import { useObserver } from '../hooks/useObserver'
import { meetings, meetingsLarge } from '../assets/data/data'

const Meetings: React.FC = () => {
    const sectionRef = useRef(null)
    const isSectionVisible = useObserver(sectionRef, { threshold: 0.4 })

    return (
        <section ref={sectionRef} id='spotkania' className={isSectionVisible ? 'section-show' : ''}>
            <div className='module'>
                <aside className='header-section'>
                    <p>Harmonogram</p>
                    <h2>Spotkania i wywiady</h2>
                </aside>
                <div className='table'>
                    <div className='icons'>
                        <div className='header-cell'>Ikona</div>
                        {meetingsLarge.icons.map((value, index) => (
                            <div className='cell' key={index}>
                                <img src={value} alt={`${index}`} />
                            </div>
                        ))}
                    </div>
                    <div className='dates'>
                        <div className='header-cell'>Data</div>
                        {meetingsLarge.dates.map((value, index) => (
                            <div className='cell' key={index}>
                                {value}
                            </div>
                        ))}
                    </div>
                    <div className='name'>
                        <div className='header-cell'>Nazwa</div>
                        {meetingsLarge.names.map(({ name, url }, index) => (
                            <div className='cell' key={index}>
                                <a href={url} target='_blank' rel='noopener noreferrer'>
                                    {name}
                                </a>
                            </div>
                        ))}
                    </div>
                    <div className='place'>
                        <div className='header-cell'>Miejsce</div>
                        {meetingsLarge.places.map((value, index) => (
                            <div className='cell' key={index}>
                                {value}
                            </div>
                        ))}
                    </div>
                </div>

                <div className='mobile-table'>
                    {meetings.map(({ date, name, url, place }, index) => (
                        <div className='event' key={index}>
                            <div className='row'>
                                <div className='header-cell'>Data</div>
                                <div className='cell'>{date}</div>
                            </div>
                            <div className='row'>
                                <div className='header-cell'>Nazwa</div>
                                <div className='cell name'>
                                    <a href={url} target='_blank' rel='noopener noreferrer'>
                                        {name}
                                    </a>
                                </div>
                            </div>
                            <div className='row'>
                                <div className='header-cell'>Miejsce</div>
                                <div className='cell'>{place}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Meetings
