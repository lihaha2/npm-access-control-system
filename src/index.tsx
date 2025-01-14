'use client'
import { type ReactNode, StrictMode, useState } from 'react'
import Decorations from './components/Decorations/Decorations'
import ConnectWallet from './components/ConnectWallet/ConnectWallet'
import SignUp from './components/SignUp/SignUp'
import { createRoot } from 'react-dom/client'
import './index.css'
import OrDecor from './components/Decorations/OrDecor'

interface AccessControlModalProps {
  title: ReactNode
  children?: ReactNode
  media?: ReactNode
  disabled?: boolean
}

function AccessControlModal({ title, children, media, disabled }: AccessControlModalProps) {
  const [isAccepted, setIsAccepted] = useState(false)

  if (isAccepted || disabled) return children

  return (
    <div className='wrapper'>
      <div className='content'>
        {/* <div>Back</div> */}
        <div className='form'>
          <h1>{title}</h1>
          <ConnectWallet setIsAccepted={setIsAccepted} />
          <OrDecor />
          <SignUp>{children}</SignUp>
        </div>
        {/* react-fast-marquee */}
        <Decorations />
      </div>
      <div>{media}</div>
    </div>
  )
}

// For dev mode; Disable for production npm module
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AccessControlModal title='Welcome to Trillion Beta' />
  </StrictMode>
)

export default AccessControlModal
