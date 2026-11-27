import React from 'react'

interface ButtonProps {
    text: string;
    type?: 'button' | 'submit' | 'link'
    variant: 'primary' | 'secondary'
    onClick?: () => void;
    link?: string;
    disabled?: boolean;
    newTab?: boolean
}

const Button = ({text, type = 'button', variant, onClick, link, disabled, newTab}: ButtonProps) => {
  if (type === 'link'){
    return (
        <a href={link} target={newTab ? '_blank': '_self'} className={`button ${variant}`}>{text}</a>
    )
  } else {
    return (
        <button type={type} className={`button ${variant}`} disabled={disabled} onClick={() => onclick}> {text}</button>
    )
  }
}

export default Button