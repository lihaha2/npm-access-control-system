import { baseIconPath } from './keys'

export const walletIcons = {
  metamask: `${baseIconPath}/wallets/metamask.png`,
  phantom: `${baseIconPath}/wallets/phantom.png`,
  trust: `${baseIconPath}/wallets/trust.png`,
  rainbow: `${baseIconPath}/wallets/rainbow.png`,
  coinbase: `${baseIconPath}/wallets/coinbase.png`,
  rabby: `${baseIconPath}/wallets/rabby.png`,
  connect: `${baseIconPath}/wallets/connect.png`,
  undefined: `${baseIconPath}/wallets/undefined.png`,
} as const

export const walletLinks: Record<string, string> = {
  metamask: 'https://metamask.app.link/dapp/dapp.trillion.xyz',
  rabby: 'https://rabby.io/',
  rainbow: 'https://rainbow.me/',
  phantom: 'https://phantom.app/',
  trust: 'https://trustwallet.com/',
  coinbase: 'https://www.coinbase.com/wallet',
}
