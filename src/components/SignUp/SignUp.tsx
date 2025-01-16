import { useEffect, useState, type ReactNode } from 'react'
import Button from '../Button/Button'
import Card from '../Card/Card'
import useAccount from '../../hooks/useAccount'

import './signup.css'
import twitterIcon from '../../assets/twitter.svg'

interface SignUpProps {
  children: ReactNode
  projectId: string
  isWhitelisted: boolean
  setIsWhitelisted: React.Dispatch<React.SetStateAction<boolean>>
  setInWait: React.Dispatch<React.SetStateAction<boolean>>
  twitter?: {
    text: string
    url?: string
  }
}

const SignUp = ({
  children,
  projectId,
  isWhitelisted,
  twitter,
  setIsWhitelisted,
  setInWait,
}: SignUpProps) => {
  const [isSuccess, setIsSuccess] = useState(false)
  const [wallet, setWallet] = useState('')
  const [promoCode, setPromoCode] = useState('')
  const { address } = useAccount()
  console.log(projectId)
  const handleChangeWallet: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const val = e.target.value
    setWallet(val)
  }

  const handleChangePromoCode: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const val = e.target.value
    setPromoCode(val)
  }

  const handleSubmit = async () => {
    if (isSuccess && twitter) {
      const uri = encodeURI(
        `https://x.com/intent/post?text=${twitter.text}&url=${twitter?.url || ''}`
      )

      window.open(uri)
      return
    }

    if (!wallet) {
      console.log('sign up: empty wallet field')
      return
    }

    try {
      if (promoCode) {
        setIsWhitelisted(true)
        setIsSuccess(true)
        return
      }
      setInWait(true)
      setIsSuccess(true)
    } catch (error) {
      console.log('sign up:', error)
    }
  }

  useEffect(() => {
    if (!address) {
      setWallet('')
      return
    }
    setWallet(address)
  }, [address])

  return (
    <Card title={isSuccess ? 'Successfully Signed Up' : 'Sign Up for Beta'}>
      <div className='signup_form'>
        {isSuccess && (
          <div className='signup_form_successTexts'>
            <h4>
              {isWhitelisted ? 'You Granted Access to Beta!' : "You're in the Waiting List"}
            </h4>
            <p>Some text about immediate access because access code.</p>
          </div>
        )}
        {!isSuccess && (
          <>
            <div className='input_group'>
              <h3>Wallet</h3>
              <input
                value={wallet}
                onChange={handleChangeWallet}
                placeholder='* Paste your wallet address here'
              />
            </div>
            {children}
            <div className='input_group'>
              <h3>Access Code</h3>
              <input
                value={promoCode}
                onChange={handleChangePromoCode}
                placeholder='Paste access code if you have one'
              />
            </div>
          </>
        )}
        <Button onClick={handleSubmit} disabled={isSuccess ? isSuccess && !twitter : !wallet}>
          {isSuccess && twitter ? (
            <span className='signup_form_shareon'>
              Share on <img src={twitterIcon} width={16} height={16} />
            </span>
          ) : isSuccess ? (
            'Signed Up'
          ) : (
            'Fill the form to Sign Up'
          )}
        </Button>
      </div>
    </Card>
  )
}

export default SignUp
