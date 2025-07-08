'use client'
import { type ReactNode, useEffect, useState } from 'react'
import Decorations from './components/Decorations/Decorations'
import ConnectWallet from './components/ConnectWallet/ConnectWallet'
import SignUp from './components/SignUp/SignUp'
import OrDecor from './components/Decorations/OrDecor'
import BackButton from './components/Button/BackButton'
import Marquee from './components/Marquee/Marquee'
import useAccount from './hooks/useAccount'
import './index.css'
import { accessControlTexts } from './texts'

interface AccessControlModalProps {
  /** title for the form
   * @deprecated Use title from `accessControlTexts.title = 'Your title'` instead
   */
  title?: ReactNode
  /** Get projectId from Administrator/Manager of project
   * @example 12345678
   */
  projectId: number
  /** A children is what you want to wrap inside AccessControlModal (App/Page/Layout/Frame) */
  children?: ReactNode
  /** additional JSX component for the registration form. The result of the component is passed to additionalInfo prop */
  additionalForm?: ReactNode
  /** JSX component for inserting media files into the right side of the modal */
  media?: ReactNode
  /** Custom JSX component for marquee if needed */
  marquee?: ReactNode
  /** Custom scroll amount for marquee if needed
   * @default 10
   */
  marqueeSpeed?: number
  /** Custom JSX component for back button */
  backButton?: ReactNode
  /** URL for back button */
  backUrl?: string
  /** Disable the AccessControlModal if needed*/
  disabled?: boolean
  /** Passes key-value information when the Sign Up button is clicked */
  additionalInfo?: Record<string, string>
  /**
   * Used for share button
   * @example
   * const uri = encodeURI(
        `https://x.com/intent/post?text=${twitter.text}&url=${twitter?.url || ''}`
      )
   */
  twitter?: {
    text: string
    url?: string
  }
  text?: {
    whitelist?: string
    waitlist?: string
  }
}

/**
 * @requires should be inside the wagmi provider, tanstack/query-react provider.
 * @requires react^18 react-dom^18 viem^2.22.8 wagmi^2.14.7 \@tanstack/react-query^5.64.1
 * @example
 * <AccessControlModal
      title='Welcome to Trillion Beta'
      projectId={12345678}
      additionalForm={<FormItem isEligible={isEligible} setIsEligible={setIsEligible} />}
      additionalInfo={{ isEligible: String(isEligible) }}
      media={
        <img src='https://blog.entangle.fi/content/images/size/w2000/2024/02/Introducing-Entangle.jpg' />
      }
      marquee={Array.from({ length: 100 }).flatMap(() => ' Welcome to Entangle ')}
      marqueeSpeed={10}
      backButton={
        <img
          src='https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Back-to-the-future-logo.svg/1200px-Back-to-the-future-logo.svg.png'
          width={16 * 4}
          height={9 * 4}
        />
      }
      backUrl='https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Back-to-the-future-logo.svg/1200px-Back-to-the-future-logo.svg.png'
      twitter={{
        text: 'Simple text',
        url: 'https://entangle.fi',
      }}
      disabled={false}
      text={{whitelist: `Congratulations! You now have immediate access to explore Xyber's early build.`, waitlist: `You will have access to explore Xyber's early build soon.`}}
  >
    My App
  </AccessControlModal>
 */
function AccessControlModal({
  title,
  children,
  additionalForm,
  media,
  marquee,
  marqueeSpeed = 10,
  backButton,
  backUrl,
  disabled,
  projectId,
  additionalInfo,
  twitter,
  text,
}: AccessControlModalProps) {
  const [isInWait, setInWait] = useState(false)
  const [isWhitelisted, setIsWhitelisted] = useState(false)
  const [isOpenDapp, setIsOpenDapp] = useState(false)
  const account = useAccount(projectId)

  useEffect(() => {
    const accountStatus = account.accountStatus

    if (!accountStatus || accountStatus === 'unknown') {
      setInWait(false)
      setIsWhitelisted(false)
      setIsOpenDapp(false)
      return
    }
    if (accountStatus === 'waitlist') return setInWait(true)
    if (accountStatus === 'whitelist') return setIsWhitelisted(true)
  }, [account.accountStatus])

  if (isOpenDapp || disabled) return children

  return (
    <div className='AccessControlModal_wrapper' id='access_modal_root'>
      <div className='AccessControlModal_content'>
        <BackButton backUrl={backUrl}>{backButton}</BackButton>
        <div className='AccessControlModal_form'>
          <h1>{title || accessControlTexts.title}</h1>
          <ConnectWallet
            isWhitelisted={isWhitelisted}
            isInWait={isInWait}
            projectId={projectId}
            account={account}
            setIsWhitelisted={setIsWhitelisted}
            setIsOpenDapp={setIsOpenDapp}
          />
          <OrDecor />
          <SignUp
            projectId={projectId}
            isWhitelisted={isWhitelisted}
            account={account}
            additional_info={additionalInfo}
            setIsWhitelisted={setIsWhitelisted}
            setInWait={setInWait}
            twitter={twitter}
            text={text}
          >
            {additionalForm}
          </SignUp>
        </div>
        <Marquee projectId={projectId} marqueeSpeed={marqueeSpeed}>
          {marquee}
        </Marquee>
        <Decorations />
      </div>
      {media}
    </div>
  )
}

export { accessControlTexts }

export default AccessControlModal
