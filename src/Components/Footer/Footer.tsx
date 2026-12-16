import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa"
import styles from './Footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.container}>
      <div className={styles.logo}>
        <img src="/iconLogo.svg" alt="" />
        <div>
          <h2>Jasluc</h2>
          <p>Arquitetura</p>
        </div>
      </div>

      <div className={styles.arch_container}>
        <div className={styles.arch}>
          <h3>Jason Durval</h3>
          <p>Registro: A 123456-5</p>
        </div>
        <div className={styles.arch}>
          <h3>Luciana Carilho</h3>
          <p>Registro: A 765432-1</p>
        </div>
      </div>

      <div className={styles.navigation_container}>
        <div className={styles.navigation}>
          <h4>Navegação</h4>
          <a href="/">Início</a>
          <a href="/#about">Sobre</a>
          <a href="/#projetos">Projetos</a>
          <a href="/contatos">Contatos</a>
        </div>
        <div className={styles.navigation}>
          <h4>Legal</h4>
          <a href="#">Politica de Privacidade</a>
          <a href="#">Politica de Cookies</a>
        </div>
      </div>

      <div className={styles.social_container}>
        <a href="https://instagram.com" target="_blank"><FaInstagram /></a>
        <a href="https://facebook.com" target="_blank"><FaFacebook /></a>
        <a href="https://wa.me/" target="_blank"><FaWhatsapp /></a>
        <a href="https://tiktok.com" target="_blank"><FaTiktok /></a>
      </div>

      <div className={styles.direitos}>
        <p>Todos os Direitos Reservados</p>
      </div>

      <p className={styles.credit}>Desenvolvido por <a href="https://edsonjr.vercel.app/" target="_blank">Edson Jr</a></p>
    </footer>
  )
}

export default Footer