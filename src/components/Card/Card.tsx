import type { ReactNode } from 'react'
import './card.css'

const Card = ({ title, children }: { title: ReactNode; children?: ReactNode }) => {
  return (
    <div className='card'>
      <div className='card_title'>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  )
}

export default Card
