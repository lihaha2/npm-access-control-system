import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import Button from '../Button/Button'
import Card from '../Card/Card'
import './connectwallet.css'
import type useAccount from '../../hooks/useAccount'
import partyIcon from '../../assets/party.svg'
import ConnectModal from './Modal'
import { accessControlTexts } from '../../constants/texts'

const ConnectWallet = ({
  isWhitelisted,
  isInWait,
  projectId,
  account,
  setIsWhitelisted,
  setIsOpenDapp,
}: {
  isWhitelisted: boolean
  isInWait: boolean
  projectId: number
  account: ReturnType<typeof useAccount>
  setIsWhitelisted: Dispatch<SetStateAction<boolean>>
  setIsOpenDapp: Dispatch<SetStateAction<boolean>>
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const { address, connector, disconnect } = account

  const handleDisconnect = () => disconnect({ connector })

  const handleClick = () => {
    if (!address) {
      handleDisconnect()
      setIsOpen(true)
    }
    if (address && isWhitelisted) {
      setIsOpenDapp(true)
    }
    if (address && !isWhitelisted) {
      handleDisconnect()
      setIsWhitelisted(false)
      setIsOpen(true)
    }
  }

  useEffect(() => {
    if (!address) {
      return
    }
    setIsOpen(false)
  }, [address, projectId])

  const cardProps = useMemo(() => {
    if (!address)
      return {
        title: accessControlTexts.connectWallet.title.initial,
      }

    if (address && isWhitelisted)
      return {
        title: accessControlTexts.connectWallet.title.whitelist,
        icon: partyIcon,
      }

    if (address && !isWhitelisted && isInWait)
      return {
        title: accessControlTexts.connectWallet.title.waitlist,
        icon: partyIcon,
      }

    if (address && !isWhitelisted)
      return {
        title: accessControlTexts.connectWallet.title.unknown,
      }

    return {
      title: 'Please wait',
    }
  }, [address, isInWait, isWhitelisted])

  return (
    <>
      <Card {...cardProps}>
        {!address && (
          <div className='AccessControlModal_card_content_connect'>
            <Button onClick={handleClick}>
              {accessControlTexts.connectWallet.button.initial}
            </Button>
          </div>
        )}
        {address && (isWhitelisted || isInWait) && (
          <div className='AccessControlModal_card_content_connect'>
            <Button
              secondary
              className='AccessControlModal_card_content__disconnect___button'
              onClick={handleDisconnect}
            >
              {accessControlTexts.connectWallet.secondaryButton}
            </Button>
            <Button disabled={!isWhitelisted} onClick={handleClick}>
              {accessControlTexts.connectWallet.button.whitelist}
            </Button>
          </div>
        )}
        {address && !isWhitelisted && !isInWait && (
          <div className='AccessControlModal_card_content_connect'>
            <Button secondary onClick={handleClick}>
              {accessControlTexts.connectWallet.button.unknown}
            </Button>
          </div>
        )}
      </Card>
      <ConnectModal {...{ isOpen, setIsOpen, account }} />
    </>
  )
}

export default ConnectWallet
