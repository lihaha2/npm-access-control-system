export const accessControlTexts = {
  title: 'Access Control System',
  connectWallet: {
    title: {
      initial: 'Are you whitelisted?',
      whitelist: "Congratulations, you're whitelisted!",
      unknown: "Sorry, you're not on whitelist",
      waitlist: 'You Will Grant Access Soon',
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
      twitter: 'Share',
      signed: 'Signed Up',
    },
    successTexts: {
      whitelist: {
        title: `You've Been Granted Beta Access!`,
        text: 'Some text about immediate access because access code.',
      },
      waitlist: {
        title: "You're on the Waiting List",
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
