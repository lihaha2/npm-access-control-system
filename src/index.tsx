import { type ReactNode, StrictMode, useState } from 'react'
import './index.css'
import { createRoot } from 'react-dom/client'

function AccessControlModal({ children }: { children?: ReactNode }) {
  const [isAccepted, setIsAccepted] = useState(false)

  if (isAccepted) return children

  return <div onClick={() => setIsAccepted(true)}>Access Form</div>
}

// For dev mode; Disable for production npm module
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AccessControlModal />
  </StrictMode>
)

export default AccessControlModal
