import { useEffect, useState, type ReactNode } from 'react'
import Button from '../Button/Button'
import Card from '../Card/Card'
import useAccount from '../../hooks/useAccount'

import './signup.css'
import twitterIcon from '../../assets/twitter.svg'
import ErrorMessage from './ErrorMessage'
import { isAddress } from 'viem'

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
  const [isWalletError, setIsWalletError] = useState(false)
  const [isCodeError, setIsCodeError] = useState(false)
  const [wallet, setWallet] = useState('')
  const [promoCode, setPromoCode] = useState('')
  const { address } = useAccount()
  console.log(projectId)
  const handleChangeWallet: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const val = e.target.value
    setWallet(val)
    setIsWalletError(false)
  }

  const handleBlurWallet: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const val = e.target.value
    setIsWalletError(!isAddress(val))
  }
  const handleBlurPromoCode: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const val = e.target.value
    setIsCodeError(val === 'jopa')
  }

  const handleChangePromoCode: React.ChangeEventHandler<HTMLInputElement> = async (e) => {
    const val = e.target.value
    setPromoCode(val)
    setIsCodeError(false)
  }

  const handleSubmit = async () => {
    if (isSuccess && twitter) {
      const uri = encodeURI(
        `https://x.com/intent/post?text=${twitter.text}&url=${twitter?.url || ''}`
      )

      window.open(uri)
      return
    }

    if (!wallet || isWalletError) {
      console.log('sign up: incorrect wallet field')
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
                onBlur={handleBlurWallet}
                placeholder='Paste your EVM wallet address here'
                className={isWalletError ? 'input_group__input___error' : ''}
              />
              {isWalletError && <ErrorMessage>Invalid EVM wallet address</ErrorMessage>}
            </div>
            {children}
            <div className='input_group'>
              <h3>Access Code</h3>
              <input
                value={promoCode}
                onChange={handleChangePromoCode}
                onBlur={handleBlurPromoCode}
                placeholder='Paste access code if you have one'
                className={isCodeError ? 'input_group__input___error' : ''}
              />
              {isCodeError && <ErrorMessage>This access code doesn't exists</ErrorMessage>}
            </div>
          </>
        )}
        <Button
          onClick={handleSubmit}
          disabled={isSuccess ? isSuccess && !twitter : !wallet || isWalletError}
        >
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
