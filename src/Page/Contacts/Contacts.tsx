import styles from './Contacts.module.css'
import Button from '../../Components/Button/Button'
import React, { useState, type ChangeEvent } from 'react'

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

const Contacts = () => {
    const [name, setName] = useState('')
    const [mail, setMail] = useState('')
    const [phone, setPhone] = useState('')
    const [description, setDescription] = useState('')
    const [error, setError] = useState<null| string>(null)
    const [status, setStatus] = useState<FormStatus>('idle')

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        setError(null)
        setStatus('loading')

        if(!phone || phone.trim().length < 14) {
            setStatus('error')
            setError("O telefone inserido é inválido! ")
            return
        }
        if(!name || !name.trim() || name.length < 3 || name.trim().length > 200){
            setError('Preencha com um nome válido!')
            setStatus('error')
            return
        }
        if(!mail.trim()){
            setError('Preencha o Email!')
            setStatus('error')
        }

        
        setTimeout(() => {
            setStatus('success')
        }, 1500);

        setTimeout(() => {
            setName('')
            setMail('')
            setPhone('')
            setDescription('')
            setStatus('idle')
        }, 5000);
        
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setPhone(formatPhone(e.target.value));
    };

    function formatPhone(value: string): string {
        const digits = value.replace(/\D/g, '').slice(0, 11);

        if (digits.length === 0) return '';
        if (digits.length <= 2) return `(${digits}`;
        if (digits.length <= 6) return digits.replace(/^(\d{2})(\d+)/, '($1) $2');
        if (digits.length <= 10) {
            return digits.replace(/^(\d{2})(\d{4})(\d+)/, '($1) $2-$3');
        }

        return digits.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }

    return (
        <div className={styles.container}>
            <header className={`${styles.header} line`}>
                <div className={styles.left_content}>
                    <h1 className={styles.title}>Vamos Projetar <span className={styles.destaque}>seu Próximo espaço.</span></h1>
                </div>
                <div>
                    <p className={styles.description}>Entre em contato com nossa equipe para agendar uma reunião inicial, solicitar uma proposta técnica ou iniciar o estudo do seu projeto residencial.</p>
                    
                    <div className={styles.button_container}>
                        <Button type='link' link='#form' text='Iniciar Atendimento' variant='primary' />
                        <Button type='link' link='#local' text='Nossa Localização' variant='secondary' />
                    </div>
                </div>
            </header>

            <section className={styles.contacts}>
                <div>
                    <div>
                        <span className='name' id='local'>Endereço</span>
                        <h2 className='section_title'>Nosso Endereço</h2>
                    </div>
                    <p className={styles.address}>R. das Laranjeiras, Nº 1205 - Sala 12<br /><span>Bairro Centro, São Lourenço - MG, CEP 37470-000</span></p>
                </div>

                <div className={styles.phone_section}>
                    <div>
                        <span className='name'>Contatos</span>
                        <h2 className='section_title'>Telefone</h2>
                    </div>
                    <div className={styles.phone_container}>
                        <a href="tel:5535998765432">(35) 9 9876-5432</a>
                        <a href="tel:5535998765432">(35) 9 9878-1234</a>
                    </div>
                    <Button type='link' link='https://wa.me/35998765432' newTab text='Whatsapp' variant='secondary' />
                </div>
            </section>

            <form onSubmit={handleSubmit} className={`${styles.form} line`} id='form' >
                <div className={styles.title_area}>
                    <h2>Conte nos mais sobre sua ideia</h2>
                    <p>Preencha os dados abaixo para nos prepararmos um diagnóstico preliminar antes da nossa primeira conversa.</p>
                </div>

                <div className={styles.label_input}>
                    <label htmlFor="name">Nome Completo *</label>
                    <input type="text" id='name' placeholder='Digite seu nome completo' required max={150} value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className={styles.shared}>
                    <div className={styles.label_input}>
                        <label htmlFor="email">E-mail *</label>
                        <input type="email" id='email' placeholder='Seu@email.com' value={mail} required maxLength={254} onChange={(e) => setMail(e.target.value)} />
                    </div>
                    <div className={styles.label_input}>
                        <label htmlFor="phone">Telefone / Whatsapp *</label>
                        <input type="phone" id='phone' placeholder='Seu telefone para contato' required inputMode='numeric' max={15} value={phone} onChange={(e) => handleChange(e)} />
                    </div>
                </div>
                <div className={styles.label_input}>
                    <label htmlFor="description">Detalhes do projeto </label>
                    <textarea id='description' placeholder='Descreva brevemente o programa de necessidades (numero de suites, areas socias, prazos e etc...)' value={description} onChange={(e) => setDescription(e.target.value)} maxLength={400} />
                    <span className={styles.limiter}>{description.length} / 400</span>
                </div>
                <p className={styles.error} role="alert">{error}</p>
                {status === 'success' && (
                    <p role="status" className={styles.success}>
                        Sua solicitação foi enviada com sucesso!
                    </p>
                )}
                <Button type='submit' text={status === 'success' ? 'Enviado!' : status === 'loading' ? 'Carregando...' : 'Enviar'} disabled={status === 'loading'} variant='primary' />
            </form>
        </div>
    )
}

export default Contacts