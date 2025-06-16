import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import Button from '../Button/Button'
import Card from '../Card/Card'
import './connectwallet.css'
import type useAccount from '../../hooks/useAccount'
// import partyIcon from '../../assets/party.svg'
import ConnectModal from './Modal'
import { accessControlTexts } from '../../texts'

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
        // icon: partyIcon,
      }

    if (address && !isWhitelisted && isInWait)
      return {
        title: accessControlTexts.connectWallet.title.waitlist,
        // icon: partyIcon,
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
        <div className='AccessControlModal_card_content_connect'>
          {!address && (
            <Button onClick={handleClick}>
              {accessControlTexts.connectWallet.button.initial}
            </Button>
          )}
          {address && (isWhitelisted || isInWait) && (
            <>
              <Button
                secondary
                className='AccessControlModal_card_content__disconnect___button'
                onClick={handleDisconnect}
              >
                {accessControlTexts.connectWallet.secondaryButton}
              </Button>
              <Button
                disabled={!isWhitelisted}
                onClick={handleClick}
                className='AccessControlModal_card_content__open___button'
              >
                {accessControlTexts.connectWallet.button.whitelist}
              </Button>
            </>
          )}
          {address && !isWhitelisted && !isInWait && (
            <Button secondary onClick={handleClick}>
              {accessControlTexts.connectWallet.button.unknown}
            </Button>
          )}
        </div>
      </Card>
      <ConnectModal {...{ isOpen, setIsOpen, account }} />
    </>
  )
}

export default ConnectWallet
