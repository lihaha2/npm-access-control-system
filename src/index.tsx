'use client'
import { type ReactNode, useState } from 'react'
import Decorations from './components/Decorations/Decorations'
import ConnectWallet from './components/ConnectWallet/ConnectWallet'
import SignUp from './components/SignUp/SignUp'
import OrDecor from './components/Decorations/OrDecor'
import BackButton from './components/Button/BackButton'
import Marquee from './components/Marquee/Marquee'
import './index.css'

// For dev use
// import { StrictMode } from 'react' // dev
// import { createRoot } from 'react-dom/client' // dev
// import { WagmiProvider } from 'wagmi' // dev
// import { config } from './constants/wagmiConfig' // dev
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query' // dev

interface AccessControlModalProps {
  title: ReactNode
  projectId: string
  children?: ReactNode
  additionalForm?: ReactNode
  media?: ReactNode
  marquee?: ReactNode
  backButton?: ReactNode
  backUrl?: string
  disabled?: boolean
  twitter?: {
    text: string
    url?: string
  }
}
function AccessControlModal({
  title,
  children,
  additionalForm,
  media,
  marquee,
  backButton,
  backUrl,
  disabled,
  projectId,
  twitter,
}: AccessControlModalProps) {
  const [isInWait, setInWait] = useState(false)
  const [isWhitelisted, setIsWhitelisted] = useState(false)
  const [isOpenDapp, setIsOpenDapp] = useState(false)
  // const [queryClient] = useState(() => new QueryClient()) // dev

  if (isOpenDapp || disabled) return children

  return (
    // <WagmiProvider config={config}>
    //   <QueryClientProvider client={queryClient}>
    <div className='wrapper' id='access_modal_root'>
      <div className='content'>
        <BackButton backUrl={backUrl}>{backButton}</BackButton>
        <div className='form'>
          <h1>{title}</h1>
          <ConnectWallet
            isWhitelisted={isWhitelisted}
            isInWait={isInWait}
            setIsWhitelisted={setIsWhitelisted}
            setIsOpenDapp={setIsOpenDapp}
          />
          <OrDecor />
          <div>
            <noscript>Hello, its no script</noscript>
          </div>
          <SignUp
            projectId={projectId}
            isWhitelisted={isWhitelisted}
            setIsWhitelisted={setIsWhitelisted}
            setInWait={setInWait}
            twitter={twitter}
          >
            {additionalForm}
          </SignUp>
        </div>
        <Marquee>{marquee}</Marquee>
        <Decorations />
      </div>
      {media}
    </div>
    //   </QueryClientProvider>
    // </WagmiProvider>
  )
}

// For dev mode; Disable for production npm module
// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <AccessControlModal
//       title='Welcome to Trillion Beta'
//       projectId='12345678'
//       backUrl='asd'
//       twitter={{
//         text: `Amazing !!!\nLet's do it !\n@Entanglefi !!!\n`,
//         url: 'https://entangle.fi',
//       }}
//     />
//   </StrictMode>
// )

export default AccessControlModal
