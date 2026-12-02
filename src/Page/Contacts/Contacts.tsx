import React from 'react'
import styles from './Contacts.module.css'
import Button from '../../Components/Button/Button'

const Contacts = () => {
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

        <form action="" className={`${styles.form} line`} id='form' >
            <div className={styles.title_area}>
                <h2>Conte nos mais sobre sua ideia</h2>
                <p>Preencha os dados abaixo para nos prepararmos um diagnóstico preliminar antes da nossa primeira conversa.</p>
            </div>

            <div className={styles.label_input}>
                <label htmlFor="name">Nome Completo *</label>
                <input type="text" name='name' placeholder='Digite seu nome completo' />
            </div>
            <div className={styles.shared}>
                <div className={styles.label_input}>
                    <label htmlFor="email">E-mail *</label>
                    <input type="email" name='email' placeholder='Seu@email.com' />
                </div>
                <div className={styles.label_input}>
                    <label htmlFor="phone">Telefone / Whatsapp *</label>
                    <input type="phone" name='phone' placeholder='Seu telefone para contato' />
                </div>
            </div>
            <div className={styles.label_input}>
                <label htmlFor="description">Detalhes do projeto </label>
                <textarea name='description' placeholder='descreva brevemente o programa de necessidades (numero de suites, areas socias, prazos e etc...)' />
            </div>
            <Button type='submit' text='Enviar' variant='primary' />
        </form>
    </div>
  )
}

export default Contacts