import React from 'react'
import styles from './Navbar.module.css'

const Navbar = () => {
  return (
    <nav className={styles.container}>
        <a href="/" className={styles.logo}>
            <img src='/iconLogo.svg' alt="" />
            <div>
                <h2>Jasluc</h2>
                <p>Arquitetura</p>
            </div>
        </a>
    </nav>
  )
}

export default Navbar