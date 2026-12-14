import Button from '../Button/Button'
import styles from './CookiesBanner.module.css'

interface CookiesBannerProps {
    onSave: () => void;
}

const CookiesBanner = ({ onSave }: CookiesBannerProps) => {

    const saveData = (value: 'accept' | 'refuse') => {
        
        const valid = new Date();
        valid.setDate(valid.getDate() + 30);

        const data = {cookie: value, valid: valid}

        localStorage.setItem('cookies', JSON.stringify(data))

        onSave()
    }

  return (
    <div className={styles.container}>
        <h2 className={styles.title}>Nós usamos cookies</h2>
        <p className={styles.text}>
            Usamos cookies para melhorar sua experiência e analisar o tráfego. Veja nossa{' '}
            <a href="/politica-de-cookies">Política de Cookies</a>.
        </p>

        <div className={styles.buttons_container}>
            <Button text='Aceitar' variant='primary' onClick={() => saveData('accept')} type='button' />
            <Button text='Rejeitar' variant='secondary' onClick={() => saveData('refuse')} type='button' />
        </div>
    </div>
  )
}

export default CookiesBanner