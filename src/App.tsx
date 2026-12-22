import Header from './components/Header'
import Footer from './components/Footer'
import Main from './modules/Main'

import './scss/main.scss'

const App: React.FC = () => {
    return (
        <>
            <Header />
            <Main />
            <Footer />
        </>
    )
}

export default App
