import { FaFacebook, FaInstagram } from 'react-icons/fa6'
import StalloneLogo from '../../components/StalloneLogo'

import RadioSzczecin from '../images/meetings-icons/radio-szczecin.jpg'
import Galaxy from '../images/meetings-icons/galaxy.jpg'
import DzienDobryTVN from '../images/meetings-icons/dzien-dobry-tvn.jpeg'
import PiwnicaKany from '../images/meetings-icons/piwnica-kany.png'
import KsiegarniaMandala from '../images/meetings-icons/ksiegarnia-mandala.jpg'

type linksType = { name: string | React.ReactElement; href: string }

export const links: linksType[] = [
    { name: 'Książka', href: 'ksiazka' },
    { name: 'O mnie', href: 'o-mnie' },
    { name: 'Gdzie kupić?', href: 'gdzie-kupic' },
    { name: 'Spotkania', href: 'spotkania' },
    { name: 'Kontakt', href: 'kontakt' },
]

export const socials: linksType[] = [
    { name: <FaFacebook />, href: 'https://www.facebook.com/tomaszurbanskiautor' },
    { name: <FaInstagram />, href: 'https://www.instagram.com/tomaszurbanskiautor/' },
    { name: <StalloneLogo />, href: 'https://stallone.pl' },
]

type MeetingsType = { icon: string; date: string; name: string; url: string; place: string }

export const meetings: MeetingsType[] = [
    {
        icon: RadioSzczecin,
        date: '21.12.2024, 12:00',
        name: 'Machina Czasu',
        url: '/Machina Czasu - Tomasz Urbański.mp3',
        place: 'Radio Szczecin',
    },
    {
        icon: Galaxy,
        date: '21.12.2024, 12:00',
        name: 'Szczecińskie Spotkanie Autorskie',
        url: 'https://www.facebook.com/GalaxyCentrum/posts/pfbid0xksKfZGM85fJMKa1rMbvAsc1aJYoMUNasPjhnbX9HgZDV386PdvRik7LEtxvMptGl?rdid=llNoQisrzqjDPrdN',
        place: 'Galaxy Centrum',
    },
    {
        icon: DzienDobryTVN,
        date: '05.12.2024, 09:30',
        name: 'Dzień Dobry TVN',
        url: 'https://player.pl/program-tv/dzien-dobry-tvn-odc-5241,10629294',
        place: 'TVN',
    },
    {
        icon: PiwnicaKany,
        date: '27.11.2024, 18:00',
        name: 'Spotkanie Autorskie',
        url: 'https://www.facebook.com/tomaszurbanskiautor/posts/pfbid02exqCh87xbbz9b2BWpvpVtVi9CkFKBmuMhwAHYD89JecUYwxX2C4QrwZt9TMUUwFyl?rdid=STReIlAYdThplMV1',
        place: 'Piwnica Kany',
    },
    {
        icon: KsiegarniaMandala,
        date: '30.10.2024, 15:00',
        name: 'Premiera książki',
        url: 'https://www.facebook.com/permalink.php?story_fbid=pfbid02Krtt94LNHc4HgBVCRnxdBHRWuTgvykPYNEHsm2HeximejYc9rzTdKmg6Nfvj2cFCl&id=100063531221541&rdid=c5uZsdppnYvy55Ov',
        place: 'Księgarnia Mandala',
    },
]

type MeetingsLargeType = { icons: string[]; dates: string[]; names: MeetingsNamesType[]; places: string[] }
type MeetingsNamesType = { name: string; url: string }

export const meetingsLarge: MeetingsLargeType = {
    icons: [],
    dates: [],
    names: [],
    places: [],
}

meetings.forEach(value => {
    meetingsLarge.icons.push(value.icon)
    meetingsLarge.dates.push(value.date)
    meetingsLarge.names.push({ name: value.name, url: value.url })
    meetingsLarge.places.push(value.place)
})
