import { useCallback, useEffect, useState } from 'react'
import type { Connector } from 'wagmi'
import {
  useAccount as useWagmiAccount,
  useDisconnect,
  useConnect,
  useConnectorClient,
} from 'wagmi'
import type { Address } from 'viem'
import { walletLinks } from '../constants/wallets'
import { signMessage } from 'viem/actions'
import { localKey } from '../constants/keys'
import { checkWallet, type CheckWalletResult } from '../constants/api'

const useAccount = (project_id: number) => {
  const [accountStatus, setAccountStatus] = useState<CheckWalletResult['status'] | undefined>(
    undefined
  )
  const [isSigned, setIsSigned] = useState<boolean>(false)
  const [address, setAddress] = useState<Address | undefined>(undefined)
  const { address: wagmiAddress, connector } = useWagmiAccount()
  const { data: client } = useConnectorClient()
  const { disconnect: wagmiDisconnect } = useDisconnect()
  const { isSuccess, connect: wagmiConnect, reset } = useConnect()

  const disconnect = useCallback(
    (variables?: { connector?: Connector } | undefined) => {
      wagmiDisconnect(variables, {
        onSuccess: () => {
          setAddress(undefined)
          setIsSigned(false)
          setAccountStatus(undefined)
          localStorage.removeItem(localKey)
        },
      })
    },
    [wagmiDisconnect]
  )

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

  // after connect
  useEffect(() => {
    if (!client || !isSuccess) {
      return
    }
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
        setAddress(wagmiAddress)
        setIsSigned(true)
      } catch (_error) {
        disconnect()
      }
    }
    handleSign()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client, isSuccess])

  // on wallet change
  useEffect(() => {
    if (address && wagmiAddress !== address) disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wagmiAddress, address])

  useEffect(() => {
    const signature = localStorage.getItem(localKey)

    if (signature && wagmiAddress) {
      setIsSigned(true)
    }
  }, [wagmiAddress])

  // if isSigned - true
  useEffect(() => {
    if (!isSigned || !wagmiAddress) return

    const handleCheckWallet = async () => {
      const signature = localStorage.getItem(localKey)

      const { status } = await checkWallet({
        project_id,
        address: wagmiAddress as Address,
        signature: signature as Address,
      })

      setAccountStatus(status)
      setAddress(wagmiAddress)
    }

    handleCheckWallet()
  }, [isSigned, project_id, wagmiAddress])

  return {
    accountStatus,
    address,
    wagmiAddress,
    connector,
    disconnect,
    connect,
    setAddress,
  }
}

export default useAccount
