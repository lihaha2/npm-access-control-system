import metamaskIcon from '../assets/wallets/metamask.png'
import coinbaseIcon from '../assets/wallets/coinbase.png'
import connectIcon from '../assets/wallets/connect.png'
import rainbowIcon from '../assets/wallets/rainbow.png'
import rabbyIcon from '../assets/wallets/rabby.png'
import trustIcon from '../assets/wallets/trust.png'
import phantomIcon from '../assets/wallets/phantom.png'
import undefinedIcon from '../assets/wallets/undefined.png'

const walletIcons = {
  metamask: metamaskIcon,
  phantom: phantomIcon,
  trust: trustIcon,
  rainbow: rainbowIcon,
  coinbase: coinbaseIcon,
  rabby: rabbyIcon,
  connect: connectIcon,
  undefined: undefinedIcon,
} as const

export const walletLinks: Record<string, string> = {
  metamask: 'https://metamask.app.link/dapp/dapp.trillion.xyz',
  rabby: 'https://rabby.io/',
  rainbow: 'https://rainbow.me/',
  phantom: 'https://phantom.app/',
  trust: 'https://trustwallet.com/',
  coinbase: 'https://www.coinbase.com/wallet',
}

export { walletIcons }
