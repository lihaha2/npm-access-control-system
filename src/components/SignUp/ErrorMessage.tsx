import type { ReactNode } from 'react'
import alertIcon from '../../assets/alert.svg'

// хуйня переписать
const ErrorMessage = ({ children }: { children?: ReactNode }) => {
  return (
    <div className='errorMessage'>
      <img src={alertIcon} width={16} height={16} alt='alert' />
      <p>{children}</p>
    </div>
  )
}

export default ErrorMessage
