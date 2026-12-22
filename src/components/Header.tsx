import { useEffect, useState } from 'react'

import { links, socials } from '../assets/data/data'

import { CgMenu, CgClose } from 'react-icons/cg'

import TomUrbLogo from '../assets/images/tom-urb.png'

const Header: React.FC = () => {
    const [menuSticked, setMenuSticked] = useState(false)

    const [showMenu, setShowMenu] = useState(false)
    const [iconChange, setIconChange] = useState(false)
    const [isVisible, setIsVisible] = useState(true)

    useEffect(() => {
        // const setTop = () => {
        //     if (window.scrollY !== 0) {
        //         window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
        //     }
        // }

        const handleResize = () => {
            if (window.innerWidth > 992) {
                const pageRoot = document.documentElement
                pageRoot.removeAttribute('style')

                setShowMenu(false)
                setIconChange(false)
                setIsVisible(true)
            }
        }

        const handleScroll = () => {
            if (window.scrollY > 50) {
                setMenuSticked(true)
            } else {
                setMenuSticked(false)
            }
        }

        // setTop()
        window.addEventListener('resize', handleResize)
        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('resize', handleResize)
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const handleMenuClick = () => {
        const pageRoot = document.documentElement
        if (!showMenu) pageRoot.style.overflowY = 'hidden'
        else pageRoot.removeAttribute('style')

        setShowMenu(prev => !prev)
        setIsVisible(false)

        setTimeout(() => {
            setIconChange(prev => !prev)
            setTimeout(() => {
                setIsVisible(true)
            }, 100)
        }, 100)
    }

    const handleScrollTo = (href: string, event: React.MouseEvent) => {
        event.preventDefault()

        const offset = document.getElementById(href)?.offsetTop
        if (offset === null || offset === undefined) return

        if (window.innerWidth <= 992) {
            let top = offset - 60
            if (top <= 0) top = 0

            setTimeout(() => {
                handleMenuClick()
                window.scrollTo({
                    top: top,
                    left: 0,
                    behavior: 'smooth',
                })
            }, 300)
        } else {
            window.scrollTo({
                top: offset,
                left: 0,
                behavior: 'smooth',
            })
        }
    }

    return (
        <header className={menuSticked || showMenu ? 'sticked' : ''}>
            <div className='module'>
                <a href='/#' className='logo' aria-label='Tomasz Urbański - Przejdź na stronę główną'>
                    <img src={TomUrbLogo} alt='Tomasz Urbański - logo strony autorskiej' />
                </a>
                <button id='menuButton' type='button' onClick={handleMenuClick} aria-label='Menu Button'>
                    {!iconChange ? <CgMenu className={!isVisible ? 'hidden' : ''} /> : <CgClose className={!isVisible ? 'hidden' : ''} />}
                </button>
                <nav className={showMenu ? 'show' : ''}>
                    <ul className='nav-list'>
                        {links.map(({ name, href }, index) => {
                            return (
                                <li key={index}>
                                    <a href={`/#${href}`} onClick={event => handleScrollTo(href, event)}>
                                        {name}
                                    </a>
                                </li>
                            )
                        })}
                        <li className='line'></li>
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
                </nav>
            </div>
        </header>
    )
}

export default Header
