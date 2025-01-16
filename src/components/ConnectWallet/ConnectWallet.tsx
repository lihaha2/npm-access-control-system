import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import Button from '../Button/Button'
import Card from '../Card/Card'
import './connectwallet.css'
import useAccount from '../../hooks/useAccount'
import partyIcon from '../../assets/party.svg'
import ConnectModal from './Modal'

const ConnectWallet = ({
  isWhitelisted,
  isInWait,
  setIsWhitelisted,
  setIsOpenDapp,
}: {
  isWhitelisted: boolean
  isInWait: boolean
  setIsWhitelisted: Dispatch<SetStateAction<boolean>>
  setIsOpenDapp: Dispatch<SetStateAction<boolean>>
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const { address, connector, disconnect } = useAccount()

  const handleDisconnect = () => disconnect({ connector })

  const handleClick = () => {
    if (!address) {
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
  }, [address])

  const cardProps = useMemo(() => {
    if (!address)
      return {
        title: 'Are you whitelisted?',
      }

    if (address && isWhitelisted)
      return {
        title: "Congratulations, you're whitelisted!",
        icon: partyIcon,
      }

    if (address && !isWhitelisted && isInWait)
      return {
        title: 'You Will Grant Access Soon',
        icon: partyIcon,
      }

    if (address && !isWhitelisted)
      return {
        title: "Sorry, you're not in whitelist",
        icon: partyIcon,
      }

    return {
      title: 'Please wait',
    }
  }, [address, isWhitelisted])

  return (
    <>
      <Card {...cardProps}>
        {!address && (
          <div className='card_content_connect'>
            <Button onClick={handleClick}>Yes, Connect Wallet</Button>
          </div>
        )}
        {address && (isWhitelisted || isInWait) && (
          <div className='card_content_connect'>
            <Button
              secondary
              className='card_content__disconnect___button'
              onClick={handleDisconnect}
            >
              Disconnect
            </Button>
            <Button disabled={!isWhitelisted} onClick={handleClick}>
              Open dApp
            </Button>
          </div>
        )}
        {address && !isWhitelisted && !isInWait && (
          <div className='card_content_connect'>
            <Button secondary onClick={handleClick}>
              Try Another Wallet
            </Button>
          </div>
        )}
      </Card>
      <ConnectModal {...{ isOpen, setIsOpen }} />
    </>
  )
}

export default ConnectWallet
