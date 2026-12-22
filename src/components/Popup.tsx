import { useState } from 'react'
// import Glove from '../assets/images/glove.png'
// import Mandala2 from '../assets/images/mandala2.jpg'
// import Spotkanie from '../assets/images/spotkanie.jpg'
import DzienDobryTVN from '../assets/images/dzien_dobry_tvn.jpg'

type PopupProps = { popupState: React.Dispatch<React.SetStateAction<boolean>> }
const Popup: React.FC<PopupProps> = ({ popupState }) => {
    const [animation, setAnimation] = useState(false)
    const closePopup = () => {
        setAnimation(true)
        setTimeout(() => {
            popupState(false)
        }, 300)
    }

    return (
        <div className={`popup ${animation ? 'animated' : ''}`}>
            <div className='inner'>
                {/* <div className='image-cluster'>
                    <img src={Glove} alt='Rękawica bokserska' />
                    <img src={Mandala2} alt='Księgarnia Mandala - Logo' />
                </div> */}
                {/* <div className='image-cluster'> */}
                <div className='image-cluster2'>
                    <img src={DzienDobryTVN} alt='' />
                </div>
                {/* </div> */}
                <div className='text-cluster'>
                    <h2 className='dzien-dobry-tvn'>Dzień Dobry TVN</h2>
                    <h2>
                        Czwartek, <span>5 grudnia</span>, ok.&nbsp;godz. <span>09:30</span>
                    </h2>
                    <p>
                        Już w czwartek rano zapraszam serdecznie na wywiad z Dorotą Wellman i Marcinem Prokopem w programie Dzień Dobry TVN. Widzimy się na
                        wizji!
                    </p>
                    <button className='primary' onClick={closePopup}>
                        Zamknij
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Popup
