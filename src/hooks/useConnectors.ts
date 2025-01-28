import { useMemo } from 'react'
import { useConnect } from 'wagmi'

const useConnectors = () => {
  const { connectors } = useConnect()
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
        if (!a?.icon && !b?.icon) return 0
        if (a?.icon) return -1
        if (b?.icon) return 1
        return 0
      })
    const walletconnectConnector = connectors.find(
      ({ name }) => name.toLowerCase() === 'walletconnect'
    )

    return { uniqueConnectors, walletconnectConnector }
  }, [connectors])

  return { uniqueConnectors, walletconnectConnector }
}

export default useConnectors
