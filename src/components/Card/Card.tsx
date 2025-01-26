import type { ReactNode } from 'react'
import './card.css'

const Card = ({
  title,
  icon,
  children,
}: {
  title: ReactNode
  icon?: string
  children?: ReactNode
}) => {
  return (
    <div className='AccessControlModal_card'>
      <div className='AccessControlModal_card_title'>
        <h2>{title}</h2>
        {icon && <img src={icon} width={24} height={24} alt='icon' />}
      </div>
      {children}
    </div>
  )
}

export default Card
