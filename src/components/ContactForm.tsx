import { useState } from 'react'

const ContactForm: React.FC = () => {
    const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', message: '' })

    const handleInput = (event: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = event.target
        setFormData({ ...formData, [name]: value })
    }

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        try {
            await fetch('https://tomasz-urbanski.pl/mailer/mailer.php', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            })

            alert('Wiadomość została wysłana!')
        } catch (error: any) {
            console.log(error)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <aside className='header-section'>
                <p>Masz jakieś pytanie?</p>
                <h2>Napisz do mnie!</h2>
            </aside>

            <fieldset>
                <input type='text' value={formData.firstName} onChange={handleInput} name='firstName' id='firstName' placeholder='Imię' required />
                <input type='text' value={formData.lastName} onChange={handleInput} name='lastName' id='lastName' placeholder='Nazwisko' />
                <input type='email' value={formData.email} onChange={handleInput} name='email' id='email' placeholder='Adres e-mail' required />
                <textarea
                    rows={5}
                    value={formData.message}
                    onChange={handleInput}
                    name='message'
                    id='message'
                    placeholder='Twoja wiadomość'
                    required
                ></textarea>
                <button className='primary' type='submit'>
                    Wyślij
                </button>
            </fieldset>
        </form>
    )
}

export default ContactForm