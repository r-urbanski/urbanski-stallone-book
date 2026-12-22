import { useRef, useState } from 'react'
import { useObserver } from '../hooks/useObserver'
import { FaEnvelope, FaPhone, FaFacebook } from 'react-icons/fa6'
import ContactForm from '../components/ContactForm';

type ContatcProps = { icon: React.ReactElement; label: string; text: string; href: string }

const Article: React.FC<ContatcProps> = ({ icon, label, text, href }) => {
    return (
        <a className='contact' href={href} target='_blank' rel='noopener nofollow'>
            {icon}
            <div className='inner-text'>
                <p>{label}</p>
                <h3>{text}</h3>
            </div>
        </a>
    )
}

const Contact: React.FC = () => {
    const sectionRef = useRef(null)
    const isSectionVisible = useObserver(sectionRef, { threshold: 0.4 })
    const [displayForm, _] = useState(false)

    const contact: ContatcProps[] = [
        { icon: <FaEnvelope />, label: 'Adres e-mail', text: 'tomashec@wp.pl', href: 'mailto:tomashec@wp.pl' },
        { icon: <FaPhone />, label: 'Numer Telefonu', text: '+48 501 600 644', href: 'tel:+48501600644' },
        { icon: <FaFacebook />, label: 'Facebook', text: 'Tomasz Urbański - autor', href: 'https://www.facebook.com/tomaszurbanskiautor' },
    ]
    
    return (
        <section ref={sectionRef} id='kontakt' className={isSectionVisible ? 'section-show' : ''}>
            <div className='module'>
                {displayForm ? <ContactForm /> : null}

                <section id='contact-info' className={displayForm ? '' : 'center'}>
                    <aside className='header-section'>
                        <p>Dane kontaktowe</p>
                        <h2>Skontaktuj się ze mną!</h2>
                    </aside>
                    {contact.map(({ icon, label, text, href }, index) => (
                        <Article key={index} icon={icon} label={label} text={text} href={href} />
                    ))}
                </section>
            </div>
        </section>
    )
}

export default Contact
