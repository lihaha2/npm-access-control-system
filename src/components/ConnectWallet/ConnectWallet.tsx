import type { Dispatch, SetStateAction } from 'react'
import Button from '../Button/Button'
import Card from '../Card/Card'
import './connectwallet.css'

const ConnectWallet = ({
  setIsAccepted,
}: {
  setIsAccepted: Dispatch<SetStateAction<boolean>>
}) => {
  const handleClick = () => {
    setIsAccepted(true)
  }

  return (
    <Card title='Are you whitelisted?'>
      <div className='card_content_connect'>
        <Button onClick={handleClick}>Yes, Connect Wallet</Button>
      </div>
    </Card>
  )
}

export default ConnectWallet
