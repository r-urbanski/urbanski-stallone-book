import { useState } from 'react'

import Book from './Book'
import About from './About'
import WhereToBuy from './WhereToBuy'
import Meetings from './Meetings'
import Review from './Review'
import Contact from './Contact'
import Popup from '../components/Popup'
import './modules.scss'

const Main: React.FC = () => {
    const [showPopup, setShowPopup] = useState(false)

    return (
        <main>
            {showPopup && <Popup popupState={setShowPopup} />}
            <Book />
            <About />
            <WhereToBuy />
            <Meetings />
            <Review />
            <Contact />
        </main>
    )
}

export default Main
