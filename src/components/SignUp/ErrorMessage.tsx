import type { ReactNode } from 'react'
import alertIcon from '../../assets/alert.svg'

const ErrorMessage = ({ children }: { children?: ReactNode }) => {
  return (
    <div className='AccessControlModal_errorMessage'>
      <img src={alertIcon} width={16} height={16} alt='alert' />
      <p>{children}</p>
    </div>
  )
}

export default ErrorMessage
