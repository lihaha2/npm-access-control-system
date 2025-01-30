export const accessControlTexts = {
  title: 'Access Control System',
  connectWallet: {
    title: {
      initial: 'Are you whitelisted?',
      whitelist: "Congratulations, you're whitelisted!",
      unknown: "Sorry, you're not in whitelist",
      waitlist: 'Access Will Be Granted Soon',
    },
    button: {
      initial: 'Yes, Connect Wallet',
      whitelist: 'Open dApp',
      unknown: 'Try Another Wallet',
    },
    secondaryButton: 'Disconnect',
  },
  or: 'Or',
  signUp: {
    title: {
      initial: 'Sign Up',
      signed: 'Successfully Signed Up',
    },
    walletInput: {
      label: 'Wallet',
      placeholder: 'Paste your EVM wallet address here',
    },
    codeInput: {
      label: 'Access Code',
      placeholder: 'Paste access code if you have one',
    },
    button: {
      initial: 'Fill the form to Sign Up',
      twitter: 'Share on',
      signed: 'Signed Up',
    },
    successTexts: {
      whitelist: {
        title: 'You Granted Access to Beta!',
        text: 'Some text about immediate access because access code.',
      },
      waitlist: {
        title: "You're in the Waiting List",
        text: 'Some text about immediate access because access code.',
      },
    },
  },
  connectModal: {
    title: 'Connect Wallet',
    tags: {
      installed: 'Installed',
      qrcode: 'QR Code',
    },
  },
  marquee: 'Signed Up for Whitelist',
  errors: {
    walletError: 'Invalid EVM wallet address',
  },
}
