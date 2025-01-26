import { type ReactNode } from 'react'
import CloseIcon from '../../../assets/close.svg'
import './modal.css'

interface ModalProps {
  children: ReactNode
  title: string
  handleClose: () => void
}

export const Modal = ({ children, title, handleClose }: ModalProps) => {
  return (
    <div className='AccessControlModal_modal' onClick={handleClose}>
      <div className='AccessControlModal_modal_content' onClick={(e) => e.stopPropagation()}>
        <div className='AccessControlModal_modal_header'>
          <h2>{title}</h2>
          <button type='button' title='Close modal' onClick={handleClose}>
            <img width='24' height='24' src={CloseIcon} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
