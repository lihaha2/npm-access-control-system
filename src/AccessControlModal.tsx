'use client'
import { type ReactNode, useEffect, useState } from 'react'
import Decorations from './components/Decorations/Decorations'
import ConnectWallet from './components/ConnectWallet/ConnectWallet'
import SignUp from './components/SignUp/SignUp'
import OrDecor from './components/Decorations/OrDecor'
import BackButton from './components/Button/BackButton'
import Marquee from './components/Marquee/Marquee'
import useAccount from './hooks/useAccount'
import { checkWallet } from './constants/api'
import type { Address } from 'viem/accounts'
import './index.css'

interface AccessControlModalProps {
  title: ReactNode
  projectId: number
  children?: ReactNode
  additionalForm?: ReactNode
  media?: ReactNode
  marquee?: ReactNode
  backButton?: ReactNode
  backUrl?: string
  disabled?: boolean
  additionalInfo?: Record<string, string>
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
  additionalInfo,
  twitter,
}: AccessControlModalProps) {
  const [isInWait, setInWait] = useState(false)
  const [isWhitelisted, setIsWhitelisted] = useState(true)
  const [isOpenDapp, setIsOpenDapp] = useState(false)
  const account = useAccount()

  useEffect(() => {
    if (!account.address) return
    ;(async () => {
      const res = await checkWallet({
        project_id: projectId,
        address: account.address as Address,
      })
      setIsWhitelisted(res)
    })()
  }, [account.address, projectId])

  if (isOpenDapp || disabled) return children

  return (
    <div className='wrapper' id='access_modal_root'>
      <div className='content'>
        <BackButton backUrl={backUrl}>{backButton}</BackButton>
        <div className='form'>
          <h1>{title}</h1>
          <ConnectWallet
            isWhitelisted={isWhitelisted}
            isInWait={isInWait}
            projectId={projectId}
            account={account}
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
            account={account}
            additional_info={additionalInfo}
            setIsWhitelisted={setIsWhitelisted}
            setInWait={setInWait}
            twitter={twitter}
          >
            {additionalForm}
          </SignUp>
        </div>
        <Marquee projectId={projectId}>{marquee}</Marquee>
        <Decorations />
      </div>
      {media}
    </div>
  )
}

export default AccessControlModal
