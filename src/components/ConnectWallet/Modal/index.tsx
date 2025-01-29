import { createPortal } from 'react-dom'
import { Modal } from './Modal'
import ModalButton from './ModalButton'
import { walletIcons } from '../../../constants/wallets'
import useAccount from '../../../hooks/useAccount'
import type { Connector } from '@wagmi/core'
import useConnectors from '../../../hooks/useConnectors'
import { accessControlTexts } from '../../../constants/texts'

const ConnectModal = ({
  isOpen,
  account,
  setIsOpen,
}: {
  isOpen: boolean
  account: ReturnType<typeof useAccount>
  setIsOpen: (isOpen: boolean) => void
}) => {
  const { uniqueConnectors, walletconnectConnector } = useConnectors()
  const { connect } = account
  if (!isOpen) return null

  const handleClose = () => setIsOpen(false)

  const handleConnect = (connector: Connector) => async () => {
    await connect(connector)
  }

  return createPortal(
    <Modal title={accessControlTexts.connectModal.title} handleClose={handleClose}>
      <>
        <div className='AccessControlModal_modal_connectors'>
          {uniqueConnectors.map((connector) => (
            <ModalButton
              key={connector.id}
              onClick={handleConnect(connector)}
              iconSrc={
                connector.icon ||
                walletIcons[
                  connector.name
                    .toLowerCase()
                    .replaceAll('wallet', '')
                    .replaceAll(' ', '') as keyof typeof walletIcons
                ] ||
                walletIcons.undefined
              }
              tag={
                connector?.icon ? accessControlTexts.connectModal.tags.installed : undefined
              }
            >
              {connector.name}
            </ModalButton>
          ))}
        </div>
        {walletconnectConnector && (
          <div className='AccessControlModal_modal_walletconnector'>
            <ModalButton
              onClick={handleConnect(walletconnectConnector)}
              iconSrc={walletIcons.connect}
              tag={accessControlTexts.connectModal.tags.qrcode}
            >
              {walletconnectConnector?.name}
            </ModalButton>
          </div>
        )}
      </>
    </Modal>,
    document.getElementById('access_modal_root') as Element
  )
}

export default ConnectModal
