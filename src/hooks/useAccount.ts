import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Connector } from 'wagmi'
import { useAccount as useWagmiAccount, useDisconnect, useConnect } from 'wagmi'
import type { Address } from 'viem'
import { walletLinks } from '../constants/wallets'

const useAccount = () => {
  const [address, setAddress] = useState<Address | undefined>(undefined)
  const { address: wagmiAddress, isConnected, connector } = useWagmiAccount()

  const { disconnect } = useDisconnect()

  const { connect: wagmiConnect, connectors } = useConnect()

  const connect = useCallback(
    async (connector: Connector) => {
      try {
        await wagmiConnect(
          { connector },
          {
            onError(error: Error, { connector }) {
              const connectorName = (connector as unknown as Connector).name
              const walletName = connectorName
                .toLowerCase()
                .replaceAll('wallet', '')
                .replaceAll(' ', '')
              const walletLink = walletLinks[walletName]

              const isUserRejected =
                error.name === 'UserRejectedRequestError' && walletName === 'connect'
              const isProviderNotFound = error.name === 'ProviderNotFoundError'

              if ((isUserRejected || isProviderNotFound) && walletLink) {
                window.open(walletLink, '_blank', 'noopener,noreferrer')
              }
            },
          }
        )
      } catch (_error) {
        return
      }
    },
    [wagmiConnect]
  )

  useEffect(() => {
    if (!isConnected || !wagmiAddress) {
      return setAddress(undefined)
    }
    setAddress(wagmiAddress)
  }, [wagmiAddress, isConnected])

  const { uniqueConnectors, walletconnectConnector } = useMemo(() => {
    const uniqueConnectors = [
      ...new Map(
        connectors.map((connector) => [
          connector.name.toLowerCase().replaceAll('wallet', '').replaceAll(' ', ''),
          connector,
        ])
      ).values(),
    ].filter(({ name }) => name.toLowerCase() !== 'walletconnect')
    const walletconnectConnector = connectors.find(
      ({ name }) => name.toLowerCase() === 'walletconnect'
    )

    return { uniqueConnectors, walletconnectConnector }
  }, [connectors])

  return {
    address,
    connector,
    connectors: { ...uniqueConnectors, walletconnectConnector },
    uniqueConnectors,
    walletconnectConnector,
    disconnect,
    connect,
  }
}

export default useAccount
