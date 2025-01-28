import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Connector } from 'wagmi'
import {
  useAccount as useWagmiAccount,
  useDisconnect,
  useConnect,
  useConnectorClient,
} from 'wagmi'
import { verifyMessage, type Address } from 'viem'
import { walletLinks } from '../constants/wallets'
import { signMessage } from 'viem/actions'
import { localKey } from '../constants/keys'

const useAccount = () => {
  const [isSigned, setIsSigned] = useState<boolean>(false)
  const [address, setAddress] = useState<Address | undefined>(undefined)
  const { address: wagmiAddress, connector } = useWagmiAccount()
  const { data: client } = useConnectorClient()
  const { disconnect: wagmiDisconnect } = useDisconnect()

  const disconnect = (variables?: { connector?: Connector } | undefined) => {
    wagmiDisconnect(variables, {
      onSuccess: () => {
        setIsSigned(false)
        localStorage.removeItem(localKey)
      },
    })
  }

  useEffect(() => {
    const onLoadVerify = async () => {
      try {
        const signature = localStorage.getItem(localKey)

        if (!signature || !wagmiAddress) {
          return
        }

        const verified = await verifyMessage({
          address: wagmiAddress,
          message: `I confirm that I am the owner of the wallet: \n${wagmiAddress}`,
          signature: signature as Address,
        })

        if (!verified) {
          disconnect()
          return
        }

        setIsSigned(true)
      } catch (error) {
        console.log(error)
        disconnect()
      }
    }
    onLoadVerify()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [address, wagmiAddress])

  const { connect: wagmiConnect, connectors, isSuccess, reset } = useConnect()

  const handleSign = async () => {
    reset()
    if (!client) {
      return disconnect()
    }
    try {
      const signature = await signMessage(client, {
        account: client.account,
        message: `I confirm that I am the owner of the wallet: \n${wagmiAddress}`,
      })

      localStorage.setItem(localKey, signature)

      if (!signature) {
        disconnect()
        return
      }
      setIsSigned(true)
    } catch (_error) {
      disconnect()
    }
  }

  useEffect(() => {
    if (!client || !isSuccess) {
      return
    }
    handleSign()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client, isSuccess])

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
    if (!wagmiAddress || !isSigned) {
      return setAddress(undefined)
    }
    setAddress(wagmiAddress)
  }, [wagmiAddress, isSigned])

  const { uniqueConnectors, walletconnectConnector } = useMemo(() => {
    const uniqueConnectors = [
      ...new Map(
        connectors.map((connector) => [
          connector.name.toLowerCase().replaceAll('wallet', '').trim(),
          connector,
        ])
      ).values(),
    ]
      .filter(({ name }) => name.toLowerCase() !== 'walletconnect')
      .sort((a, b) => {
        if (!a?.icon && !b?.icon) {
          return 0
        }
        if (a?.icon) {
          return -1
        }
        if (b?.icon) {
          return 1
        }

        return 0
      })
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
