import { arbitrum, base, bsc, mainnet } from 'viem/chains'
import { createConfig, http } from 'wagmi'
import { injected, walletConnect } from 'wagmi/connectors'

const config = createConfig({
  chains: [mainnet, arbitrum, base, bsc],
  connectors: [
    injected({ target: 'metaMask', shimDisconnect: true }),
    injected({ target: 'trust', shimDisconnect: true }),
    injected({ target: 'rabby', shimDisconnect: true }),
    walletConnect({
      projectId: '9149c5ac01a85b53aca31d5b5e668de5',
      metadata: {
        name: 'Trillion',
        description: '',
        url: 'https://dapp.trillion.xyz',
        icons: [''],
      },
    }),
  ],
  transports: {
    [mainnet.id]: http('https://api.zan.top/eth-mainnet'),
    [arbitrum.id]: http('https://arbitrum.drpc.org'),
    [base.id]: http('https://base-pokt.nodies.app'),
    [bsc.id]: http('https://bsc.blockrazor.xyz'),
  },
})

export { config }
