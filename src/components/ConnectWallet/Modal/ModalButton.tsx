import type { MouseEventHandler, ReactNode } from 'react'
import './modal.css'

interface DropdownButtonProps {
  onClick: MouseEventHandler<HTMLButtonElement>
  iconSrc: string
  children: string
  tag?: ReactNode
}

const ModalButton = ({ onClick, iconSrc, children, tag }: DropdownButtonProps) => {
  return (
    <button className='modal_button' onClick={onClick}>
      <div className='modal_button__row'>
        <img src={iconSrc} alt={`${children}'s icon`} width={28} height={28} />
        <h2>{children}</h2>
      </div>
      {tag && (
        <div className='modal_button__tag'>
          <p>{tag}</p>
        </div>
      )}
    </button>
  )
}

export default ModalButton
