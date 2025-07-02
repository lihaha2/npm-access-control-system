import { useEffect, useState, type ReactNode } from 'react'
import Button from '../Button/Button'
import Card from '../Card/Card'
import useAccount from '../../hooks/useAccount'

import './signup.css'
import twitterIcon from '../../assets/twitter.svg'
import ErrorMessage from './ErrorMessage'
import { type Address, isAddress } from 'viem'
import { checkCode, checkCodeResStatuses, joinWaitlist } from '../../constants/api'
import { accessControlTexts } from '../../texts'

interface SignUpProps {
  children: ReactNode
  projectId: number
  isWhitelisted: boolean
  account: ReturnType<typeof useAccount>
  additional_info?: Record<string, string>
  setIsWhitelisted: React.Dispatch<React.SetStateAction<boolean>>
  setInWait: React.Dispatch<React.SetStateAction<boolean>>
  twitter?: {
    text: string
    url?: string
  }
  text?: {
    whitelist?: string
    waitlist?: string
  }
}

const SignUp = ({
  children,
  projectId,
  account,
  isWhitelisted,
  twitter,
  additional_info,
  setIsWhitelisted,
  setInWait,
  text,
}: SignUpProps) => {
  const [isSuccess, setIsSuccess] = useState(false)
  const [isWalletError, setIsWalletError] = useState(false)
  const [isCodeError, setIsCodeError] = useState('')
  const [wallet, setWallet] = useState('')
  const [promoCode, setPromoCode] = useState('')
  const { address } = account

  const handleChangeWallet: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const val = e.target.value
    setWallet(val)
    setIsWalletError(false)
  }

  const handleBlurWallet: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const val = e.target.value
    setIsWalletError(!isAddress(val))
  }

  const handleChangePromoCode: React.ChangeEventHandler<HTMLInputElement> = async (e) => {
    const val = e.target.value
    setPromoCode(val)
    setIsCodeError('')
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
        const statusCode = await checkCode({
          address: wallet as Address,
          access_code: promoCode,
          project_id: projectId,
          additional_info,
        })
        setIsCodeError(checkCodeResStatuses[statusCode])
        setIsWhitelisted(statusCode === 1)
        setIsSuccess(statusCode === 1)
        return
      }

      const isWaitlisted = await joinWaitlist({
        address: wallet as Address,
        project_id: projectId,
        additional_info,
      })

      if (typeof isWaitlisted !== 'undefined') {
        setInWait(isWaitlisted)
        setIsSuccess(isWaitlisted)
      }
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
    <Card
      title={
        isSuccess
          ? accessControlTexts.signUp.title.signed
          : accessControlTexts.signUp.title.initial
      }
    >
      <div className='AccessControlModal_signup_form'>
        {isSuccess && (
          <div className='AccessControlModal_signup_form_successTexts'>
            <h4>
              {isWhitelisted
                ? accessControlTexts.signUp.successTexts.whitelist.title
                : accessControlTexts.signUp.successTexts.waitlist.title}
            </h4>
            <p>
              {isWhitelisted
                ? text?.whitelist || accessControlTexts.signUp.successTexts.whitelist.text
                : text?.waitlist || accessControlTexts.signUp.successTexts.waitlist.text}
            </p>
          </div>
        )}
        {!isSuccess && (
          <>
            <div className='AccessControlModal_input_group'>
              <h3>{accessControlTexts.signUp.walletInput.label}</h3>
              <input
                id='wallet'
                value={wallet}
                onChange={handleChangeWallet}
                onBlur={handleBlurWallet}
                placeholder={accessControlTexts.signUp.walletInput.placeholder}
                className={
                  isWalletError ? 'AccessControlModal_input_group__input___error' : ''
                }
              />
              {isWalletError && (
                <ErrorMessage>{accessControlTexts.errors.walletError}</ErrorMessage>
              )}
            </div>
            {children}
            <div className='AccessControlModal_input_group'>
              <h3>{accessControlTexts.signUp.codeInput.label}</h3>
              <input
                id='code'
                value={promoCode}
                onChange={handleChangePromoCode}
                placeholder={accessControlTexts.signUp.codeInput.placeholder}
                className={isCodeError ? 'AccessControlModal_input_group__input___error' : ''}
              />
              {isCodeError && <ErrorMessage>{isCodeError}</ErrorMessage>}
            </div>
          </>
        )}
        <Button
          onClick={handleSubmit}
          disabled={isSuccess ? isSuccess && !twitter : !wallet || isWalletError}
        >
          {isSuccess && twitter ? (
            <div className='AccessControlModal_signup_form_shareon'>
              <img src={twitterIcon} width={16} height={16} />{' '}
              {accessControlTexts.signUp.button.twitter}
            </div>
          ) : isSuccess ? (
            accessControlTexts.signUp.button.signed
          ) : (
            accessControlTexts.signUp.button.initial
          )}
        </Button>
      </div>
    </Card>
  )
}

export default SignUp
