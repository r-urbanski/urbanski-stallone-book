import { socials } from '../assets/data/data'

const Footer: React.FC = () => {
    return (
        <footer>
            <div className='module'>
                <p>&copy; Tomasz Urbański {new Date().getFullYear()}</p>
                <ul className='sociale'>
                    {socials.map(({ name, href }, index) => {
                        return (
                            <li className='icon' key={index}>
                                <a href={href} target='_blank' rel='noopener noreferrer'>
                                    {name}
                                </a>
                            </li>
                        )
                    })}
                </ul>
                <p>
                    Autor strony:&nbsp;
                    <a href='https://rurbanski.pl' target='_blank' rel='noopener noreferrer'>
                        Robert Urbański Studio
                    </a>
                </p>
            </div>
        </footer>
    )
}

export default Footer
